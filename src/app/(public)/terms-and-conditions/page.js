import LegalPageShell from '../../../components/LegalPageShell';
import { getSiteSettings, getSiteUrl } from '../../../lib/siteConfig';
import { buildPageMetadata } from '../../../lib/gameMetadata';

export async function generateMetadata() {
  const settings = await getSiteSettings();
  const siteUrl = getSiteUrl();
  return buildPageMetadata({
    title: `Terms & Conditions | ${settings.siteName} Portal`,
    description: `Review the Terms and Conditions governing informational usage, historical chart access, and acceptable use policies on ${settings.siteName}.`,
    canonicalUrl: `${siteUrl}/terms-and-conditions`,
    siteUrl,
  });
}

export default async function TermsPage() {
  const settings = await getSiteSettings();
  return (
    <LegalPageShell
      title="Terms & Conditions"
      slug="terms-and-conditions"
      updatedDate="2026-12-14"
      sections={[
        {
          heading: '1. Informational Purpose Only',
          body: `${settings.siteName} publishes daily informational updates and historical record tables strictly for archival and reference purposes. Nothing on this site constitutes financial advice or an invitation to wager.`,
        },
        {
          heading: '2. Accuracy of Records',
          body: 'While we strive for timely synchronization with upstream announcement feeds, visitors should treat published historical tables as informational summaries provided on an as-is basis.',
        },
        {
          heading: '3. Acceptable Use',
          body: 'Automated scraping that exceeds reasonable request rates or attempts to disrupt service availability is prohibited. Search engines may crawl public pages according to our robots.txt policy.',
        },
      ]}
    />
  );
}
