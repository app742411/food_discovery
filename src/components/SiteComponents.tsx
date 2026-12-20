'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export type WebThemePref = 'auto' | 'light' | 'dark';

function resolveWebTheme(pref: WebThemePref): 'light' | 'dark' {
  if (pref === 'light' || pref === 'dark') return pref;
  const hour = new Date().getHours();
  return hour >= 6 && hour < 19 ? 'light' : 'dark';
}

export function BrandLogo({ inverted = false }: { inverted?: boolean }) {
  return (
    <Link
      href="/"
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: 10,
        textDecoration: 'none',
        color: inverted ? '#F4F6F8' : 'var(--ink)'
      }}
    >
      <svg width="38" height="38" viewBox="0 0 64 64" fill="none" aria-hidden="true">
        <rect
          x="2"
          y="2"
          width="60"
          height="60"
          rx="16"
          fill={inverted ? '#182F3D' : 'var(--navy)'}
          stroke={inverted ? '#D4AF63' : 'var(--gold)'}
          strokeWidth="2"
        />
        <path
          d="M22 46V18M19 18V26C19 28.2 20.3 29.8 22 30.2M25 18V26C25 28.2 23.7 29.8 22 30.2"
          stroke="#F47B38"
          strokeWidth="3.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M22 18.5H33.5C39.6 18.5 44 22.3 44 27.8C44 33.3 39.6 37 33.5 37H24.5"
          stroke="#FAF6F0"
          strokeWidth="4.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path d="M47 13L48.4 16.6L52 18L48.4 19.4L47 23L45.6 19.4L42 18L45.6 16.6L47 13Z" fill="#D4AF63" />
      </svg>
      <span style={{ display: 'flex', flexDirection: 'column', lineHeight: 1.15 }}>
        <span className="editorial" style={{ fontWeight: 700, fontSize: 17 }}>
          Palate by Karan
        </span>
        <span style={{ fontSize: 10.5, opacity: 0.72, fontWeight: 600 }}>
          Culinary Intelligence
        </span>
      </span>
    </Link>
  );
}

export function WebThemeToggle() {
  const [pref, setPref] = useState<WebThemePref>('auto');
  const [effective, setEffective] = useState<'light' | 'dark'>('light');

  useEffect(() => {
    const saved = localStorage.getItem('savo_web_theme');
    if (saved === 'light' || saved === 'dark' || saved === 'auto') {
      setPref(saved);
    }
  }, []);

  useEffect(() => {
    const apply = () => {
      const next = resolveWebTheme(pref);
      setEffective(next);
      document.documentElement.setAttribute('data-theme', next);
    };
    apply();
    localStorage.setItem('savo_web_theme', pref);
    if (pref === 'auto') {
      const t = setInterval(apply, 60000);
      return () => clearInterval(t);
    }
  }, [pref]);

  return (
    <div className="theme-toggle" role="group" aria-label="Theme Mode">
      <button type="button" className={pref === 'auto' ? 'active' : ''} onClick={() => setPref('auto')}>
        Auto ({effective === 'dark' ? 'Night' : 'Day'})
      </button>
      <button type="button" className={pref === 'light' ? 'active' : ''} onClick={() => setPref('light')}>
        Light
      </button>
      <button type="button" className={pref === 'dark' ? 'active' : ''} onClick={() => setPref('dark')}>
        Dark
      </button>
    </div>
  );
}

export function SiteNavbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="nav">
      <div className="nav-inner">
        <BrandLogo />
        <nav className="nav-desktop-links" aria-label="Primary Navigation">
          <Link href="/">Home</Link>
          <Link href="/#about">Platform</Link>
          <Link href="/#cities">Cities</Link>
          <Link href="/#membership">Membership</Link>
          <Link href="/#download">Download</Link>
          <Link href="/support">Support</Link>
        </nav>
        <div className="nav-actions">
          <div className="nav-desktop-theme">
            <WebThemeToggle />
          </div>
          <Link href="/#download" className="btn btn-primary btn-sm nav-desktop-cta">
            Get App
          </Link>
          <button
            type="button"
            className="mobile-menu-btn"
            aria-label="Toggle Menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? '✕' : '☰'}
          </button>
        </div>
      </div>

      <div className={`mobile-drawer ${menuOpen ? 'open' : ''}`}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
          <span style={{ fontSize: 12.5, fontWeight: 700, color: 'var(--muted)' }}>Appearance</span>
          <WebThemeToggle />
        </div>
        <div className="mobile-drawer-links" onClick={() => setMenuOpen(false)}>
          <Link href="/">Home</Link>
          <Link href="/#about">Platform & Pillars</Link>
          <Link href="/#cities">Mumbai, Delhi & Gurgaon</Link>
          <Link href="/#membership">Guest vs Premium</Link>
          <Link href="/#download">Download iOS & Android</Link>
          <Link href="/support">Contact & Support</Link>
          <Link href="/delete-account">Delete Account (Web)</Link>
        </div>
        <Link href="/#download" className="btn btn-primary" style={{ width: '100%' }} onClick={() => setMenuOpen(false)}>
          Download Palate by Karan
        </Link>
      </div>
    </header>
  );
}

