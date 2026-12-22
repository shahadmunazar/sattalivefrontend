'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';

function toSlug(value) {
  return String(value || '')
    .trim()
    .toLowerCase()
    .replace(/&/g, ' and ')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export default function AdminSeoSettingsPage() {
  const [settings, setSettings] = useState(null);
  const [games, setGames] = useState({});
  const [selectedSlug, setSelectedSlug] = useState('desawar');
  const [newGameName, setNewGameName] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    const token = localStorage.getItem('authToken');
    const loadAll = async () => {
      try {
        const [settingsRes, seoRes] = await Promise.all([
          fetch('/api/site-settings'),
          fetch('/api/admin/seo', {
            headers: { Authorization: `Bearer ${token}` },
          }),
        ]);

        if (settingsRes.ok) {
          const sJson = await settingsRes.json();
          setSettings(sJson.data);
        }
        if (seoRes.ok) {
          const seoJson = await seoRes.json();
          const map = seoJson.data?.games || {};
          setGames(map);
          const keys = Object.keys(map);
          if (keys.length > 0 && !map[selectedSlug]) {
            setSelectedSlug(keys[0]);
          }
        }
      } catch (err) {
        setError('Failed to load SEO configuration: ' + err.message);
      }
    };
    loadAll();
  }, [selectedSlug]);

  const currentGame = games[selectedSlug] || null;

  const handleAddGameSeo = () => {
    const slug = toSlug(newGameName);
    if (!slug) return;
    const displayName = newGameName.trim();
    if (!games[slug]) {
      setGames((prev) => ({
        ...prev,
        [slug]: {
          slug,
          displayName,
          meta_title: `${displayName} Result Today, Timing & Chart | Satta Live`,
          meta_description: `Check today's ${displayName} informational result, yesterday's declared number, official schedule timing, and monthly historical chart on Satta Live.`,
          h1_title: `${displayName} Live Result & Historical Record Chart`,
          result_timing: 'Daily Scheduled Announcement (IST)',
          intro_content: `Review today's ${displayName} informational update, yesterday's recorded number, and the chronological monthly record table on Satta Live.`,
          faqs: [],
        },
      }));
    }
    setSelectedSlug(slug);
    setNewGameName('');
  };

  const handleSaveSettings = async (e) => {
    e.preventDefault();
    setMessage('');
    setError('');
    const token = localStorage.getItem('authToken');
    try {
      const res = await fetch('/api/site-settings', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(settings),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.message);
      setMessage(json.message);
    } catch (err) {
      setError(err.message);
    }
  };

  const handleSaveGameSeo = async (e) => {
    e.preventDefault();
    if (!currentGame) return;
    setMessage('');
    setError('');
    const token = localStorage.getItem('authToken');
    try {
      const res = await fetch('/api/admin/seo', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(currentGame),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.message);
      setMessage(json.message);
    } catch (err) {
      setError(err.message);
    }
  };

  const updateGameField = (field, value) => {
    setGames((prev) => ({
      ...prev,
      [selectedSlug]: {
        ...prev[selectedSlug],
        [field]: value,
      },
    }));
  };

  return (
    <div className="d-flex flex-column gap-4">
      <h2 className="h4 mb-0">SEO Metadata &amp; Site Settings</h2>
      {message && <div className="alert alert-success">{message}</div>}
      {error && <div className="alert alert-danger">{error}</div>}

      {settings && (
        <form onSubmit={handleSaveSettings} className="card p-4">
          <h3 className="h5 mb-3">Global Contact &amp; Site Settings</h3>
          <div className="row g-3">
            <div className="col-md-6">
              <label className="form-label">Support Email</label>
              <input
                type="email"
                className="form-control bg-white text-dark border"
                value={settings.contactEmail || ''}
                onChange={(e) => setSettings({ ...settings, contactEmail: e.target.value })}
              />
            </div>
            <div className="col-md-6">
              <label className="form-label">Support Phone (Optional)</label>
              <input
                type="text"
                className="form-control bg-white text-dark border"
                value={settings.contactPhone || ''}
                onChange={(e) => setSettings({ ...settings, contactPhone: e.target.value })}
              />
            </div>
            <div className="col-md-6">
              <label className="form-label">Support Hours</label>
              <input
                type="text"
                className="form-control bg-white text-dark border"
                value={settings.contactHours || ''}
                onChange={(e) => setSettings({ ...settings, contactHours: e.target.value })}
              />
            </div>
            <div className="col-md-6">
              <label className="form-label">APK Download URL</label>
              <input
                type="url"
                className="form-control bg-white text-dark border"
                value={settings.apkDownloadUrl || ''}
                onChange={(e) => setSettings({ ...settings, apkDownloadUrl: e.target.value })}
              />
            </div>
            <div className="col-12">
              <label className="form-label">Footer Disclaimer</label>
              <textarea
                className="form-control bg-white text-dark border"
                rows={2}
                value={settings.disclaimer || ''}
                onChange={(e) => setSettings({ ...settings, disclaimer: e.target.value })}
              />
            </div>
            <div className="col-12">
              <button type="submit" className="btn btn-primary">Save Site Settings</button>
            </div>
          </div>
        </form>
      )}

      {currentGame && (
        <form onSubmit={handleSaveGameSeo} className="card p-4">
          <div className="d-flex flex-wrap justify-content-between align-items-center gap-3 mb-3">
            <h3 className="h5 mb-0">Per-Market Meta Title, Meta Description &amp; Links</h3>
            <div className="d-flex flex-wrap gap-2 align-items-center">
              <select
                className="form-select w-auto"
                value={selectedSlug}
                onChange={(e) => setSelectedSlug(e.target.value)}
              >
                {Object.keys(games).map((slug) => (
                  <option key={slug} value={slug}>
                    {games[slug].displayName} ({slug})
                  </option>
                ))}
              </select>
              <input
                type="text"
                className="form-control bg-white text-dark border w-auto"
                placeholder="New market name..."
                value={newGameName}
                onChange={(e) => setNewGameName(e.target.value)}
              />
              <button
                type="button"
                className="btn btn-outline-secondary btn-sm"
                onClick={handleAddGameSeo}
              >
                + Add Market SEO
              </button>
            </div>
          </div>

          <div className="alert alert-light border d-flex flex-wrap justify-content-between align-items-center gap-2 mb-3">
            <div className="small">
              <strong>Generated URLs:</strong>{' '}
              <code>/results/{currentGame.slug}</code> &middot; <code>/charts/{currentGame.slug}</code>
            </div>
            <div className="d-flex gap-2">
              <Link href={`/results/${currentGame.slug}`} target="_blank" className="btn btn-outline-primary btn-sm">
                Open Result Page
              </Link>
              <Link href={`/charts/${currentGame.slug}`} target="_blank" className="btn btn-outline-primary btn-sm">
                Open Chart Page
              </Link>
            </div>
          </div>

          <div className="row g-3">
            <div className="col-md-6">
              <label className="form-label">
                Meta Title ({(currentGame.meta_title || '').length} chars — target 50–60)
              </label>
              <input
                type="text"
                className="form-control bg-white text-dark border"
                value={currentGame.meta_title || ''}
                onChange={(e) => updateGameField('meta_title', e.target.value)}
              />
            </div>
            <div className="col-md-6">
              <label className="form-label">Result Timing</label>
              <input
                type="text"
                className="form-control bg-white text-dark border"
                value={currentGame.result_timing || ''}
                onChange={(e) => updateGameField('result_timing', e.target.value)}
              />
            </div>
            <div className="col-12">
              <label className="form-label">
                Meta Description ({(currentGame.meta_description || '').length} chars — target 130–155)
              </label>
              <textarea
                className="form-control bg-white text-dark border"
                rows={2}
                value={currentGame.meta_description || ''}
                onChange={(e) => updateGameField('meta_description', e.target.value)}
              />
            </div>
            <div className="col-12">
              <label className="form-label">H1 Title</label>
              <input
                type="text"
                className="form-control bg-white text-dark border"
                value={currentGame.h1_title || ''}
                onChange={(e) => updateGameField('h1_title', e.target.value)}
              />
            </div>
            <div className="col-12">
              <label className="form-label">Intro Content</label>
              <textarea
                className="form-control bg-white text-dark border"
                rows={3}
                value={currentGame.intro_content || ''}
                onChange={(e) => updateGameField('intro_content', e.target.value)}
              />
            </div>
            <div className="col-12">
              <button type="submit" className="btn btn-primary">Save Market SEO</button>
            </div>
          </div>
        </form>
      )}
    </div>
  );
}
