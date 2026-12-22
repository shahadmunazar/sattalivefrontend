import { API_BASE_URL } from './siteConfig';
import {
  buildDynamicGameMetadata,
  getSeoConfig,
  slugifyGameName,
} from './gameMetadata';

export const CACHE_REVALIDATE_SECONDS = 45;
const IN_MEMORY_TTL_MS = CACHE_REVALIDATE_SECONDS * 1000;
const responseCache = new Map();

export const MONTH_NAMES = [
  { value: '01', label: 'January' },
  { value: '02', label: 'February' },
  { value: '03', label: 'March' },
  { value: '04', label: 'April' },
  { value: '05', label: 'May' },
  { value: '06', label: 'June' },
  { value: '07', label: 'July' },
  { value: '08', label: 'August' },
  { value: '09', label: 'September' },
  { value: '10', label: 'October' },
  { value: '11', label: 'November' },
  { value: '12', label: 'December' },
];

export function getIstDateParts(date = new Date()) {
  const formatter = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Kolkata',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  });
  const parts = formatter.formatToParts(date);
  const map = Object.fromEntries(parts.map((p) => [p.type, p.value]));
  return {
    year: map.year,
    month: map.month,
    day: map.day,
    isoDate: `${map.year}-${map.month}-${map.day}`,
  };
}

async function fetchJsonWithCache(cacheKey, url) {
  const now = Date.now();
  const cached = responseCache.get(cacheKey);
  if (cached && now - cached.timestamp < IN_MEMORY_TTL_MS) {
    return cached.data;
  }

  try {
    const res = await fetch(url, {
      headers: { Accept: 'application/json' },
      next: { revalidate: CACHE_REVALIDATE_SECONDS },
      signal: AbortSignal.timeout(8000),
    });

    if (!res.ok) {
      throw new Error(`Upstream API returned ${res.status}`);
    }

    const json = await res.json();
    responseCache.set(cacheKey, { data: json, timestamp: now });
    return json;
  } catch (err) {
    if (cached?.data) {
      return cached.data;
    }
    return null;
  }
}

export async function getTodayResults() {
  const [payload, seoConfig] = await Promise.all([
    fetchJsonWithCache('today-numbers-history', `${API_BASE_URL}/today-numbers-history`),
    getSeoConfig(),
  ]);

  const data = payload?.data || {};
  const rawResults = Array.isArray(data.results) ? data.results : [];
  const rawCategory = data.category || null;
  const rawYesterday = data.yesterday_number || null;

  const fallbackGames = Object.values(seoConfig.games || {}).map((game) => ({
    category_id: null,
    category_name: (game.displayName || game.slug).toUpperCase(),
    today_number: null,
    yesterday_number: null,
  }));

  const sourceList = rawResults.length > 0 ? rawResults : fallbackGames;

  const games = sourceList.map((item) => {
    const slug = item.slug || slugifyGameName(item.category_name);
    const storedSeo = seoConfig.games?.[slug] || {};
    const enrichedItem =
      rawCategory &&
      slugifyGameName(rawCategory.name) === slug &&
      rawCategory.open_time &&
      !item.open_time
        ? { ...item, open_time: rawCategory.open_time }
        : item;

    const meta = buildDynamicGameMetadata(enrichedItem, storedSeo);

    return {
      category_id: item.category_id ?? null,
      category_name: item.category_name || meta.rawName,
      today_number: item.today_number ?? null,
      yesterday_number: item.yesterday_number ?? null,
      updated_at: item.updated_at || null,
      ...meta,
    };
  });

  const todayHighlight = rawCategory
    ? {
        name: rawCategory.name || '',
        slug: slugifyGameName(rawCategory.name || ''),
        displayName:
          seoConfig.games?.[slugifyGameName(rawCategory.name || '')]?.displayName ||
          rawCategory.name ||
          '---',
        number: rawCategory.now_open_number || '--',
        openTime: rawCategory.open_time || null,
      }
    : null;

  const yesterdayHighlight = rawYesterday
    ? {
        name: rawYesterday.category_name || '',
        slug: slugifyGameName(rawYesterday.category_name || ''),
        displayName:
          seoConfig.games?.[slugifyGameName(rawYesterday.category_name || '')]?.displayName ||
          rawYesterday.category_name ||
          '---',
        number: rawYesterday.open_number || '--',
        openTime: rawYesterday.open_time || null,
      }
    : null;

  const ist = getIstDateParts();
  const hasTodayUpdate = games.some((g) => Boolean(g.today_number));
  const lastModified = hasTodayUpdate
    ? `${ist.isoDate}T12:00:00+05:30`
    : rawYesterday?.open_time || `${ist.isoDate}T12:00:00+05:30`;

  return {
    games,
    todayHighlight,
    yesterdayHighlight,
    lastModified,
    istDate: ist.isoDate,
    apiAvailable: Boolean(payload?.data),
  };
}

