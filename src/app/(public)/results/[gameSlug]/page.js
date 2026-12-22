import React from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { FaClock, FaHistory, FaCalendarAlt } from 'react-icons/fa';
import { getGameDetailBySlug, getTodayResults } from '../../../../lib/api';
import { getSiteUrl } from '../../../../lib/siteConfig';
import {
  buildBreadcrumbJsonLd,
  buildFaqJsonLd,
  buildPageMetadata,
} from '../../../../lib/gameMetadata';
import JsonLd from '../../../../components/JsonLd';
import FAQSection from '../../../../components/FAQSection';

export const revalidate = 45;

export async function generateStaticParams() {
  const todayData = await getTodayResults();
  return todayData.games.map((game) => ({
    gameSlug: game.slug,
  }));
}

export async function generateMetadata({ params }) {
  const { gameSlug } = await params;
  const detail = await getGameDetailBySlug(gameSlug);
  if (!detail) {
    return { title: 'Market Not Found | Satta Live' };
  }

  const { game } = detail;
  const siteUrl = getSiteUrl();
  const canonicalUrl = `${siteUrl}/results/${game.slug}`;

  return buildPageMetadata({
    title: game.meta_title,
    description: game.meta_description,
    canonicalUrl,
    siteUrl,
    type: 'article',
  });
}

export default async function GameResultDetailPage({ params }) {
  const { gameSlug } = await params;
  const detail = await getGameDetailBySlug(gameSlug);

  if (!detail) {
    notFound();
  }

  const { game, allGames, monthly, istDate } = detail;
  const siteUrl = getSiteUrl();
  const canonicalUrl = `${siteUrl}/results/${game.slug}`;

  const jsonLdSchemas = [
    buildBreadcrumbJsonLd([
      { name: 'Home', url: siteUrl },
      { name: 'Live Results', url: `${siteUrl}/results` },
      { name: game.displayName, url: canonicalUrl },
    ]),
    buildFaqJsonLd(game.faqs),
  ];

  const otherGames = allGames.filter((g) => g.slug !== game.slug);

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
                <Link href="/results" className="breadcrumb-link text-decoration-none">Results</Link>
              </li>
              <li className="breadcrumb-item active text-white" aria-current="page">
                {game.displayName}
              </li>
            </ol>
          </nav>

          <div className="d-flex flex-wrap align-items-center gap-3 mb-3">
            <span className="badge bg-primary bg-opacity-25 text-primary border border-primary border-opacity-25 px-3 py-2">
              <FaClock className="me-1" /> {game.result_timing}
            </span>
            <span className="badge bg-dark text-secondary border border-secondary border-opacity-25 px-3 py-2">
              Updated: {istDate}
            </span>
          </div>

          <h1 className="display-5 fw-bold text-white mb-3">{game.h1_title}</h1>
          <p className="lead text-secondary mb-5" style={{ maxWidth: '820px' }}>
            {game.intro_content}
          </p>

          <div className="row g-4 mb-5">
            <div className="col-md-6">
              <div
                className="glass-panel p-4 p-md-5 text-center h-100 border-success border-opacity-25"
                style={{ background: 'var(--surface-color)' }}
              >
                <span className="badge bg-success mb-3 px-3 py-2">Today&apos;s Result ({istDate})</span>
                <h2 className="h4 text-secondary mb-2">{game.displayName}</h2>
                <div className="display-1 fw-bold text-warning my-2">
                  {game.today_number || '--'}
                </div>
                <p className="text-muted small mb-0">
                  {game.today_number ? 'Official daily number updated' : `Awaiting announcement (${game.result_timing})`}
                </p>
              </div>
            </div>

            <div className="col-md-6">
              <div
                className="glass-panel p-4 p-md-5 text-center h-100 border-primary border-opacity-25"
                style={{ background: 'var(--surface-color)' }}
              >
                <span className="badge bg-primary mb-3 px-3 py-2">Yesterday&apos;s Result</span>
                <h2 className="h4 text-secondary mb-2">{game.displayName}</h2>
                <div className="display-1 fw-bold text-white my-2">
                  {game.yesterday_number || '--'}
                </div>
                <p className="text-muted small mb-0">Previous declared daily record</p>
              </div>
            </div>
          </div>

          <div className="glass-panel p-4 mb-5">
            <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center gap-3 mb-4">
              <div>
                <h2 className="h4 text-white mb-1">
                  <FaCalendarAlt className="text-primary me-2" />
                  {game.displayName} Result Chart — {monthly.monthLabel} {monthly.year}
                </h2>
                <p className="text-secondary small mb-0">
                  Day-by-day recorded numbers for {monthly.monthLabel} {monthly.year}.
                </p>
              </div>
              <div className="d-flex gap-2">
                <Link
                  href={`/charts/${game.slug}`}
                  className="btn-primary-custom btn-sm"
                >
                  <FaHistory /> Full {game.displayName} Archive
                </Link>
              </div>
            </div>

            <div className="table-responsive rounded-3">
              <table className="table table-hover table-borderless align-middle m-0">
                <thead style={{ backgroundColor: 'rgba(0,0,0,0.25)' }}>
                  <tr>
                    <th className="py-3 px-4 text-secondary fw-semibold border-bottom border-secondary border-opacity-25">
                      DATE
                    </th>
                    <th className="py-3 px-4 text-secondary fw-semibold border-bottom border-secondary border-opacity-25 text-center">
                      DAY
                    </th>
                    <th className="py-3 px-4 text-secondary fw-semibold border-bottom border-secondary border-opacity-25 text-end">
                      {game.displayName.toUpperCase()} NUMBER
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {monthly.rows.map((row) => (
                    <tr
                      key={row.date}
                      style={{ borderBottom: '1px solid rgba(255,255,255,0.06)' }}
                    >
                      <td className="py-2 px-4 text-white fw-medium">{row.date}</td>
                      <td className="py-2 px-4 text-secondary text-center">Day {row.dayPadded}</td>
                      <td className="py-2 px-4 text-end">
                        <span
                          className={`fs-5 fw-bold ${
                            row.number !== '--' ? 'text-warning' : 'text-muted'
                          }`}
                        >
                          {row.number}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {otherGames.length > 0 && (
            <div className="mb-4">
              <h2 className="h4 text-white mb-3">Other Market Results &amp; Charts</h2>
              <div className="row g-3">
                {otherGames.map((other) => (
                  <div key={other.slug} className="col-sm-6 col-md-4 col-lg-3">
                    <div className="game-link-card p-3 d-flex flex-column justify-content-between h-100">
                      <div>
                        <Link
                          href={`/results/${other.slug}`}
                          className="fw-semibold text-white text-decoration-none hover-primary d-block"
                        >
                          {other.displayName} Result
                        </Link>
                        <div className="text-muted small mb-2">Today: {other.today_number || '--'}</div>
                      </div>
                      <Link
                        href={`/charts/${other.slug}`}
                        className="small text-primary text-decoration-none hover-primary"
                      >
                        {other.displayName} Monthly Chart &rarr;
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      <FAQSection
        faqs={game.faqs}
        title={`${game.displayName} Frequently Asked Questions`}
        subtitle={`Schedule, chart archive, and informational updates for ${game.displayName}.`}
      />
    </>
  );
}
