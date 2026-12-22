'use client';

import Link from 'next/link';

export default function AdminHomePage() {
  return (
    <div>
      <h2 className="h4 mb-3">Admin Overview</h2>
      <p className="text-muted mb-4">
        Manage platform users, market categories, SEO metadata, and configurable contact settings.
      </p>

      <div className="row g-3">
        <div className="col-md-4">
          <div className="card p-3 h-100">
            <h5>Users Management</h5>
            <p className="text-muted small">View, update, or remove user accounts from liveapi.</p>
            <Link href="/admin/users" className="btn btn-primary btn-sm mt-auto align-self-start">
              Open Users
            </Link>
          </div>
        </div>
        <div className="col-md-4">
          <div className="card p-3 h-100">
            <h5>Categories / Markets</h5>
            <p className="text-muted small">Inspect active result categories and schedules.</p>
            <Link href="/admin/category" className="btn btn-primary btn-sm mt-auto align-self-start">
              Open Categories
            </Link>
          </div>
        </div>
        <div className="col-md-4">
          <div className="card p-3 h-100">
            <h5>SEO &amp; Site Settings</h5>
            <p className="text-muted small">
              Edit per-game meta titles, descriptions, timings, FAQs, and contact details.
            </p>
            <Link href="/admin/seo" className="btn btn-primary btn-sm mt-auto align-self-start">
              Configure SEO
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

