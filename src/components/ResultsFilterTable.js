'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { FaSearch, FaChartBar, FaExternalLinkAlt } from 'react-icons/fa';

export default function ResultsFilterTable({ games = [] }) {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredGames = searchTerm.trim()
    ? games.filter((item) => {
        const q = searchTerm.toLowerCase();
        return (
          item.displayName.toLowerCase().includes(q) ||
          item.category_name.toLowerCase().includes(q) ||
          item.slug.toLowerCase().includes(q)
        );
      })
    : games;

  return (
    <div className="glass-panel p-4">
      <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center mb-4 gap-3">
        <div>
          <h3 className="text-white m-0 h4">All Daily Results</h3>
          <p className="text-secondary small m-0 mt-1">
            Click any market name for its dedicated timing, historical table, and FAQs.
          </p>
        </div>

        <div className="position-relative" style={{ maxWidth: '300px', width: '100%' }}>
          <label htmlFor="game-search-input" className="visually-hidden">
            Search games
          </label>
          <div className="position-absolute top-50 translate-middle-y ms-3 text-muted">
            <FaSearch />
          </div>
          <input
            id="game-search-input"
            type="search"
            className="form-control ps-5"
            placeholder="Filter markets..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      <div className="table-responsive rounded-3">
        <table className="table table-hover table-borderless align-middle m-0" style={{ minWidth: '640px' }}>
          <thead style={{ backgroundColor: 'rgba(0,0,0,0.25)' }}>
            <tr>
              <th className="py-3 px-4 text-secondary fw-semibold border-bottom border-secondary border-opacity-25">
                GAME NAME
              </th>
              <th className="py-3 px-4 text-secondary fw-semibold border-bottom border-secondary border-opacity-25">
                TIMING
              </th>
              <th className="py-3 px-4 text-secondary fw-semibold border-bottom border-secondary border-opacity-25 text-center">
                YESTERDAY
              </th>
              <th className="py-3 px-4 text-secondary fw-semibold border-bottom border-secondary border-opacity-25 text-center">
                TODAY
              </th>
              <th className="py-3 px-4 text-secondary fw-semibold border-bottom border-secondary border-opacity-25 text-end">
                CHART &amp; DETAILS
              </th>
            </tr>
          </thead>
          <tbody>
            {filteredGames.length > 0 ? (
              filteredGames.map((item) => (
                <tr
                  key={item.slug || item.category_id}
                  style={{ borderBottom: '1px solid rgba(255,255,255,0.06)' }}
                >
                  <td className="py-3 px-4">
                    <Link
                      href={`/results/${item.slug}`}
                      className="fw-bold text-white text-uppercase text-decoration-none hover-primary"
                      style={{ letterSpacing: '0.8px' }}
                    >
                      {item.category_name}
                    </Link>
                  </td>
                  <td className="py-3 px-4 text-secondary small">
                    {item.result_timing}
                  </td>
                  <td className="py-3 px-4 text-center">
                    <span className="fs-5 text-secondary fw-medium">
                      {item.yesterday_number || '--'}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-center">
                    <span className="fs-5 text-warning fw-bold">
                      {item.today_number || '--'}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-end">
                    <div className="d-inline-flex gap-2">
                      <Link
                        href={`/results/${item.slug}`}
                        className="btn btn-sm btn-outline-light rounded-pill px-3"
                      >
                        Result <FaExternalLinkAlt size={11} className="ms-1" />
                      </Link>
                      <Link
                        href={`/charts/${item.slug}`}
                        className="btn btn-sm btn-outline-primary rounded-pill px-3"
                      >
                        <FaChartBar className="me-1" /> Chart
                      </Link>
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={5} className="text-center py-5 text-muted">
                  No markets found matching your filter.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

