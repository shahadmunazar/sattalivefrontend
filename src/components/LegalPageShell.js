import React from 'react';
import Link from 'next/link';
import { getSiteUrl } from '../lib/siteConfig';
import { buildBreadcrumbJsonLd } from '../lib/gameMetadata';
import JsonLd from './JsonLd';

export default function LegalPageShell({ title, slug, updatedDate, sections = [] }) {
  const siteUrl = getSiteUrl();
  const breadcrumb = buildBreadcrumbJsonLd([
    { name: 'Home', url: siteUrl },
    { name: title, url: `${siteUrl}/${slug}` },
  ]);

  return (
    <>
      <JsonLd data={breadcrumb} />
      <section style={{ paddingTop: '120px', paddingBottom: '80px' }}>
        <div className="container" style={{ maxWidth: '860px' }}>
          <nav aria-label="breadcrumb" className="mb-3">
            <ol className="breadcrumb mb-0">
              <li className="breadcrumb-item">
                <Link href="/" className="breadcrumb-link text-decoration-none">Home</Link>
              </li>
              <li className="breadcrumb-item active text-white" aria-current="page">
                {title}
              </li>
            </ol>
          </nav>

          <div className="glass-panel p-4 p-md-5">
            <h1 className="text-white mb-2">{title}</h1>
            <p className="text-muted small mb-4">Last updated: {updatedDate}</p>

            {sections.map((section) => (
              <div key={section.heading} className="mb-4">
                <h2 className="h4 text-white mb-2">{section.heading}</h2>
                <p className="text-secondary mb-0">{section.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

