import React from 'react';
import Link from 'next/link';
import { getIstDateParts, MONTH_NAMES } from '../lib/api';
import { getSiteUrl } from '../lib/siteConfig';
import { buildBreadcrumbJsonLd, buildFaqJsonLd } from '../lib/gameMetadata';
import JsonLd from './JsonLd';
import HistoricalChartClient from './HistoricalChartClient';
import FAQSection from './FAQSection';

export default function GameChartPageView({ detail }) {
  const { game, allGames, monthly } = detail;
  const ist = getIstDateParts();
  const siteUrl = getSiteUrl();
  const canonicalUrl = `${siteUrl}/charts/${game.slug}`;

  const jsonLdSchemas = [
    buildBreadcrumbJsonLd([
      { name: 'Home', url: siteUrl },
      { name: 'Charts', url: `${siteUrl}/charts` },
      { name: `${game.displayName} Chart`, url: canonicalUrl },
    ]),
    buildFaqJsonLd(game.faqs),
  ];

  return (
    <>
      <JsonLd data={jsonLdSchemas} />

      <section style={{ paddingTop: '120px', paddingBottom: '40px' }}>
        <div className="container">
          <nav aria-label="breadcrumb" className="mb-3">
            <ol className="breadcrumb mb-0">
              <li className="breadcrumb-item">
                <Link href="/" className="breadcrumb-link text-decoration-none">Home</Link>
              </li>
              <li className="breadcrumb-item">
                <Link href="/charts" className="breadcrumb-link text-decoration-none">Charts</Link>
              </li>
              <li className="breadcrumb-item active text-white" aria-current="page">
                {game.displayName}
              </li>
            </ol>
          </nav>

          <div className="d-flex flex-wrap justify-content-between align-items-end gap-3 mb-4">
            <div>
              <h1 className="display-5 fw-bold text-white mb-2">
                {game.displayName} Historical Chart — {monthly.monthLabel} {monthly.year}
              </h1>
              <p className="lead text-secondary mb-0" style={{ maxWidth: '780px' }}>
                Complete day-by-day record archive for {game.displayName}. Timing: {game.result_timing}.
              </p>
            </div>
            <Link href={`/results/${game.slug}`} className="btn-secondary-custom">
              Today&apos;s {game.displayName} Result
            </Link>
          </div>

          <HistoricalChartClient
            initialMonth={monthly.month}
            initialYear={monthly.year}
            currentYear={ist.year}
            gameSlug={game.slug}
          />

          <div className="d-flex flex-wrap gap-2 mb-4">
            {MONTH_NAMES.map((m) => (
              <Link
                key={m.value}
                href={`/charts/${game.slug}/${monthly.year}/${m.value}`}
                className={`badge text-decoration-none py-2 px-3 ${
                  m.value === monthly.month
                    ? 'bg-primary text-white'
                    : 'bg-dark text-secondary border border-secondary border-opacity-25'
                }`}
              >
                {m.label.slice(0, 3)} {monthly.year}
              </Link>
            ))}
          </div>

          <div className="glass-panel p-0 overflow-hidden mb-5">
            <div className="bg-primary bg-opacity-10 p-3 border-bottom border-primary border-opacity-25 text-center">
              <h2 className="h4 text-white m-0">
                {game.displayName} Monthly Archive ({monthly.monthLabel} {monthly.year})
              </h2>
            </div>
            <div className="table-responsive">
              <table className="table table-hover table-borderless align-middle m-0">
                <thead style={{ backgroundColor: 'var(--surface-color)' }}>
                  <tr>
                    <th className="py-3 px-4 text-secondary fw-semibold border-bottom border-secondary border-opacity-25">
                      DATE
                    </th>
                    <th className="py-3 px-4 text-secondary fw-semibold border-bottom border-secondary border-opacity-25 text-center">
                      DAY
                    </th>
                    <th className="py-3 px-4 text-secondary fw-semibold border-bottom border-secondary border-opacity-25 text-end">
                      DECLARED NUMBER
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {monthly.rows.map((row) => (
                    <tr key={row.date} style={{ borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
                      <td className="py-2 px-4 text-white fw-medium">{row.date}</td>
                      <td className="py-2 px-4 text-secondary text-center">Day {row.dayPadded}</td>
                      <td className="py-2 px-4 text-end">
                        <span className={`fs-5 fw-bold ${row.number !== '--' ? 'text-warning' : 'text-muted'}`}>
                          {row.number}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="mb-4">
            <h2 className="h4 text-white mb-3">All Market Historical Charts</h2>
            <div className="d-flex flex-wrap gap-2">
              {allGames.map((g) => (
                <Link
                  key={g.slug}
                  href={`/charts/${g.slug}`}
                  className={`btn btn-sm rounded-pill px-3 ${
                    g.slug === game.slug ? 'btn-primary' : 'btn-outline-secondary text-light'
                  }`}
                >
                  {g.displayName} Chart
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <FAQSection
        faqs={game.faqs}
        title={`${game.displayName} Chart FAQs`}
        subtitle={`Information about ${game.displayName} monthly records and update schedules.`}
      />
    </>
  );
}

