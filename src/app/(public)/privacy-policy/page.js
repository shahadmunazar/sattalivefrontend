import LegalPageShell from '../../../components/LegalPageShell';
import { getSiteSettings, getSiteUrl } from '../../../lib/siteConfig';
import { buildPageMetadata } from '../../../lib/gameMetadata';

export async function generateMetadata() {
  const settings = await getSiteSettings();
  const siteUrl = getSiteUrl();
  return buildPageMetadata({
    title: `Privacy Policy | ${settings.siteName} Portal`,
    description: `Read the Privacy Policy for ${settings.siteName} explaining how contact inquiries, analytics metrics, and public informational result browsing are handled.`,
    canonicalUrl: `${siteUrl}/privacy-policy`,
    siteUrl,
  });
}

export default async function PrivacyPolicyPage() {
  const settings = await getSiteSettings();
  return (
    <LegalPageShell
      title="Privacy Policy"
      slug="privacy-policy"
      updatedDate="2026-12-14"
      sections={[
        {
          heading: '1. Informational Portal Usage',
          body: `${settings.siteName} operates as an informational and historical record-keeping website. Public result and chart pages can be accessed without creating an account or submitting personal data.`,
        },
        {
          heading: '2. Contact Form Submissions',
          body: `When you submit an inquiry through our Contact form, we collect your name, email address, optional phone number, and message solely to respond to your support request.`,
        },
        {
          heading: '3. Analytics & Server Logs',
          body: 'Standard web analytics and server access logs may record non-personally-identifying browser, device, and page performance metrics to maintain uptime and improve page speed.',
        },
        {
          heading: '4. Contact Us',
          body: `For privacy questions or data removal requests, write to ${settings.contactEmail}.`,
        },
      ]}
    />
  );
}
