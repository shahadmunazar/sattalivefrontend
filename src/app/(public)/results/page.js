import React from 'react';
import Link from 'next/link';
import { getTodayResults } from '../../../lib/api';
import { getSiteSettings, getSiteUrl } from '../../../lib/siteConfig';
import {
  buildBreadcrumbJsonLd,
  buildFaqJsonLd,
  buildPageMetadata,
} from '../../../lib/gameMetadata';
import JsonLd from '../../../components/JsonLd';
import LiveResultsSection from '../../../components/LiveResultsSection';
import FAQSection from '../../../components/FAQSection';

export const revalidate = 45;

const RESULTS_FAQS = [
  {
    question: 'Which markets are listed in the Satta Live results directory?',
    answer:
      'The directory lists all active tracked markets including Desawar, Delhi Bazar, Shree Ganesh, Faridabad, New Faridabad, Ghaziabad, and Gali, along with any newly added markets.',
  },
  {
    question: 'How do I check a specific market chart or announcement timing?',
    answer:
      'Click on any market name in the table or directory cards below to open its dedicated page with daily timings, today and yesterday numbers, and monthly historical records.',
  },
  {
    question: 'What does "--" mean in the Today column?',
    answer:
      'A "--" value means today’s official number for that market has not yet been announced according to its daily schedule.',
  },
];

export async function generateMetadata() {
  const settings = await getSiteSettings();
  const siteUrl = getSiteUrl();
  const title = `All Live Results Today & Market Timings | ${settings.siteName}`;
  const description = `Browse today's and yesterday's declared numbers, official daily timings, and monthly record chart links across all markets on ${settings.siteName}.`;

  return buildPageMetadata({
    title,
    description,
    canonicalUrl: `${siteUrl}/results`,
    siteUrl,
  });
}

export default async function ResultsDirectoryPage() {
  const todayData = await getTodayResults();
  const siteUrl = getSiteUrl();

  const jsonLdSchemas = [
    buildBreadcrumbJsonLd([
      { name: 'Home', url: siteUrl },
      { name: 'Live Results', url: `${siteUrl}/results` },
    ]),
    buildFaqJsonLd(RESULTS_FAQS),
  ];

  return (
    <>
      <JsonLd data={jsonLdSchemas} />

      <section style={{ paddingTop: '120px', paddingBottom: '20px' }}>
        <div className="container">
          <nav aria-label="breadcrumb" className="mb-3">
            <ol className="breadcrumb mb-0">
              <li className="breadcrumb-item">
                <Link href="/" className="breadcrumb-link text-decoration-none">Home</Link>
              </li>
              <li className="breadcrumb-item active text-white" aria-current="page">
                Results
              </li>
            </ol>
          </nav>

          <h1 className="display-5 fw-bold text-white mb-3">
            All Markets Live Results &amp; Daily Updates
          </h1>
          <p className="lead text-secondary mb-0" style={{ maxWidth: '780px' }}>
            Complete informational directory of today&apos;s and yesterday&apos;s declared numbers as of {todayData.istDate}. Open any market below for its historical record chart and daily schedule.
          </p>
        </div>
      </section>

      <LiveResultsSection
        games={todayData.games}
        todayHighlight={todayData.todayHighlight}
        yesterdayHighlight={todayData.yesterdayHighlight}
        istDate={todayData.istDate}
        showHeading={false}
      />

      <section className="pb-5">
        <div className="container">
          <h2 className="h3 text-white mb-4">Market Directory &amp; Archive Links</h2>
          <div className="row g-4">
            {todayData.games.map((game) => (
              <div key={game.slug} className="col-md-6 col-lg-4">
                <div className="game-link-card p-4 h-100 d-flex flex-column justify-content-between">
                  <div>
                    <div className="d-flex justify-content-between align-items-start mb-2">
                      <h3 className="h5 text-white mb-0">
                        <Link href={`/results/${game.slug}`} className="text-white text-decoration-none hover-primary">
                          {game.displayName}
                        </Link>
                      </h3>
                      <span className="badge bg-primary bg-opacity-25 text-primary">
                        {game.today_number || 'Pending'}
                      </span>
                    </div>
                    <p className="text-muted small mb-2">Timing: {game.result_timing}</p>
                    <p className="text-secondary small mb-3">
                      Yesterday: <strong className="text-white">{game.yesterday_number || '--'}</strong>
                    </p>
                  </div>
                  <div className="d-flex gap-2">
                    <Link href={`/results/${game.slug}`} className="btn btn-sm btn-outline-light rounded-pill px-3">
                      {game.displayName} Result
                    </Link>
                    <Link href={`/charts/${game.slug}`} className="btn btn-sm btn-outline-primary rounded-pill px-3">
                      {game.displayName} Chart
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <FAQSection
        faqs={RESULTS_FAQS}
        title="Results Directory FAQ"
        subtitle="Common questions about daily result schedules and record updates."
      />
    </>
  );
}
