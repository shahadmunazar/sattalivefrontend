import React from 'react';
import Link from 'next/link';
import { getIstDateParts } from '../lib/api';
import { getSiteUrl } from '../lib/siteConfig';
import { buildBreadcrumbJsonLd } from '../lib/gameMetadata';
import JsonLd from './JsonLd';
import HistoricalChartClient from './HistoricalChartClient';

export default function MultiGameChartView({ monthlyData, canonicalPath = '/charts' }) {
  const ist = getIstDateParts();
  const siteUrl = getSiteUrl();

  const breadcrumbSchema = buildBreadcrumbJsonLd([
    { name: 'Home', url: siteUrl },
    { name: 'Historical Charts', url: `${siteUrl}/charts` },
    ...(canonicalPath !== '/charts'
      ? [{ name: `${monthlyData.monthLabel} ${monthlyData.year}`, url: `${siteUrl}${canonicalPath}` }]
      : []),
  ]);

  return (
    <>
      <JsonLd data={breadcrumbSchema} />

      <section style={{ paddingTop: '120px', paddingBottom: '80px' }}>
        <div className="container">
          <nav aria-label="breadcrumb" className="mb-3">
            <ol className="breadcrumb mb-0">
              <li className="breadcrumb-item">
                <Link href="/" className="breadcrumb-link text-decoration-none">Home</Link>
              </li>
              <li className="breadcrumb-item">
                <Link href="/charts" className="breadcrumb-link text-decoration-none">Charts</Link>
              </li>
              {canonicalPath !== '/charts' && (
                <li className="breadcrumb-item active text-white" aria-current="page">
                  {monthlyData.monthLabel} {monthlyData.year}
                </li>
              )}
            </ol>
          </nav>

          <h1 className="display-5 fw-bold text-white mb-3">
            Monthly &amp; Yearly Historical Charts ({monthlyData.monthLabel} {monthlyData.year})
          </h1>
          <p className="lead text-secondary mb-4" style={{ maxWidth: '800px' }}>
            Complete day-by-day archive matrix across all markets. Click any market header to open its dedicated chart archive.
          </p>

          <HistoricalChartClient
            initialMonth={monthlyData.month}
            initialYear={monthlyData.year}
            currentYear={ist.year}
          />

          {monthlyData.categories.length > 0 && (
            <div className="d-flex flex-wrap gap-2 mb-4">
              {monthlyData.categories.map((cat) => (
                <Link
                  key={cat.slug}
                  href={`/charts/${cat.slug}`}
                  className="badge bg-dark text-light border border-secondary border-opacity-25 px-3 py-2 text-decoration-none hover-primary"
                >
                  {cat.displayName} Chart
                </Link>
              ))}
            </div>
          )}

          {monthlyData.categories.length > 0 ? (
            <div className="glass-panel p-0 overflow-hidden">
              <div className="bg-primary bg-opacity-10 p-3 border-bottom border-primary border-opacity-25 text-center">
                <h2 className="h4 text-white m-0">
                  Record Chart — {monthlyData.monthLabel} {monthlyData.year}
                </h2>
              </div>
              <div className="table-responsive">
                <table className="table table-hover table-borderless align-middle m-0 text-center" style={{ minWidth: '820px' }}>
                  <thead style={{ backgroundColor: 'var(--surface-color)' }}>
                    <tr>
                      <th
                        className="py-3 px-3 text-primary fw-bold border-end border-secondary border-opacity-25"
                        style={{ minWidth: '90px' }}
                      >
                        DATE
                      </th>
                      {monthlyData.categories.map((cat) => (
                        <th
                          key={cat.slug}
                          className="py-3 px-3 text-secondary fw-semibold border-bottom border-secondary border-opacity-25 text-uppercase"
                          style={{ minWidth: '120px' }}
                        >
                          <Link href={`/charts/${cat.slug}`} className="text-secondary text-decoration-none hover-primary">
                            {cat.name}
                          </Link>
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {monthlyData.days.map((dayRow) => (
                      <tr key={dayRow.day} style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                        <td className="py-2 px-3 fw-bold text-white border-end border-secondary border-opacity-25 bg-dark bg-opacity-25">
                          {dayRow.dayPadded}
                        </td>
                        {monthlyData.categories.map((cat, colIdx) => {
                          const val = dayRow.values[colIdx] || '--';
                          return (
                            <td key={cat.slug} className="py-2 px-3">
                              <span className={`fw-medium ${val !== '--' ? 'text-warning fs-5' : 'text-muted'}`}>
                                {val}
                              </span>
                            </td>
                          );
                        })}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ) : (
            <div className="glass-panel p-5 text-center">
              <p className="text-muted fs-5 mb-0">
                No chart records available for {monthlyData.monthLabel} {monthlyData.year}.
              </p>
            </div>
          )}
        </div>
      </section>
    </>
  );
}

