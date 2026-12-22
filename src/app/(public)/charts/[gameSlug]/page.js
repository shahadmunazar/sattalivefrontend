import React from 'react';
import { notFound } from 'next/navigation';
import { getGameDetailBySlug, getIstDateParts, getTodayResults } from '../../../../lib/api';
import { getSiteUrl } from '../../../../lib/siteConfig';
import { buildPageMetadata } from '../../../../lib/gameMetadata';
import GameChartPageView from '../../../../components/GameChartPageView';

export const revalidate = 45;

export async function generateStaticParams() {
  const todayData = await getTodayResults();
  return todayData.games.map((game) => ({
    gameSlug: game.slug,
  }));
}

export async function generateMetadata({ params }) {
  const { gameSlug } = await params;
  const ist = getIstDateParts();
  const detail = await getGameDetailBySlug(gameSlug, ist.month, ist.year);
  if (!detail) {
    return { title: 'Chart Not Found | Satta Live' };
  }

  const { game, monthly } = detail;
  const siteUrl = getSiteUrl();
  const canonicalUrl = `${siteUrl}/charts/${game.slug}`;
  const title = `${game.displayName} Record Chart (${monthly.monthLabel} ${monthly.year}) | Satta Live`;
  const description = `Browse the ${game.displayName} monthly and yearly historical record chart for ${monthly.monthLabel} ${monthly.year} with daily numbers, schedule timings, and archive links.`;

  return buildPageMetadata({
    title,
    description,
    canonicalUrl,
    siteUrl,
    type: 'article',
  });
}

export default async function GameChartPage({ params }) {
  const { gameSlug } = await params;
  const ist = getIstDateParts();

  const detail = await getGameDetailBySlug(gameSlug, ist.month, ist.year);
  if (!detail) {
    notFound();
  }

  return <GameChartPageView detail={detail} />;
}
