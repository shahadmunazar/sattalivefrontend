import Link from 'next/link';
import SiteHeader from '../components/SiteHeader';
import SiteFooter from '../components/SiteFooter';

export const metadata = {
  title: 'Page Not Found (404) | Satta Live',
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <div className="landing-page-wrapper d-flex flex-column min-vh-100">
      <SiteHeader siteName="Satta Live" />
      <main
        className="flex-grow-1 d-flex align-items-center"
        style={{ paddingTop: '120px', paddingBottom: '80px' }}
      >
        <div className="container text-center">
          <div className="glass-panel p-5 mx-auto" style={{ maxWidth: '620px' }}>
            <span className="badge bg-primary bg-opacity-25 text-primary mb-3 px-3 py-2">
              404 - Page Not Found
            </span>
            <h1 className="text-white mb-3">Market or Page Not Found</h1>
            <p className="text-secondary mb-4">
              The requested page or market record could not be located. Browse our live daily results directory or historical monthly charts below.
            </p>
            <div className="d-flex flex-wrap justify-content-center gap-3">
              <Link href="/" className="btn-primary-custom">
                Back to Homepage
              </Link>
              <Link href="/results" className="btn-secondary-custom">
                All Live Results
              </Link>
              <Link href="/charts" className="btn-secondary-custom">
                Historical Charts
              </Link>
            </div>
          </div>
        </div>
      </main>
      <SiteFooter games={[]} />
    </div>
  );
}
