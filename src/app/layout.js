import { Inter } from 'next/font/google';
import Script from 'next/script';
import 'bootstrap/dist/css/bootstrap.min.css';
import './globals.css';
import { getSiteSettings, getSiteUrl } from '../lib/siteConfig';

const inter = Inter({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700', '800'],
  variable: '--font-inter',
  display: 'swap',
});

export async function generateMetadata() {
  const settings = await getSiteSettings();
  const siteUrl = getSiteUrl();

  return {
    metadataBase: new URL(siteUrl),
    title: {
      default: `${settings.siteName} | Informational Live Results & Historical Charts`,
      template: `%s`,
    },
    description:
      'Satta Live is an informational portal for live daily results, market announcement timings, and historical monthly record charts for Desawar, Delhi Bazar, Gali, Faridabad, Ghaziabad, and more.',
    icons: {
      icon: '/favicon.jpg',
      apple: '/logo192.png',
    },
    manifest: '/manifest.json',
    openGraph: {
      type: 'website',
      siteName: settings.siteName,
      locale: 'en_IN',
      images: [
        {
          url: '/logo512.png',
          width: 512,
          height: 512,
          alt: `${settings.siteName} Logo`,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      images: ['/logo512.png'],
    },
  };
}

export const viewport = {
  themeColor: '#2563EB',
};

export default async function RootLayout({ children }) {
  const settings = await getSiteSettings();
  const gtmId = settings.gtmId;

  return (
    <html lang="en" className={inter.variable}>
      <head>
        {gtmId && (
          <Script id="gtm-script" strategy="afterInteractive">
            {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','${gtmId}');`}
          </Script>
        )}
      </head>
      <body>
        {gtmId && (
          <noscript>
            <iframe
              src={`https://www.googletagmanager.com/ns.html?id=${gtmId}`}
              height="0"
              width="0"
              style={{ display: 'none', visibility: 'hidden' }}
              title="gtm"
            />
          </noscript>
        )}
        {children}
      </body>
    </html>
  );
}

