import React from 'react';
import { getIstDateParts, getMonthlyResults } from '../../../lib/api';
import { getSiteSettings, getSiteUrl } from '../../../lib/siteConfig';
import { buildPageMetadata } from '../../../lib/gameMetadata';
import MultiGameChartView from '../../../components/MultiGameChartView';

export const revalidate = 45;

export async function generateMetadata() {
  const ist = getIstDateParts();
  const settings = await getSiteSettings();
  const siteUrl = getSiteUrl();
  const title = `Monthly & Yearly Record Charts (${ist.year}) | ${settings.siteName}`;
  const description = `Explore day-by-day historical monthly and yearly record charts for Desawar, Gali, Faridabad, Ghaziabad, Delhi Bazar, and Shree Ganesh on ${settings.siteName}.`;

  return buildPageMetadata({
    title,
    description,
    canonicalUrl: `${siteUrl}/charts`,
    siteUrl,
  });
}

export default async function ChartsDirectoryPage() {
  const ist = getIstDateParts();
  const monthlyData = await getMonthlyResults(ist.month, ist.year);

  return <MultiGameChartView monthlyData={monthlyData} canonicalPath="/charts" />;
}
