'use client';

import React, { useEffect } from 'react';
import Link from 'next/link';
import { useRouter, usePathname } from 'next/navigation';
import { AuthProvider, useAuth } from '../contexts/AuthContext';

function AdminGuard({ children }) {
  const { isAuthenticated, ready, logout } = useAuth();
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    if (ready && !isAuthenticated) {
      router.replace('/login');
    }
  }, [ready, isAuthenticated, router]);

  if (!ready || !isAuthenticated) {
    return (
      <div className="container d-flex justify-content-center align-items-center vh-100">
        <div className="text-secondary">Checking authentication...</div>
      </div>
    );
  }

  const navItems = [
    { href: '/admin', label: 'Dashboard Home' },
    { href: '/admin/users', label: 'Users' },
    { href: '/admin/category', label: 'Categories' },
    { href: '/admin/seo', label: 'SEO & Site Settings' },
    { href: '/admin/reports', label: 'Reports' },
    { href: '/admin/profile', label: 'Profile' },
  ];

  const handleLogout = () => {
    logout();
    router.push('/login');
  };

  return (
    <div className="admin-panel">
      <header className="header d-flex justify-content-between align-items-center">
        <h1>Satta Live Admin Panel</h1>
        <div className="d-flex gap-2">
          <Link href="/" className="btn btn-outline-light btn-sm">
            View Site
          </Link>
          <button type="button" className="btn btn-danger btn-sm" onClick={handleLogout}>
            Logout
          </button>
        </div>
      </header>
      <div className="admin-shell">
        <nav className="sidebar" aria-label="Admin Navigation">
          <ul>
            {navItems.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={pathname === item.href ? 'text-primary fw-bold' : ''}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <main className="content">{children}</main>
      </div>
    </div>
  );
}

export default function AdminShell({ children }) {
  return (
    <AuthProvider>
      <AdminGuard>{children}</AdminGuard>
    </AuthProvider>
  );
}

