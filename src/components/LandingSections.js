import React from 'react';
import Link from 'next/link';
import {
  FaAndroid,
  FaChartLine,
  FaBolt,
  FaShieldAlt,
  FaMobileAlt,
  FaSyncAlt,
  FaDatabase,
  FaSearch,
  FaCheckCircle,
  FaUsers,
  FaChartBar,
} from 'react-icons/fa';

export function HeroSection({ games = [] }) {
  const featuredNames =
    games.slice(0, 4).map((g) => g.displayName).join(', ') ||
    'Desawar, Delhi Bazar, Gali, Faridabad';

  return (
    <section
      id="home"
      className="position-relative overflow-hidden"
      style={{
        paddingTop: '140px',
        paddingBottom: '80px',
        minHeight: '90vh',
        display: 'flex',
        alignItems: 'center',
      }}
    >
      <div
        className="position-absolute rounded-circle"
        style={{
          width: '600px',
          height: '600px',
          background: 'var(--primary-color)',
          opacity: 0.1,
          filter: 'blur(100px)',
          top: '-20%',
          left: '-10%',
          zIndex: 0,
        }}
      />
      <div
        className="position-absolute rounded-circle"
        style={{
          width: '400px',
          height: '400px',
          background: 'var(--secondary-color)',
          opacity: 0.1,
          filter: 'blur(80px)',
          bottom: '0',
          right: '-5%',
          zIndex: 0,
        }}
      />

      <div className="container position-relative" style={{ zIndex: 1 }}>
        <div className="row align-items-center">
          <div className="col-lg-7 text-center text-lg-start mb-5 mb-lg-0">
            <span className="badge rounded-pill bg-primary bg-opacity-25 text-primary mb-3 px-3 py-2 fw-medium border border-primary border-opacity-25">
              Informational Live Results &amp; Archive Portal
            </span>
            <h1 className="display-4 fw-bolder mb-4 text-white lh-sm">
              Your Trusted Source for <br />
              <span
                style={{
                  background: 'var(--gradient-primary)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                }}
              >
                Live Results &amp; Record Charts
              </span>
            </h1>
            <p className="lead text-secondary mb-5 fs-5">
              Check real-time informational updates, daily schedule timings, and structured monthly record charts for {featuredNames}, and more.
            </p>
            <div className="d-flex flex-column flex-sm-row gap-3 justify-content-center justify-content-lg-start">
              <Link href="/results" className="btn-primary-custom btn-lg px-4 py-3 fs-5">
                <FaChartLine size={20} /> View Live Results
              </Link>
              <Link href="/charts" className="btn-secondary-custom btn-lg px-4 py-3 fs-5">
                <FaDatabase size={20} /> Historical Charts
              </Link>
            </div>

            {games.length > 0 && (
              <div className="mt-4 d-flex flex-wrap gap-2 justify-content-center justify-content-lg-start">
                {games.map((g) => (
                  <Link
                    key={g.slug}
                    href={`/results/${g.slug}`}
                    className="badge bg-dark bg-opacity-75 text-light border border-secondary border-opacity-25 px-3 py-2 text-decoration-none hover-primary"
                  >
                    {g.displayName}
                  </Link>
                ))}
              </div>
            )}
          </div>

          <div className="col-lg-5">
            <div className="position-relative mx-auto" style={{ maxWidth: '380px' }}>
              <div className="glass-panel p-3 rounded-4 shadow-lg position-relative">
                <div
                  className="bg-dark rounded-3 overflow-hidden d-flex align-items-center justify-content-center"
                  style={{ height: '480px', border: '1px solid rgba(255,255,255,0.1)' }}
                >
                  <div className="text-center p-4">
                    <div className="text-primary mb-3">
                      <FaAndroid size={76} />
                    </div>
                    <h2 className="h3 text-white">Satta Live Companion</h2>
                    <p className="text-secondary mb-4">
                      Fast daily announcement tracking &amp; historical archive charts on mobile.
                    </p>
                    <Link href="/#download" className="btn-primary-custom btn-sm">
                      Download Info App
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function FeaturesSection() {
  const featuresList = [
    {
      icon: <FaBolt />,
      title: 'Fast Informational Updates',
      desc: 'Server-rendered result tables refresh regularly so announced numbers are visible immediately without delays.',
      color: '#2563EB',
    },
    {
      icon: <FaShieldAlt />,
      title: 'Reliable Archive Access',
      desc: 'Clean, structured records organized by market, month, and year for accurate historical verification.',
      color: '#10B981',
    },
    {
      icon: <FaMobileAlt />,
      title: 'Mobile Companion App',
      desc: 'Stay informed on the go with our lightweight Android companion app for daily schedule notifications.',
      color: '#F59E0B',
    },
    {
      icon: <FaSearch />,
      title: 'Dedicated Market Pages',
      desc: 'Every market has its own clean URL with timings, current records, monthly logs, and answers to common questions.',
      color: '#EC4899',
    },
    {
      icon: <FaSyncAlt />,
      title: 'Regular Schedule Sync',
      desc: 'Automated caching keeps live tables fresh within seconds while keeping page loads fast on any connection.',
      color: '#8B5CF6',
    },
    {
      icon: <FaDatabase />,
      title: 'Multi-Year Record Charts',
      desc: 'Inspect full day-by-day tables spanning previous months and years in a clear tabular format.',
      color: '#14B8A6',
    },
  ];

  return (
    <section
      id="features"
      className="section-padding position-relative"
      style={{ backgroundColor: 'var(--surface-color)' }}
    >
      <div className="container">
        <div className="text-center mb-5">
          <h2 className="section-title">Why Use Satta Live?</h2>
          <p className="section-subtitle">
            Built for speed, clarity, and reliable historical record tracking across all supported markets.
          </p>
        </div>

        <div className="row g-4">
          {featuresList.map((feature) => (
            <div key={feature.title} className="col-md-6 col-lg-4">
              <div className="glass-panel feature-card p-4 h-100 text-center">
                <div
                  className="d-inline-flex align-items-center justify-content-center rounded-3 mb-4"
                  style={{
                    width: '64px',
                    height: '64px',
                    backgroundColor: `${feature.color}20`,
                    color: feature.color,
                    fontSize: '28px',
                  }}
                >
                  {feature.icon}
                </div>
                <h3 className="h4 text-white mb-3">{feature.title}</h3>
                <p className="text-secondary mb-0">{feature.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function DownloadAppSection({
  apkDownloadUrl = 'https://download.sattalives.com/SattaLive.apk',
}) {
  return (
    <section id="download" className="section-padding position-relative overflow-hidden">
      <div className="container position-relative" style={{ zIndex: 1 }}>
        <div
          className="glass-panel p-0 overflow-hidden shadow-lg border-primary border-opacity-25"
          style={{ background: 'var(--gradient-surface)' }}
        >
          <div className="row g-0 align-items-center">
            <div className="col-lg-7 p-5 text-center text-lg-start">
              <span className="badge bg-primary bg-opacity-25 text-primary mb-3 py-2 px-3 fw-medium">
                Official Information App
              </span>
              <h2 className="display-6 fw-bold text-white mb-4">
                Download the <span className="text-primary">Satta Live</span> Android App
              </h2>
              <p className="text-secondary fs-5 mb-4 pb-2">
                Track daily announced numbers, review historical monthly charts, and receive timely informational schedule alerts directly on your Android smartphone.
              </p>

              <ul className="list-unstyled text-start mb-4 d-inline-block d-lg-block mx-auto mx-lg-0">
                <li className="mb-3 text-white fs-5 d-flex align-items-center gap-3">
                  <FaCheckCircle className="text-success" /> Instant Result Alert Notifications
                </li>
                <li className="mb-3 text-white fs-5 d-flex align-items-center gap-3">
                  <FaCheckCircle className="text-success" /> Complete Historical Record Archive
                </li>
                <li className="mb-3 text-white fs-5 d-flex align-items-center gap-3">
                  <FaCheckCircle className="text-success" /> Fast, Lightweight Mobile Interface
                </li>
              </ul>

              <a
                href={apkDownloadUrl}
                className="btn-primary-custom btn-lg px-5 py-3 fs-5 shadow-lg"
                style={{ animation: 'pulse 2s infinite' }}
              >
                <FaAndroid size={24} /> Download Android APK
              </a>
              <p className="text-muted mt-3 small mb-0">
                Informational result-tracking application for Android devices.
              </p>
            </div>

            <div
              className="col-lg-5 d-none d-lg-flex align-items-center justify-content-center p-5"
              style={{ background: 'rgba(37, 99, 235, 0.06)' }}
            >
              <div
                className="bg-dark rounded-4 shadow-lg text-center p-5 border border-secondary border-opacity-25"
                style={{ maxWidth: '280px' }}
              >
                <FaAndroid size={72} className="text-primary mb-3" />
                <h3 className="h4 text-white fw-bold">Satta Live</h3>
                <p className="text-secondary small mb-0">
                  Real-time informational updates &amp; historical charts in one clean app.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function AboutSection({ gamesCount = 7 }) {
  return (
    <section id="about" className="section-padding" style={{ backgroundColor: 'var(--surface-color)' }}>
      <div className="container">
        <div className="row align-items-center g-5">
          <div className="col-lg-6">
            <h2 className="section-title text-start mb-4">About Satta Live</h2>
            <p className="lead text-secondary mb-4">
              Satta Live is an informational and historical record-keeping portal designed to deliver accurate daily updates and structured monthly archive charts.
            </p>
            <p className="text-muted mb-5">
              Our platform organizes historical results chronologically across major markets such as Desawar, Delhi Bazar, Shree Ganesh, Faridabad, Ghaziabad, and Gali so visitors can verify past records quickly and transparently.
            </p>

            <div className="d-flex flex-column gap-4">
              <div className="d-flex align-items-start gap-3">
                <div className="bg-primary bg-opacity-25 p-3 rounded-3 text-primary mt-1">
                  <FaChartBar size={24} />
                </div>
                <div>
                  <h3 className="h5 text-white">Structured Historical Charts</h3>
                  <p className="text-secondary mb-0">
                    Day-by-day tables allow easy comparison across months and years.
                  </p>
                </div>
              </div>

              <div className="d-flex align-items-start gap-3">
                <div className="bg-success bg-opacity-25 p-3 rounded-3 text-success mt-1">
                  <FaUsers size={24} />
                </div>
                <div>
                  <h3 className="h5 text-white">Informational Transparency</h3>
                  <p className="text-secondary mb-0">
                    Clear announcement schedules and public records accessible without sign-up.
                  </p>
                </div>
              </div>

              <div className="d-flex align-items-start gap-3">
                <div className="bg-warning bg-opacity-25 p-3 rounded-3 text-warning mt-1">
                  <FaMobileAlt size={24} />
                </div>
                <div>
                  <h3 className="h5 text-white">Accessible Across Devices</h3>
                  <p className="text-secondary mb-0">
                    Server-rendered HTML pages load rapidly on desktop browsers and mobile connections.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="col-lg-6">
            <div className="glass-panel p-4 rounded-4">
              <div
                className="w-100 rounded-3 p-5 text-center border border-primary border-opacity-25"
                style={{ background: 'linear-gradient(45deg, #1e293b, #0f172a)' }}
              >
                <div className="display-4 fw-bold text-white mb-2">{gamesCount}+</div>
                <p className="text-primary mb-5 fs-5">Active Tracked Markets</p>

                <div className="display-4 fw-bold text-white mb-2">2020+</div>
                <p className="text-success mb-0 fs-5">Multi-Year Historical Archives</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

