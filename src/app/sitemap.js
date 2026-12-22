import { getTodayResults } from '../lib/api';
import { getSiteUrl } from '../lib/siteConfig';

export const revalidate = 60;

export default async function sitemap() {
  const siteUrl = getSiteUrl();
  const todayData = await getTodayResults();
  const fallbackLastMod = new Date(todayData.lastModified);

  const staticEntries = [
    {
      url: siteUrl,
      lastModified: fallbackLastMod,
      changeFrequency: 'hourly',
      priority: 1.0,
    },
    {
      url: `${siteUrl}/results`,
      lastModified: fallbackLastMod,
      changeFrequency: 'hourly',
      priority: 0.9,
    },
    {
      url: `${siteUrl}/charts`,
      lastModified: fallbackLastMod,
      changeFrequency: 'daily',
      priority: 0.85,
    },
    {
      url: `${siteUrl}/privacy-policy`,
      lastModified: new Date('2026-12-14T12:00:00Z'),
      changeFrequency: 'monthly',
      priority: 0.3,
    },
    {
      url: `${siteUrl}/terms-and-conditions`,
      lastModified: new Date('2026-12-14T12:00:00Z'),
      changeFrequency: 'monthly',
      priority: 0.3,
    },
    {
      url: `${siteUrl}/disclaimer`,
      lastModified: new Date('2026-12-14T12:00:00Z'),
      changeFrequency: 'monthly',
      priority: 0.3,
    },
  ];

  const gameResultEntries = todayData.games.map((game) => ({
    url: `${siteUrl}/results/${game.slug}`,
    lastModified: game.updated_at ? new Date(game.updated_at) : fallbackLastMod,
    changeFrequency: 'hourly',
    priority: 0.85,
  }));

  const gameChartEntries = todayData.games.map((game) => ({
    url: `${siteUrl}/charts/${game.slug}`,
    lastModified: game.updated_at ? new Date(game.updated_at) : fallbackLastMod,
    changeFrequency: 'daily',
    priority: 0.8,
  }));

  return [...staticEntries, ...gameResultEntries, ...gameChartEntries];
}
