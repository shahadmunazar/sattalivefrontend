import React from 'react';
import Link from 'next/link';
import { FaChartLine, FaHistory } from 'react-icons/fa';
import ResultsFilterTable from './ResultsFilterTable';

export default function LiveResultsSection({
  games = [],
  todayHighlight = null,
  yesterdayHighlight = null,
  istDate = '',
  showHeading = true,
}) {
  return (
    <section id="results" className="section-padding">
      <div className="container">
        {showHeading ? (
          <div className="text-center mb-4">
            <h2 className="section-title">Live Results &amp; Historical Charts</h2>
            <p className="section-subtitle">
              Updated informational numbers for {istDate || 'today'} alongside dedicated record pages and monthly charts.
            </p>
          </div>
        ) : (
          <h2 className="visually-hidden">Today and Yesterday Highlight Results</h2>
        )}

        <div className="d-flex flex-wrap justify-content-center gap-3 mb-5">
          <Link href="/results" className="btn-primary-custom">
            <FaChartLine /> All Games Directory
          </Link>
          <Link href="/charts" className="btn-secondary-custom">
            <FaHistory /> Monthly / Yearly Charts
          </Link>
        </div>

        <div className="row g-4 mb-5">
          <div className="col-md-6">
            <div
              className="glass-panel p-5 text-center h-100 position-relative overflow-hidden border-success border-opacity-25"
              style={{ background: 'var(--surface-color)' }}
            >
              <div
                className="position-absolute top-0 start-0 w-100"
                style={{ height: '4px', background: 'var(--secondary-color)' }}
              />
              <span className="badge bg-success mb-3 py-2 px-3 fw-medium">
                Today LIVE {todayHighlight?.openTime ? `(${todayHighlight.openTime} IST)` : ''}
              </span>
              <h3 className="text-secondary mb-1">
                {todayHighlight?.slug ? (
                  <Link href={`/results/${todayHighlight.slug}`} className="text-secondary text-decoration-none hover-primary">
                    {todayHighlight.name || todayHighlight.displayName}
                  </Link>
                ) : (
                  todayHighlight?.displayName || '---'
                )}
              </h3>
              <div
                className="display-1 fw-bold text-white my-3"
                style={{ textShadow: '0 0 20px rgba(16,185,129,0.4)' }}
              >
                {todayHighlight?.number || '--'}
              </div>
              {todayHighlight?.slug && (
                <Link href={`/results/${todayHighlight.slug}`} className="small text-info text-decoration-none">
                  View {todayHighlight.displayName} Chart &rarr;
                </Link>
              )}
            </div>
          </div>

          <div className="col-md-6">
            <div
              className="glass-panel p-5 text-center h-100 position-relative overflow-hidden border-primary border-opacity-25"
              style={{ background: 'var(--surface-color)' }}
            >
              <div
                className="position-absolute top-0 start-0 w-100"
                style={{ height: '4px', background: 'var(--gradient-primary)' }}
              />
              <span className="badge bg-primary mb-3 py-2 px-3 fw-medium">Yesterday Record</span>
              <h3 className="text-secondary mb-1">
                {yesterdayHighlight?.slug ? (
                  <Link href={`/results/${yesterdayHighlight.slug}`} className="text-secondary text-decoration-none hover-primary">
                    {yesterdayHighlight.name || yesterdayHighlight.displayName}
                  </Link>
                ) : (
                  yesterdayHighlight?.displayName || '---'
                )}
              </h3>
              <div
                className="display-1 fw-bold text-white my-3"
                style={{ textShadow: '0 0 20px rgba(37,99,235,0.4)' }}
              >
                {yesterdayHighlight?.number || '--'}
              </div>
              {yesterdayHighlight?.slug && (
                <Link href={`/charts/${yesterdayHighlight.slug}`} className="small text-info text-decoration-none">
                  Browse Monthly History &rarr;
                </Link>
              )}
            </div>
          </div>
        </div>

        <ResultsFilterTable games={games} />
      </div>
    </section>
  );
}

