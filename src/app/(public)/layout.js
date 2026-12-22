import React from 'react';
import SiteHeader from '../../components/SiteHeader';
import SiteFooter from '../../components/SiteFooter';
import { getTodayResults } from '../../lib/api';
import { getSiteSettings } from '../../lib/siteConfig';

export const revalidate = 45;

export default async function PublicLayout({ children }) {
  const [todayData, settings] = await Promise.all([
    getTodayResults(),
    getSiteSettings(),
  ]);

  return (
    <div className="landing-page-wrapper d-flex flex-column min-vh-100">
      <SiteHeader siteName={settings.siteName} />
      <main className="flex-grow-1">{children}</main>
      <SiteFooter games={todayData.games} settings={settings} />
    </div>
  );
}