export function LiveCityHighlights() {
  const [highlights, setHighlights] = useState<any>(null);

  useEffect(() => {
    const api = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api';
    fetch(`${api}/web/highlights`)
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => { if (d) setHighlights(d); })
      .catch(() => {});
  }, []);

  const cities = highlights?.cities || [
    {
      id: 'mumbai',
      name: 'Mumbai',
      status: 'published',
      venueCount: 78,
      teaserCopy: 'Verified dining rooms across Bandra West, Colaba, Lower Parel, Kala Ghoda & Matunga.',
      featuredSample: [
        { id: 'mumbai_v_001', name: 'Bombay Canteen', locality: 'Lower Parel', karanScore: 9.6 },
        { id: 'mumbai_v_002', name: 'Masque', locality: 'Colaba', karanScore: 9.5 }
      ]
    },
    {
      id: 'delhi',
      name: 'Delhi',
      status: 'published',
      venueCount: 78,
      teaserCopy: 'Verified tables spanning Khan Market, Mehrauli, Lodhi Colony, Defence Colony & Old Delhi.',
      featuredSample: [
        { id: 'delhi_v_001', name: 'Indian Accent', locality: 'Khan Market', karanScore: 9.6 },
        { id: 'delhi_v_002', name: 'Bukhara', locality: 'Connaught Place', karanScore: 9.5 }
      ]
    },
    {
      id: 'gurgaon',
      name: 'Gurgaon',
      status: 'upcoming',
      venueCount: 0,
      teaserCopy: 'Currently in active tasting across CyberHub and Golf Course Road. Listings remain hidden until verified.',
      featuredSample: []
    }
  ];

  return (
    <div className="grid-3">
      {cities.map((c: any) => (
        <div key={c.id} className="card" style={c.status === 'upcoming' ? { borderColor: 'rgba(212, 175, 99, 0.5)' } : undefined}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
            <span className={`badge ${c.status === 'upcoming' ? 'badge-gold' : 'badge-green'}`}>
              {c.status === 'upcoming' ? 'Upcoming Teaser' : `Live · ${c.venueCount}+ Venues`}
            </span>
            <span style={{ fontSize: 12, color: 'var(--muted)', fontWeight: 600 }}>
              {c.status === 'upcoming' ? 'V1.1 Pipeline' : 'Verified'}
            </span>
          </div>
          <h3 className="editorial" style={{ margin: '6px 0 8px', fontSize: 23 }}>{c.name}</h3>
          <p style={{ color: 'var(--muted)', margin: '0 0 16px', fontSize: 14.5 }}>{c.teaserCopy}</p>
          {c.featuredSample && c.featuredSample.length > 0 ? (
            <div style={{ borderTop: '1px solid var(--border)', paddingTop: 12, fontSize: 13 }}>
              <div style={{ color: 'var(--gold)', fontWeight: 700, marginBottom: 4 }}>Top Rated Highlights</div>
              {c.featuredSample.map((s: any) => (
                <div key={s.id} style={{ display: 'flex', justifyContent: 'space-between', padding: '2px 0' }}>
                  <span>{s.name} ({s.locality})</span>
                  <strong style={{ color: 'var(--accent)' }}>{s.karanScore}</strong>
                </div>
              ))}
            </div>
          ) : (
            <div style={{ borderTop: '1px solid var(--border)', paddingTop: 12, fontSize: 13, color: 'var(--gold)' }}>
              Zero fictional listings — opens once every venue passes editorial review.
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

export function LivePolicyBody({ type, fallbackTitle, fallbackText }: { type: string; fallbackTitle: string; fallbackText: string }) {
  const [policy, setPolicy] = useState<any>(null);

  useEffect(() => {
    const api = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api';
    fetch(`${api}/policies`)
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => {
        const found = d?.policies?.find((p: any) => p.type === type);
        if (found) setPolicy(found);
      })
      .catch(() => {});
  }, [type]);

  return (
    <div style={{ marginTop: 16 }}>
      <span className="badge badge-gold">
        {policy ? `Version ${policy.version} · Effective ${policy.effectiveDate}` : 'v1.0 · Effective 2026-12-01'}
      </span>
      <h1 className="editorial">{fallbackTitle}</h1>
      <p style={{ color: 'var(--muted)' }}>{policy?.contentMarkdown || fallbackText}</p>
    </div>
  );
}

export function ChromeShell({
  navbar,
  footer,
  children
}: {
  navbar: React.ReactNode;
  footer: React.ReactNode;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  if (pathname?.startsWith('/admin')) {
    return <>{children}</>;
  }
  return (
    <>
      {navbar}
      <main>{children}</main>
      {footer}
    </>
  );
}
