import LegalPageShell from '../../../components/LegalPageShell';
import { getSiteSettings, getSiteUrl } from '../../../lib/siteConfig';
import { buildPageMetadata } from '../../../lib/gameMetadata';

export async function generateMetadata() {
  const settings = await getSiteSettings();
  const siteUrl = getSiteUrl();
  return buildPageMetadata({
    title: `Informational Disclaimer | ${settings.siteName}`,
    description: `Read ${settings.siteName}'s official informational disclaimer clarifying historical record-keeping scope, local compliance, and non-gambling policy.`,
    canonicalUrl: `${siteUrl}/disclaimer`,
    siteUrl,
  });
}

export default async function DisclaimerPage() {
  const settings = await getSiteSettings();
  return (
    <LegalPageShell
      title="Disclaimer"
      slug="disclaimer"
      updatedDate="2026-12-14"
      sections={[
        {
          heading: 'No Gambling or Wagering Services',
          body: settings.disclaimer,
        },
        {
          heading: 'Compliance with Local Laws',
          body: 'Visitors are solely responsible for ensuring that viewing historical informational records complies with the applicable laws in their jurisdiction.',
        },
        {
          heading: 'Third-Party Links',
          body: 'External links or downloadable informational companion tools are provided for convenience and remain subject to their respective terms.',
        },
      ]}
    />
  );
}
