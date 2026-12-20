'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  LayoutDashboard, MapPin, UtensilsCrossed, UploadCloud, Award, MessageSquareWarning,
  Users, CreditCard, Sparkles, Palette, Globe, UserX, History, UserCheck, LogOut, ExternalLink, RefreshCw
} from 'lucide-react';
import { adminFetch, getAdminToken, setAdminToken, onOfflineModeChange, retryLiveBackend } from './adminApi';
import { AdminBrandMark, AdminThemeSwitcher, ThemePreference, resolveEffectiveTheme } from './AdminUi';
import { AdminLoginView } from './AdminAuthViews';
import { AdminOverviewPage } from './AdminOverviewPage';
import { AdminCitiesPage, AdminRestaurantsPage } from './AdminCatalogPages';
import { AdminImportsPage } from './AdminImportPages';
import { AdminRankingsPage, AdminModerationPage } from './AdminRankingsModerationPages';
import {
  AdminWebsiteRepoPage, AdminUsersPage, AdminSubscriptionsPage, AdminAiLimitsPage,
  AdminBrandingPoliciesPage, AdminDeletionsPage, AdminAuditLogsPage, AdminMyAccountPage
} from './AdminOperationsPages';

export function AdminWorkspace() {
  const [admin, setAdmin] = useState<any>(null);
  const [checking, setChecking] = useState(true);
  const [activeTab, setActiveTab] = useState<string>('overview');
  const [themePref, setThemePref] = useState<ThemePreference>('auto');
  const [effectiveTheme, setEffectiveTheme] = useState<'light' | 'dark'>('dark');
  const [offlineMode, setOfflineMode] = useState(false);

  useEffect(() => onOfflineModeChange(setOfflineMode), []);

  useEffect(() => {
    const saved = localStorage.getItem('savo_admin_theme');
    if (saved === 'light' || saved === 'dark' || saved === 'auto') {
      setThemePref(saved);
    }
  }, []);

  useEffect(() => {
    const sync = () => {
      const resolved = resolveEffectiveTheme(themePref);
      setEffectiveTheme(resolved);
      document.documentElement.setAttribute('data-adm-theme', resolved);
    };
    sync();
    localStorage.setItem('savo_admin_theme', themePref);
    if (themePref === 'auto') {
      const t = setInterval(sync, 60000);
      return () => clearInterval(t);
    }
  }, [themePref]);

  useEffect(() => {
    const token = getAdminToken();
    if (!token) {
      setChecking(false);
      return;
    }
    adminFetch('/admin/me')
      .then((d) => setAdmin(d.me))
      .catch(() => setAdminToken(null))
      .finally(() => setChecking(false));
  }, []);

  function logout() {
    setAdminToken(null);
    setAdmin(null);
  }

  if (checking) return <div className="adm-login-stage">Verifying Super Admin session...</div>;
  if (!admin) return <AdminLoginView onSuccess={setAdmin} />;

  const navBtn = (id: string, icon: React.ReactNode, label: string) => (
    <button
      key={id}
      type="button"
      className={`adm-nav-item ${activeTab === id ? 'active' : ''}`}
      onClick={() => setActiveTab(id)}
    >
      {icon} {label}
    </button>
  );

  return (
    <div className="adm-shell">
      <aside className="adm-sidebar">
        <div className="adm-brand-lockup">
          <AdminBrandMark subtitle="Unified Next.js + Node.js" />
        </div>

        <div className="adm-nav-group">Overview & Catalog</div>
        {navBtn('overview', <LayoutDashboard size={16} />, 'Business Overview')}
        {navBtn('cities', <MapPin size={16} />, 'Cities & Teasers')}
        {navBtn('venues', <UtensilsCrossed size={16} />, 'Restaurants & Editor')}
        {navBtn('imports', <UploadCloud size={16} />, 'Imports (.xlsx / .csv)')}

        <div className="adm-nav-group">Rankings & Trust</div>
        {navBtn('rankings', <Award size={16} />, 'Ranking Settings')}
        {navBtn('moderation', <MessageSquareWarning size={16} />, 'Reviews & Reports')}
        {navBtn('users', <Users size={16} />, 'Users & Suspension')}

        <div className="adm-nav-group">Website, Revenue & AI</div>
        {navBtn('website', <Globe size={16} />, 'Website & Repo')}
        {navBtn('subscriptions', <CreditCard size={16} />, 'Subscriptions')}
        {navBtn('ai', <Sparkles size={16} />, 'AI Usage & Limits')}
        {navBtn('branding', <Palette size={16} />, 'Branding & Policies')}
        {navBtn('deletions', <UserX size={16} />, 'Account Deletions')}
        {navBtn('audit', <History size={16} />, 'Activity & Job Logs')}
        {navBtn('account', <UserCheck size={16} />, 'My Admin Account')}
      </aside>

      <div className="adm-main">
        <header className="adm-topbar">
          <div style={{ fontSize: 13, color: 'var(--adm-muted)' }}>
            Signed in as <strong style={{ color: 'var(--adm-ink)' }}>{admin.displayName}</strong> ({admin.email})
          </div>
          <div style={{ display: 'flex', gap: 10, alignItems: 'center', flexWrap: 'wrap' }}>
            {offlineMode && (
              <button
                type="button"
                className="adm-pill adm-pill-warning"
                style={{ cursor: 'pointer' }}
                onClick={async () => {
                  const ok = await retryLiveBackend();
                  if (ok) window.location.reload();
                }}
              >
                <RefreshCw size={12} /> Demo Data (Backend Offline) · Retry Live
              </button>
            )}
            <Link href="/" target="_blank" className="adm-btn adm-btn-sm">
              Public Site <ExternalLink size={13} />
            </Link>
            <AdminThemeSwitcher preference={themePref} effectiveTheme={effectiveTheme} onChange={setThemePref} />
            <button className="adm-btn adm-btn-sm" onClick={logout}><LogOut size={14} /> Logout</button>
          </div>
        </header>

        <main className="adm-content">
          {activeTab === 'overview' && <AdminOverviewPage onNavigate={setActiveTab} />}
          {activeTab === 'cities' && <AdminCitiesPage />}
          {activeTab === 'venues' && <AdminRestaurantsPage />}
          {activeTab === 'imports' && <AdminImportsPage />}
          {activeTab === 'rankings' && <AdminRankingsPage />}
          {activeTab === 'moderation' && <AdminModerationPage />}
          {activeTab === 'users' && <AdminUsersPage />}
          {activeTab === 'website' && <AdminWebsiteRepoPage />}
          {activeTab === 'subscriptions' && <AdminSubscriptionsPage />}
          {activeTab === 'ai' && <AdminAiLimitsPage />}
          {activeTab === 'branding' && <AdminBrandingPoliciesPage />}
          {activeTab === 'deletions' && <AdminDeletionsPage />}
          {activeTab === 'audit' && <AdminAuditLogsPage />}
          {activeTab === 'account' && <AdminMyAccountPage onLogout={logout} />}
        </main>
      </div>
    </div>
  );
}
