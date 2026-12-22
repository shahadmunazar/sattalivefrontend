import React from 'react';
import Link from 'next/link';
import logo from '../assests/logo.jpg';

export default function SiteFooter({ games = [], settings = {} }) {
  const siteName = settings.siteName || 'Satta Live';
  const disclaimer =
    settings.disclaimer ||
    'Disclaimer: Satta Live is strictly an informational and historical record-keeping portal. We do not conduct, promote, or encourage any form of betting or gambling.';

  const currentYear = new Date().getFullYear();

  return (
    <footer style={{ backgroundColor: '#0B1120', borderTop: '1px solid rgba(255,255,255,0.05)' }}>
      <div className="container py-5">
        <div className="row g-4">
          <div className="col-lg-3 mb-4 mb-lg-0">
            <Link href="/" className="d-flex align-items-center text-decoration-none mb-3">
              <img
                src={logo.src}
                alt={`${siteName} Logo`}
                width={50}
                height={50}
                style={{ height: '50px', width: '50px', objectFit: 'cover', borderRadius: '10px', marginRight: '15px' }}
              />
              <span className="fs-3 fw-bold text-white">{siteName}</span>
            </Link>
            <p className="text-secondary pe-lg-3">
              A fast, clean informational portal for daily result announcements and historical monthly record charts across major markets.
            </p>
          </div>

          <div className="col-lg-2 col-md-4 mb-4 mb-md-0">
            <p className="h5 text-white mb-3 fw-bold">Explore</p>
            <ul className="list-unstyled">
              <li className="mb-2"><Link href="/" className="text-secondary text-decoration-none hover-primary">Home</Link></li>
              <li className="mb-2"><Link href="/results" className="text-secondary text-decoration-none hover-primary">All Live Results</Link></li>
              <li className="mb-2"><Link href="/charts" className="text-secondary text-decoration-none hover-primary">Historical Charts</Link></li>
              <li className="mb-2"><Link href="/#about" className="text-secondary text-decoration-none hover-primary">About Portal</Link></li>
              <li className="mb-2"><Link href="/#faq" className="text-secondary text-decoration-none hover-primary">FAQ</Link></li>
              <li className="mb-2"><Link href="/#contact" className="text-secondary text-decoration-none hover-primary">Contact</Link></li>
            </ul>
          </div>

          <div className="col-lg-4 col-md-4 mb-4 mb-md-0">
            <p className="h5 text-white mb-3 fw-bold">Markets &amp; Charts</p>
            <ul className="list-unstyled">
              {games.slice(0, 8).map((game) => (
                <li key={game.slug} className="mb-2 d-flex flex-wrap gap-2 align-items-center">
                  <Link href={`/results/${game.slug}`} className="text-secondary text-decoration-none hover-primary">
                    {game.displayName} Result
                  </Link>
                  <span className="text-muted">·</span>
                  <Link href={`/charts/${game.slug}`} className="text-primary text-decoration-none hover-primary small">
                    Monthly Chart
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="col-lg-3 col-md-4">
            <p className="h5 text-white mb-3 fw-bold">Legal &amp; Compliance</p>
            <ul className="list-unstyled">
              <li className="mb-2"><Link href="/privacy-policy" className="text-secondary text-decoration-none hover-primary">Privacy Policy</Link></li>
              <li className="mb-2"><Link href="/terms-and-conditions" className="text-secondary text-decoration-none hover-primary">Terms &amp; Conditions</Link></li>
              <li className="mb-2"><Link href="/disclaimer" className="text-secondary text-decoration-none hover-primary">Disclaimer</Link></li>
              <li className="mb-2"><Link href="/sitemap.xml" className="text-secondary text-decoration-none hover-primary">Sitemap</Link></li>
            </ul>
            <p className="text-muted small mt-3 mb-0">{disclaimer}</p>
          </div>
        </div>
      </div>

      <div className="text-center py-4" style={{ backgroundColor: 'rgba(0,0,0,0.2)', borderTop: '1px solid rgba(255,255,255,0.05)' }}>
        <p className="text-muted mb-0 small">
          &copy; {currentYear} {siteName}. Informational &amp; Historical Record Archive.
        </p>
      </div>
    </footer>
  );
}
