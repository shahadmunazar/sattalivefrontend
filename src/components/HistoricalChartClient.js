'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { FaCalendarAlt, FaSearch } from 'react-icons/fa';

const MONTHS = [
  { value: '01', label: 'January' },
  { value: '02', label: 'February' },
  { value: '03', label: 'March' },
  { value: '04', label: 'April' },
  { value: '05', label: 'May' },
  { value: '06', label: 'June' },
  { value: '07', label: 'July' },
  { value: '08', label: 'August' },
  { value: '09', label: 'September' },
  { value: '10', label: 'October' },
  { value: '11', label: 'November' },
  { value: '12', label: 'December' },
];

export default function HistoricalChartClient({
  initialMonth,
  initialYear,
  currentYear,
  gameSlug = null,
}) {
  const router = useRouter();
  const [selectedMonth, setSelectedMonth] = useState(initialMonth);
  const [selectedYear, setSelectedYear] = useState(initialYear);

  const maxYear = Number(currentYear) || new Date().getFullYear();
  const years = Array.from({ length: Math.max(1, maxYear - 2019) }, (_, i) =>
    String(maxYear - i)
  );

  const handleSubmit = (e) => {
    e.preventDefault();
    if (gameSlug) {
      router.push(`/charts/${gameSlug}/${selectedYear}/${selectedMonth}`);
    } else {
      router.push(`/charts/archive/${selectedYear}/${selectedMonth}`);
    }
  };

  return (
    <div className="glass-panel p-4 mb-4">
      <form onSubmit={handleSubmit} className="row g-3 align-items-end">
        <div className="col-md-4">
          <label htmlFor="chart-month-select" className="form-label text-secondary small">
            <FaCalendarAlt className="me-1" /> Select Month
          </label>
          <select
            id="chart-month-select"
            className="form-control form-select text-white"
            value={selectedMonth}
            onChange={(e) => setSelectedMonth(e.target.value)}
            style={{ backgroundColor: 'rgba(15, 23, 42, 0.7)' }}
          >
            {MONTHS.map((m) => (
              <option key={m.value} value={m.value} className="text-dark">
                {m.label}
              </option>
            ))}
          </select>
        </div>

        <div className="col-md-4">
          <label htmlFor="chart-year-select" className="form-label text-secondary small">
            <FaCalendarAlt className="me-1" /> Select Year
          </label>
          <select
            id="chart-year-select"
            className="form-control form-select text-white"
            value={selectedYear}
            onChange={(e) => setSelectedYear(e.target.value)}
            style={{ backgroundColor: 'rgba(15, 23, 42, 0.7)' }}
          >
            {years.map((y) => (
              <option key={y} value={y} className="text-dark">
                {y}
              </option>
            ))}
          </select>
        </div>

        <div className="col-md-4">
          <button type="submit" className="btn-primary-custom w-100">
            <FaSearch /> View Chart
          </button>
        </div>
      </form>

      <div className="mt-3 d-flex flex-wrap gap-2 align-items-center">
        <span className="text-muted small">Quick Jump:</span>
        {years.slice(0, 4).map((yr) => (
          <Link
            key={yr}
            href={gameSlug ? `/charts/${gameSlug}/${yr}/${selectedMonth}` : `/charts/archive/${yr}/${selectedMonth}`}
            className={`badge text-decoration-none py-2 px-3 ${
              yr === initialYear ? 'bg-primary text-white' : 'bg-dark text-secondary border border-secondary border-opacity-25'
            }`}
          >
            {yr}
          </Link>
        ))}
      </div>
    </div>
  );
}
