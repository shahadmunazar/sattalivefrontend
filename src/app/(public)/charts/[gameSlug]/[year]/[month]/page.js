import React from 'react';
import { notFound } from 'next/navigation';
import { getGameDetailBySlug, getIstDateParts, getTodayResults } from '../../../../../../lib/api';
import { getSiteUrl } from '../../../../../../lib/siteConfig';
import { buildPageMetadata } from '../../../../../../lib/gameMetadata';
import GameChartPageView from '../../../../../../components/GameChartPageView';

export const revalidate = 45;

export async function generateStaticParams() {
  const ist = getIstDateParts();
  const todayData = await getTodayResults();
  return todayData.games.map((game) => ({
    gameSlug: game.slug,
    year: ist.year,
    month: ist.month,
  }));
}

export async function generateMetadata({ params }) {
  const { gameSlug, year, month } = await params;
  if (!/^20\d{2}$/.test(year) || !/^(0[1-9]|1[0-2])$/.test(month)) {
    return { title: 'Chart Not Found | Satta Live' };
  }

  const detail = await getGameDetailBySlug(gameSlug, month, year);
  if (!detail) {
    return { title: 'Chart Not Found | Satta Live' };
  }

  const { game, monthly } = detail;
  const ist = getIstDateParts();
  const isCurrentMonth = year === ist.year && month === ist.month;
  const hasEntries = monthly.rows.some((row) => row.number !== '--');

  const siteUrl = getSiteUrl();
  const canonicalUrl = isCurrentMonth
    ? `${siteUrl}/charts/${game.slug}`
    : `${siteUrl}/charts/${game.slug}/${year}/${month}`;
  const title = `${game.displayName} Chart ${monthly.monthLabel} ${monthly.year} Archive | Satta Live`;
  const description = `View the complete day-by-day ${game.displayName} historical result archive for ${monthly.monthLabel} ${monthly.year}, including declared daily entries and previous month links.`;

  return {
    ...buildPageMetadata({
      title,
      description,
      canonicalUrl,
      siteUrl,
      type: 'article',
    }),
    ...(!hasEntries ? { robots: { index: false, follow: true } } : {}),
  };
}

export default async function GameChartArchiveMonthPage({ params }) {
  const { gameSlug, year, month } = await params;
  if (!/^20\d{2}$/.test(year) || !/^(0[1-9]|1[0-2])$/.test(month)) {
    notFound();
  }

  const detail = await getGameDetailBySlug(gameSlug, month, year);
  if (!detail) {
    notFound();
  }

  return <GameChartPageView detail={detail} />;
}