export async function getMonthlyResults(month, year) {
  const ist = getIstDateParts();
  const safeMonth = String(month || ist.month).padStart(2, '0');
  const safeYear = String(year || ist.year);

  const [payload, seoConfig] = await Promise.all([
    fetchJsonWithCache(
      `all-months-results:${safeYear}-${safeMonth}`,
      `${API_BASE_URL}/all-months-results?month=${encodeURIComponent(safeMonth)}&year=${encodeURIComponent(safeYear)}`
    ),
    getSeoConfig(),
  ]);

  const data = payload?.data || {};
  const rawCategories = Array.isArray(data.categories) ? data.categories : [];
  const resultsByDay = data.results && typeof data.results === 'object' ? data.results : {};

  const categories = rawCategories.map((catName, index) => {
    const slug = slugifyGameName(catName);
    const storedSeo = seoConfig.games?.[slug] || {};
    const meta = buildDynamicGameMetadata({ category_name: catName }, storedSeo);
    return {
      index,
      name: catName,
      slug,
      displayName: meta.displayName,
    };
  });

  const numericYear = Number(safeYear);
  const numericMonth = Number(safeMonth);
  const maxDays =
    Number.isFinite(numericYear) && Number.isFinite(numericMonth) && numericMonth >= 1 && numericMonth <= 12
      ? new Date(numericYear, numericMonth, 0).getDate()
      : 31;

  const days = Array.from({ length: maxDays }, (_, idx) => {
    const dayNum = idx + 1;
    const dayKey = String(dayNum);
    const values = Array.isArray(resultsByDay[dayKey]) ? resultsByDay[dayKey] : [];
    return {
      day: dayNum,
      dayPadded: dayKey.padStart(2, '0'),
      date: `${safeYear}-${safeMonth}-${dayKey.padStart(2, '0')}`,
      values,
    };
  });

  return {
    year: safeYear,
    month: safeMonth,
    monthLabel: MONTH_NAMES.find((m) => m.value === safeMonth)?.label || safeMonth,
    categories,
    days,
    apiAvailable: Boolean(payload?.data?.categories),
  };
}

export async function getGameDetailBySlug(slug, month, year) {
  const todayData = await getTodayResults();
  const game = todayData.games.find((g) => g.slug === slug);

  if (!game) {
    return null;
  }

  const monthlyData = await getMonthlyResults(month, year);
  const categoryMatch = monthlyData.categories.find((c) => c.slug === slug);
  const colIndex = categoryMatch ? categoryMatch.index : -1;

  const gameHistory = monthlyData.days.map((dayRow) => ({
    day: dayRow.day,
    dayPadded: dayRow.dayPadded,
    date: dayRow.date,
    number: colIndex >= 0 && dayRow.values[colIndex] ? dayRow.values[colIndex] : '--',
  }));

  return {
    game,
    allGames: todayData.games,
    monthly: {
      year: monthlyData.year,
      month: monthlyData.month,
      monthLabel: monthlyData.monthLabel,
      rows: gameHistory,
    },
    lastModified: game.updated_at || todayData.lastModified,
    istDate: todayData.istDate,
  };
}

