'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { FaBars, FaTimes, FaDownload } from 'react-icons/fa';
import logo from '../assests/logo.jpg';

const navLinks = [
  { name: 'Home', href: '/' },
  { name: 'Live Results', href: '/results' },
  { name: 'Charts', href: '/charts' },
  { name: 'About', href: '/#about' },
  { name: 'FAQ', href: '/#faq' },
  { name: 'Contact', href: '/#contact' },
];

export default function SiteHeader({ siteName = 'Satta Live' }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`fixed-top transition-all ${isScrolled ? 'glass-panel shadow-sm py-2 rounded-0 border-top-0 border-start-0 border-end-0' : 'py-3'}`}
      style={{ zIndex: 1000, transition: 'all 0.3s ease', backgroundColor: isScrolled ? undefined : 'rgba(15, 23, 42, 0.85)', backdropFilter: 'blur(10px)' }}
    >
      <div className="container d-flex justify-content-between align-items-center">
        <Link href="/" className="d-flex align-items-center text-decoration-none">
          <img
            src={logo.src}
            alt={`${siteName} Logo`}
            width={40}
            height={40}
            style={{ height: '40px', width: '40px', objectFit: 'cover', borderRadius: '8px', marginRight: '10px' }}
          />
          <span className="fs-4 fw-bold text-white">{siteName}</span>
        </Link>

        <nav className="d-none d-lg-flex align-items-center gap-4" aria-label="Main Navigation">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="text-white text-decoration-none fw-medium hover-primary"
              style={{ opacity: 0.9 }}
            >
              {link.name}
            </Link>
          ))}
          <Link href="/#download" className="btn-primary-custom ms-2">
            <FaDownload /> Get App
          </Link>
        </nav>

        <button
          type="button"
          aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={isMobileMenuOpen}
          className="d-lg-none btn text-white p-1"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          style={{ background: 'transparent', border: 'none', fontSize: '1.5rem' }}
        >
          {isMobileMenuOpen ? <FaTimes /> : <FaBars />}
        </button>
      </div>

      {isMobileMenuOpen && (
        <div className="d-lg-none glass-panel position-absolute w-100 mt-2 p-3 shadow-lg" style={{ left: 0 }}>
          <nav className="d-flex flex-column gap-3 text-center" aria-label="Mobile Navigation">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="text-white text-decoration-none fs-5"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {link.name}
              </Link>
            ))}
            <Link
              href="/#download"
              className="btn-primary-custom mt-2 d-inline-flex mx-auto"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              <FaDownload /> Get App
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}

