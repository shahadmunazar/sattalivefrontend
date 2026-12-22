import fs from 'node:fs/promises';
import path from 'node:path';
import defaultSeoConfig from '../data/seo-config.json';

const SEO_FILE_PATH = path.join(process.cwd(), 'src', 'data', 'seo-config.json');
const SEO_TTL_MS = 30 * 1000;

let cachedSeo = null;
let cachedSeoAt = 0;

export function slugifyGameName(name = '') {
  return String(name)
    .trim()
    .toLowerCase()
    .replace(/&/g, ' and ')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export function formatGameDisplayName(name = '') {
  return String(name)
    .trim()
    .toLowerCase()
    .split(/[\s_-]+/)
    .filter(Boolean)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
}

export async function getSeoConfig() {
  const now = Date.now();
  if (cachedSeo && now - cachedSeoAt < SEO_TTL_MS) {
    return cachedSeo;
  }

  let parsed = defaultSeoConfig;
  try {
    const raw = await fs.readFile(SEO_FILE_PATH, 'utf8');
    parsed = JSON.parse(raw);
  } catch {
    parsed = defaultSeoConfig;
  }

  cachedSeo = parsed;
  cachedSeoAt = now;
  return parsed;
}

export function invalidateSeoConfigCache() {
  cachedSeo = null;
  cachedSeoAt = 0;
}

export function buildDynamicGameMetadata(rawGame = {}, storedSeo = {}) {
  const rawName = rawGame.category_name || rawGame.name || storedSeo.displayName || '';
  const slug = rawGame.slug || storedSeo.slug || slugifyGameName(rawName);
  const displayName = storedSeo.displayName || formatGameDisplayName(rawName || slug.replace(/-/g, ' '));
  const apiTiming = rawGame.open_time || rawGame.result_timing;

  const resultTiming =
    rawGame.result_timing ||
    (apiTiming ? `${apiTiming} IST` : null) ||
    storedSeo.result_timing ||
    'Daily Scheduled Announcement (IST)';

  const metaTitle =
    rawGame.meta_title ||
    storedSeo.meta_title ||
    `${displayName} Result Today, Timing & Chart | Satta Live`;

  const metaDescription =
    rawGame.meta_description ||
    storedSeo.meta_description ||
    `Check today's ${displayName} informational result, yesterday's declared number, schedule timing (${resultTiming}), and full monthly record chart on Satta Live.`;

  const h1Title =
    rawGame.h1_title ||
    storedSeo.h1_title ||
    `${displayName} Live Result & Historical Record Chart`;

  const introContent =
    rawGame.intro_content ||
    storedSeo.intro_content ||
    `Review today's ${displayName} informational update, yesterday's recorded number, and the chronological monthly record table on Satta Live. This page serves as a structured historical reference for ${displayName} daily result records.`;

  const faqs =
    Array.isArray(rawGame.faqs) && rawGame.faqs.length > 0
      ? rawGame.faqs
      : Array.isArray(storedSeo.faqs) && storedSeo.faqs.length > 0
        ? storedSeo.faqs
        : [
            {
              question: `What is the daily announcement timing for ${displayName}?`,
              answer: `${displayName} informational updates are typically reflected around ${resultTiming} once declared in the official feed.`,
            },
            {
              question: `Where can I find older ${displayName} monthly charts?`,
              answer: `You can browse day-by-day entries for the current month on this page or switch to the ${displayName} monthly and yearly archive chart.`,
            },
            {
              question: `How often does the ${displayName} result page refresh?`,
              answer: `Cached result pages automatically refresh every 45 seconds so new updates appear promptly while keeping page loads fast.`,
            },
          ];

  return {
    slug,
    displayName,
    rawName: rawName || displayName.toUpperCase(),
    meta_title: metaTitle,
    meta_description: metaDescription,
    h1_title: h1Title,
    result_timing: resultTiming,
    intro_content: introContent,
    faqs,
  };
}

export function buildBreadcrumbJsonLd(items = []) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

export function buildFaqJsonLd(faqs = []) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };
}

export function buildWebsiteJsonLd(siteUrl, siteName) {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: siteName,
    url: siteUrl,
  };
}

export function buildOrganizationJsonLd(siteUrl, settings = {}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: settings.siteName || 'Satta Live',
    url: siteUrl,
    logo: `${siteUrl}/logo512.png`,
    ...(settings.contactEmail
      ? {
          contactPoint: {
            '@type': 'ContactPoint',
            contactType: 'customer support',
            email: settings.contactEmail,
          },
        }
      : {}),
  };
}

export function buildPageMetadata({
  title,
  description,
  canonicalUrl,
  siteUrl,
  type = 'website',
}) {
  return {
    title,
    description,
    alternates: {
      canonical: canonicalUrl,
      languages: { 'en-IN': canonicalUrl },
    },
    openGraph: {
      title,
      description,
      url: canonicalUrl,
      type,
      images: [`${siteUrl}/logo512.png`],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [`${siteUrl}/logo512.png`],
    },
  };
}
