import React from 'react';
import { getTodayResults } from '../../lib/api';
import { getSiteSettings, getSiteUrl } from '../../lib/siteConfig';
import {
  buildBreadcrumbJsonLd,
  buildFaqJsonLd,
  buildOrganizationJsonLd,
  buildPageMetadata,
  buildWebsiteJsonLd,
} from '../../lib/gameMetadata';
import { DEFAULT_HOME_FAQS } from '../../lib/constants';
import JsonLd from '../../components/JsonLd';
import LiveResultsSection from '../../components/LiveResultsSection';
import {
  HeroSection,
  FeaturesSection,
  DownloadAppSection,
  AboutSection,
} from '../../components/LandingSections';
import FAQSection from '../../components/FAQSection';
import ContactSection from '../../components/ContactSection';

export const revalidate = 45;

export async function generateMetadata() {
  const [todayData, settings] = await Promise.all([
    getTodayResults(),
    getSiteSettings(),
  ]);
  const siteUrl = getSiteUrl();
  const marketNames = todayData.games.slice(0, 5).map((g) => g.displayName).join(', ');
  const title = `${settings.siteName} | Daily Live Results & Historical Charts`;
  const description = `Check live daily informational results, announcement schedules, and monthly record charts for ${marketNames || 'Desawar, Gali, Faridabad, Ghaziabad, and Delhi Bazar'}.`;

  return buildPageMetadata({
    title,
    description,
    canonicalUrl: siteUrl,
    siteUrl,
    type: 'website',
  });
}

export default async function HomePage() {
  const [todayData, settings] = await Promise.all([
    getTodayResults(),
    getSiteSettings(),
  ]);
  const siteUrl = getSiteUrl();

  const jsonLdSchemas = [
    buildWebsiteJsonLd(siteUrl, settings.siteName),
    buildOrganizationJsonLd(siteUrl, settings),
    buildBreadcrumbJsonLd([{ name: 'Home', url: siteUrl }]),
    buildFaqJsonLd(DEFAULT_HOME_FAQS),
  ];

  return (
    <>
      <JsonLd data={jsonLdSchemas} />
      <HeroSection games={todayData.games} />
      <LiveResultsSection
        games={todayData.games}
        todayHighlight={todayData.todayHighlight}
        yesterdayHighlight={todayData.yesterdayHighlight}
        istDate={todayData.istDate}
      />
      <FeaturesSection />
      <DownloadAppSection apkDownloadUrl={settings.apkDownloadUrl} />
      <AboutSection gamesCount={todayData.games.length} />
      <FAQSection faqs={DEFAULT_HOME_FAQS} />
      <ContactSection
        contactEmail={settings.contactEmail}
        contactPhone={settings.contactPhone}
        contactHours={settings.contactHours}
      />
    </>
  );
}
