'use client';

import React from 'react';
import { Sun, Moon, Clock } from 'lucide-react';

export type ThemePreference = 'auto' | 'light' | 'dark';

export function resolveEffectiveTheme(pref: ThemePreference): 'light' | 'dark' {
  if (pref === 'light' || pref === 'dark') return pref;
  const hour = new Date().getHours();
  return hour >= 6 && hour < 19 ? 'light' : 'dark';
}

export function AdminBrandMark({ subtitle = 'Unified Next.js + Node.js', darkSurface = true }: { subtitle?: string; darkSurface?: boolean }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
      <svg width="38" height="38" viewBox="0 0 64 64" fill="none" aria-hidden="true" style={{ flexShrink: 0 }}>
        <rect
          x="2"
          y="2"
          width="60"
          height="60"
          rx="16"
          fill={darkSurface ? '#182F3D' : '#142A36'}
          stroke={darkSurface ? '#D4AF63' : '#A67C2E'}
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
      <div>
        <div className="editorial" style={{ fontWeight: 700, fontSize: 16 }}>Palate by Karan</div>
        <div style={{ fontSize: 11, opacity: 0.72 }}>{subtitle}</div>
      </div>
    </div>
  );
}

export function AdminThemeSwitcher({
  preference,
  effectiveTheme,
  onChange
}: {
  preference: ThemePreference;
  effectiveTheme: 'light' | 'dark';
  onChange: (next: ThemePreference) => void;
}) {
  return (
    <div className="adm-theme-segmented" role="group" aria-label="Theme Mode">
      <button
        type="button"
        className={`adm-theme-btn ${preference === 'auto' ? 'active' : ''}`}
        onClick={() => onChange('auto')}
      >
        <Clock size={13} /> Auto ({effectiveTheme === 'dark' ? 'Night' : 'Day'})
      </button>
      <button
        type="button"
        className={`adm-theme-btn ${preference === 'light' ? 'active' : ''}`}
        onClick={() => onChange('light')}
      >
        <Sun size={13} /> Light
      </button>
      <button
        type="button"
        className={`adm-theme-btn ${preference === 'dark' ? 'active' : ''}`}
        onClick={() => onChange('dark')}
      >
        <Moon size={13} /> Dark
      </button>
    </div>
  );
}

export function AdminPageHeader({ badge, title, action }: { badge: string; title: string; action?: React.ReactNode }) {
  return (
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 22, gap: 14, flexWrap: 'wrap' }}>
      <div>
        <span className="adm-pill adm-pill-gold" style={{ marginBottom: 8 }}>{badge}</span>
        <h2 className="editorial" style={{ margin: 0, fontSize: 28 }}>{title}</h2>
      </div>
      {action}
    </div>
  );
}

export function AdminStatCard({
  icon,
  label,
  value,
  hint,
  hintColor,
  progressPct
}: {
  icon: React.ReactNode;
  label: string;
  value: string | number;
  hint?: string;
  hintColor?: string;
  progressPct?: number;
}) {
  return (
    <div className="adm-card">
      <div className="adm-card-title">{icon} {label}</div>
      <p className="adm-kpi-value">{value}</p>
      {hint && <span style={{ fontSize: 12, color: hintColor || 'var(--adm-muted)' }}>{hint}</span>}
      {progressPct !== undefined && (
        <div style={{ height: 6, borderRadius: 99, background: 'var(--adm-elevated)', marginTop: 8, overflow: 'hidden' }}>
          <div
            style={{
              width: `${Math.min(100, Math.max(0, progressPct))}%`,
              height: '100%',
              background: 'linear-gradient(90deg, var(--adm-accent), var(--adm-gold))'
            }}
          />
        </div>
      )}
    </div>
  );
}
