import React from 'react';
import { notFound } from 'next/navigation';
import { getIstDateParts, getMonthlyResults } from '../../../../../../lib/api';
import { getSiteSettings, getSiteUrl } from '../../../../../../lib/siteConfig';
import { buildPageMetadata } from '../../../../../../lib/gameMetadata';
import MultiGameChartView from '../../../../../../components/MultiGameChartView';

export const revalidate = 45;

export async function generateStaticParams() {
  const ist = getIstDateParts();
  return [{ year: ist.year, month: ist.month }];
}

export async function generateMetadata({ params }) {
  const { year, month } = await params;
  if (!/^20\d{2}$/.test(year) || !/^(0[1-9]|1[0-2])$/.test(month)) {
    return { title: 'Chart Not Found | Satta Live' };
  }

  const [monthlyData, settings] = await Promise.all([
    getMonthlyResults(month, year),
    getSiteSettings(),
  ]);
  const ist = getIstDateParts();
  const isCurrentMonth = year === ist.year && month === ist.month;
  const hasEntries = monthlyData.days.some((d) => d.values.some((v) => v && v !== '--'));

  const siteUrl = getSiteUrl();
  const canonicalUrl = isCurrentMonth
    ? `${siteUrl}/charts`
    : `${siteUrl}/charts/archive/${year}/${month}`;
  const title = `Historical Record Chart ${monthlyData.monthLabel} ${monthlyData.year} | ${settings.siteName}`;
  const description = `Browse the complete day-by-day historical record chart for ${monthlyData.monthLabel} ${monthlyData.year} across all active markets on ${settings.siteName}.`;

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

export default async function ChartsArchivePage({ params }) {
  const { year, month } = await params;
  if (!/^20\d{2}$/.test(year) || !/^(0[1-9]|1[0-2])$/.test(month)) {
    notFound();
  }

  const monthlyData = await getMonthlyResults(month, year);

  return (
    <MultiGameChartView
      monthlyData={monthlyData}
      canonicalPath={`/charts/archive/${year}/${month}`}
    />
  );
}
