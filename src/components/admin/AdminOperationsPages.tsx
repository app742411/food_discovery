'use client';

import React, { useCallback, useEffect, useState } from 'react';
import {
  ShieldOff, RefreshCw, Gift, Sparkles, Palette, UserX, History, UserCheck, Globe, GitBranch, ExternalLink,
  Users, Crown, UserPlus, ArrowLeft, Eye, CheckCircle2, KeyRound, Bookmark, MessageSquare, CreditCard, Trash2, Check, X,
  IndianRupee, Receipt
} from 'lucide-react';
import { adminFetch } from './adminApi';
import { AdminPageHeader, AdminStatCard } from './AdminUi';

// Dedicated Section inside Admin Panel: Website & Unified Repository Control
export function AdminWebsiteRepoPage() {
  const [data, setData] = useState<any>(null);
  const [website, setWebsite] = useState<any>(null);
  const [savedMsg, setSavedMsg] = useState('');

  useEffect(() => {
    adminFetch('/admin/website').then((d) => {
      setData(d);
      setWebsite(d.website);
    });
  }, []);

  async function saveWebsite(e: React.FormEvent) {
    e.preventDefault();
    setSavedMsg('');
    await adminFetch('/admin/website', { method: 'PUT', body: JSON.stringify(website) });
    setSavedMsg('Public website copy, store links, and unified repository configuration saved.');
  }

  if (!website) return <div className="adm-card">Loading Website & Repository controls...</div>;

  return (
    <div>
      <span className="adm-pill adm-pill-gold" style={{ marginBottom: 8 }}>WEB-01..07 & REPO · Unified Next.js Codebase</span>
      <h2 className="editorial" style={{ margin: '0 0 18px', fontSize: 26 }}>Public Website & Repository Control</h2>

      {savedMsg && <div className="adm-card adm-pill-success" style={{ marginBottom: 16 }}>{savedMsg}</div>}

      <form onSubmit={saveWebsite} className="adm-card" style={{ marginBottom: 20 }}>
        <h3 style={{ marginTop: 0, fontSize: 15 }}><Globe size={15} /> Landing Page & App Store Links</h3>
        <div className="adm-form-grid" style={{ marginBottom: 14 }}>
          <div>
            <label className="adm-field-label">Hero Eyebrow</label>
            <input className="adm-input" value={website.heroEyebrow || ''} onChange={(e) => setWebsite({ ...website, heroEyebrow: e.target.value })} />
          </div>
          <div>
            <label className="adm-field-label">Public Domain</label>
            <input className="adm-input" value={website.publicDomain || ''} onChange={(e) => setWebsite({ ...website, publicDomain: e.target.value })} />
          </div>
          <div>
            <label className="adm-field-label">Apple App Store URL</label>
            <input className="adm-input" value={website.appStoreUrl || ''} onChange={(e) => setWebsite({ ...website, appStoreUrl: e.target.value })} />
          </div>
          <div>
            <label className="adm-field-label">Google Play Store URL</label>
            <input className="adm-input" value={website.playStoreUrl || ''} onChange={(e) => setWebsite({ ...website, playStoreUrl: e.target.value })} />
          </div>
        </div>
        <div style={{ marginBottom: 14 }}>
          <label className="adm-field-label">Hero Headline</label>
          <input className="adm-input" value={website.heroHeadline || ''} onChange={(e) => setWebsite({ ...website, heroHeadline: e.target.value })} />
        </div>
        <div style={{ marginBottom: 18 }}>
          <label className="adm-field-label">Hero Subheadline / Brand Story</label>
          <textarea className="adm-textarea" rows={3} value={website.heroSubheadline || ''} onChange={(e) => setWebsite({ ...website, heroSubheadline: e.target.value })} />
        </div>

        <h3 style={{ marginTop: 0, fontSize: 15 }}><GitBranch size={15} /> Unified Monorepo & Git Repository Setup</h3>
        <div className="adm-form-grid" style={{ marginBottom: 14 }}>
          <div>
            <label className="adm-field-label">Repository Host</label>
            <input className="adm-input" value={website.repoProvider || ''} onChange={(e) => setWebsite({ ...website, repoProvider: e.target.value })} />
          </div>
          <div>
            <label className="adm-field-label">Remote Repository URL</label>
            <input className="adm-input" value={website.repoUrl || ''} onChange={(e) => setWebsite({ ...website, repoUrl: e.target.value })} />
          </div>
          <div>
            <label className="adm-field-label">Default Branch</label>
            <input className="adm-input" value={website.defaultBranch || 'main'} onChange={(e) => setWebsite({ ...website, defaultBranch: e.target.value })} />
          </div>
        </div>

        <button className="adm-btn adm-btn-primary" type="submit">Save Website & Repository Settings</button>
      </form>

      <div className="adm-card adm-table-wrap">
        <h3 style={{ marginTop: 0, fontSize: 15 }}>Live Public Website Routes (Same Next.js Codebase · No Login Required)</h3>
        <table className="adm-table">
          <thead>
            <tr><th>Spec ID</th><th>Page</th><th>Route Path</th><th>Preview</th></tr>
          </thead>
          <tbody>
            {data.publicPages.map((p: any) => (
              <tr key={p.code}>
                <td><span className="adm-pill adm-pill-gold">{p.code}</span></td>
                <td><strong>{p.name}</strong></td>
                <td><code>{p.path}</code></td>
                <td>
                  <a className="adm-btn adm-btn-sm" href={p.path} target="_blank" rel="noreferrer">
                    Open <ExternalLink size={12} />
                  </a>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// ADM-12: Users Directory + User Detail Page with User Actions
export function AdminUsersPage() {
  const [users, setUsers] = useState<any[]>([]);
  const [summary, setSummary] = useState<any>(null);
  const [q, setQ] = useState('');
  const [tierFilter, setTierFilter] = useState<'all' | 'premium' | 'free'>('all');
  const [statusFilter, setStatusFilter] = useState<'all' | 'active' | 'suspended' | 'new7d'>('all');
  const [selectedUserId, setSelectedUserId] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams({
        q,
        tier: tierFilter,
        status: statusFilter
      });
      const d = await adminFetch(`/admin/users?${params.toString()}`);
      setUsers(d.users || []);
      setSummary(d.summary || null);
    } finally {
      setLoading(false);
    }
  }, [q, tierFilter, statusFilter]);

  useEffect(() => {
    load();
  }, [load]);

  async function toggleStatus(u: any) {
    const next = u.status === 'suspended' ? 'active' : 'suspended';
    const reason = next === 'suspended'
      ? window.prompt('Enter suspension reason:', 'Policy violation') || 'Policy review'
      : 'Reinstated by admin';
    await adminFetch(`/admin/users/${u.id}/status`, { method: 'POST', body: JSON.stringify({ status: next, reason }) });
    load();
  }

  if (selectedUserId) {
    return (
      <AdminUserDetailView
        accountId={selectedUserId}
        onBack={() => {
          setSelectedUserId(null);
          load();
        }}
      />
    );
  }

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 18, gap: 14, flexWrap: 'wrap' }}>
        <div>
          <span className="adm-pill adm-pill-gold" style={{ marginBottom: 8 }}>ADM-12 Customer Accounts</span>
          <h2 className="editorial" style={{ margin: 0, fontSize: 28 }}>Members & User Operations</h2>
        </div>
        <button type="button" className="adm-btn" onClick={load}>
          <RefreshCw size={15} /> Refresh Members
        </button>
      </div>

      {summary && (
        <div className="adm-grid-kpis" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))' }}>
          <AdminStatCard icon={<Users size={14} />} label="Total Members" value={summary.total} hint={`${summary.active} active · ${summary.suspended} suspended`} />
          <AdminStatCard icon={<Crown size={14} color="var(--adm-gold)" />} label="Paid Premium" value={summary.premium} hint={`${summary.free} free members`} hintColor="var(--adm-gold)" />
          <AdminStatCard icon={<UserPlus size={14} color="var(--adm-accent)" />} label="New Signups (7d)" value={summary.new7d} hint="Recently joined accounts" hintColor="var(--adm-success)" />
          <AdminStatCard icon={<CheckCircle2 size={14} color="var(--adm-success)" />} label="Active Standing" value={summary.active} hint="Cleared for discovery & AI" />
        </div>
      )}

      <div className="adm-card" style={{ marginBottom: 16 }}>
        <div style={{ display: 'flex', gap: 10, marginBottom: 12, flexWrap: 'wrap' }}>
          <input
            className="adm-input"
            style={{ flex: 1, minWidth: 220 }}
            placeholder="Search member name, email, or phone..."
            value={q}
            onChange={(e) => setQ(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') load();
            }}
          />
          <button type="button" className="adm-btn adm-btn-primary" onClick={load}>Search</button>
        </div>

        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center' }}>
          <span style={{ fontSize: 12, fontWeight: 700, color: 'var(--adm-muted)', marginRight: 4 }}>Tier:</span>
          {(['all', 'premium', 'free'] as const).map((t) => (
            <button
              key={t}
              type="button"
              className={`adm-btn adm-btn-sm ${tierFilter === t ? 'adm-btn-primary' : ''}`}
              onClick={() => setTierFilter(t)}
            >
              {t === 'all' ? 'All Tiers' : t === 'premium' ? 'Premium' : 'Free'}
            </button>
          ))}
          <span style={{ fontSize: 12, fontWeight: 700, color: 'var(--adm-muted)', margin: '0 4px 0 12px' }}>Status:</span>
          {([
            ['all', 'All'],
            ['active', 'Active'],
            ['suspended', 'Suspended'],
            ['new7d', 'New (7d)']
          ] as const).map(([val, label]) => (
            <button
              key={val}
              type="button"
              className={`adm-btn adm-btn-sm ${statusFilter === val ? 'adm-btn-primary' : ''}`}
              onClick={() => setStatusFilter(val)}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      <div className="adm-card adm-table-wrap">
        {loading ? (
          <div style={{ padding: 16 }}>Loading member directory...</div>
        ) : (
          <table className="adm-table">
            <thead>
              <tr>
                <th>Member</th>
                <th>Contact</th>
                <th>Tier</th>
                <th>Activity</th>
                <th>Earnings</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.map((u) => (
                <tr key={u.id}>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                      <span className="adm-avatar">
                        {u.avatarUrl ? (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img src={u.avatarUrl} alt={u.displayName} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                        ) : (
                          String(u.displayName || 'M').slice(0, 1).toUpperCase()
                        )}
                      </span>
                      <div>
                        <div style={{ fontWeight: 700, display: 'flex', alignItems: 'center', gap: 6 }}>
                          {u.displayName}
                          {u.isNew7d && <span className="adm-pill adm-pill-warning" style={{ padding: '1px 6px', fontSize: 10 }}>NEW</span>}
                        </div>
                        <div style={{ fontSize: 11.5, color: 'var(--adm-muted)' }}>
                          Joined {String(u.createdAt || '').slice(0, 10)}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td>
                    <div>{u.email || u.phone || '—'}</div>
                    <div style={{ fontSize: 11, color: 'var(--adm-muted)' }}>
                      {u.emailVerified ? 'Email verified' : 'Unverified email'} · {u.phoneVerified ? 'OTP verified' : 'No phone OTP'}
                    </div>
                  </td>
                  <td>
                    <span className={`adm-pill ${u.effectiveTier === 'premium' ? 'adm-pill-gold' : ''}`}>
                      {u.effectiveTier === 'premium' ? 'PREMIUM' : 'FREE'}
                    </span>
                  </td>
                  <td style={{ fontSize: 12.5 }}>
                    <div><strong>{u.reviewCount}</strong> reviews</div>
                    <div style={{ color: 'var(--adm-muted)' }}>{u.bookmarkCount} saved</div>
                  </td>
                  <td style={{ fontWeight: 700, color: u.totalSpentInr > 0 ? 'var(--adm-success)' : 'var(--adm-muted)' }}>
                    {u.totalSpentInr > 0 ? `₹${u.totalSpentInr.toLocaleString('en-IN')}` : '₹0'}
                  </td>
                  <td>
                    <span className={`adm-pill ${u.status === 'active' ? 'adm-pill-success' : 'adm-pill-danger'}`}>{u.status}</span>
                    {u.suspensionReason && <div style={{ fontSize: 11, color: 'var(--adm-danger)', marginTop: 3 }}>{u.suspensionReason}</div>}
                  </td>
                  <td>
                    <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                      <button type="button" className="adm-btn adm-btn-sm adm-btn-primary" onClick={() => setSelectedUserId(u.id)}>
                        <Eye size={12} /> Details
                      </button>
                      <button type="button" className="adm-btn adm-btn-sm" onClick={() => toggleStatus(u)}>
                        <ShieldOff size={12} /> {u.status === 'suspended' ? 'Reinstate' : 'Suspend'}
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {users.length === 0 && (
                <tr>
                  <td colSpan={7} style={{ textAlign: 'center', color: 'var(--adm-muted)', padding: 24 }}>
                    No members match your search or filter criteria.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

function AdminUserDetailView({ accountId, onBack }: { accountId: string; onBack: () => void }) {
  const [detail, setDetail] = useState<any>(null);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const [editForm, setEditForm] = useState<any>({ displayName: '', email: '', phone: '', emailVerified: false, phoneVerified: false });
  const [vipDays, setVipDays] = useState(30);
  const [vipReason, setVipReason] = useState('Editorial VIP Grant');
  const [suspendReason, setSuspendReason] = useState('');
  const [busy, setBusy] = useState(false);

  const load = useCallback(async () => {
    try {
      const res = await adminFetch(`/admin/users/${accountId}`);
      setDetail(res);
      setEditForm({
        displayName: res.user.displayName || '',
        email: res.user.email || '',
        phone: res.user.phone || '',
        emailVerified: Boolean(res.user.emailVerified),
        phoneVerified: Boolean(res.user.phoneVerified)
      });
      setError('');
    } catch (e: any) {
      setError(e?.message || 'Failed to load member details.');
    }
  }, [accountId]);

  useEffect(() => {
    load();
  }, [load]);

  async function saveProfile(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setNotice('');
    try {
      await adminFetch(`/admin/users/${accountId}`, {
        method: 'PATCH',
        body: JSON.stringify(editForm)
      });
      await load();
      setNotice('Member profile and verification flags updated.');
    } catch (err: any) {
      setNotice(err?.message || 'Update failed.');
    } finally {
      setBusy(false);
    }
  }

  async function runAction(action: string, payload: Record<string, any> = {}) {
    setBusy(true);
    setNotice('');
    try {
      const res = await adminFetch(`/admin/users/${accountId}/actions`, {
        method: 'POST',
        body: JSON.stringify({ action, ...payload })
      });
      await load();
      setNotice(res.message || 'Action applied.');
    } catch (err: any) {
      setNotice(err?.message || 'Action failed.');
    } finally {
      setBusy(false);
    }
  }

  async function handleSuspendToggle() {
    if (!detail) return;
    const isSusp = detail.user.status === 'suspended';
    const nextStatus = isSusp ? 'active' : 'suspended';
    const reason = isSusp ? 'Reinstated from User Detail' : (suspendReason.trim() || 'Policy violation');
    setBusy(true);
    setNotice('');
    try {
      await adminFetch(`/admin/users/${accountId}/status`, {
        method: 'POST',
        body: JSON.stringify({ status: nextStatus, reason })
      });
      setSuspendReason('');
      await load();
      setNotice(isSusp ? 'Member reinstated to active standing.' : 'Member account suspended.');
    } finally {
      setBusy(false);
    }
  }

  if (error) {
    return (
      <div className="adm-card">
        <button type="button" className="adm-btn" onClick={onBack} style={{ marginBottom: 14 }}>
          <ArrowLeft size={15} /> Back to Members
        </button>
        <div className="adm-pill adm-pill-danger">{error}</div>
      </div>
    );
  }

  if (!detail) return <div className="adm-card">Loading member profile & activity...</div>;

  const { user, entitlements, payments, totalSpentInr, reviews, bookmarks, aiUsage, recentLogs } = detail;

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 18, gap: 12, flexWrap: 'wrap' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <button type="button" className="adm-btn" onClick={onBack}>
            <ArrowLeft size={15} /> Back to All Members
          </button>
          <span className="adm-pill adm-pill-gold">ADM-12 Member Detail</span>
        </div>
        <button type="button" className="adm-btn" onClick={load} disabled={busy}>
          <RefreshCw size={15} /> Refresh
        </button>
      </div>

      {notice && (
        <div className="adm-card adm-pill-success" style={{ marginBottom: 16, width: '100%', justifyContent: 'flex-start' }}>
          <CheckCircle2 size={16} /> {notice}
        </div>
      )}

      {/* Member Hero Profile Card */}
      <div className="adm-card" style={{ marginBottom: 20 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 18, flexWrap: 'wrap' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
            <span className="adm-avatar" style={{ width: 64, height: 64, fontSize: 24 }}>
              {user.avatarUrl ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={user.avatarUrl} alt={user.displayName} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              ) : (
                String(user.displayName || 'M').slice(0, 1).toUpperCase()
              )}
            </span>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                <h2 className="editorial" style={{ margin: 0, fontSize: 26 }}>{user.displayName}</h2>
                <span className={`adm-pill ${user.effectiveTier === 'premium' ? 'adm-pill-gold' : ''}`}>
                  {user.effectiveTier === 'premium' ? 'PALATE PREMIUM' : 'FREE MEMBER'}
                </span>
                <span className={`adm-pill ${user.status === 'active' ? 'adm-pill-success' : 'adm-pill-danger'}`}>
                  {user.status.toUpperCase()}
                </span>
                {user.isNew7d && <span className="adm-pill adm-pill-warning">NEW (7D)</span>}
              </div>
              <div style={{ color: 'var(--adm-muted)', fontSize: 13.5, marginTop: 4 }}>
                {user.email || 'No email'} · {user.phone || 'No phone'} · Joined {String(user.createdAt || '').slice(0, 10)} · ID: <code>{user.id}</code>
              </div>
              {user.suspensionReason && (
                <div style={{ color: 'var(--adm-danger)', fontSize: 12.5, marginTop: 4 }}>
                  Standing note: {user.suspensionReason}
                </div>
              )}
            </div>
          </div>

          <div className="adm-mini-grid" style={{ minWidth: 360 }}>
            <div className="adm-mini-stat">
              <div style={{ fontSize: 11, color: 'var(--adm-muted)' }}>Total Spent</div>
              <div style={{ fontSize: 20, fontWeight: 700, color: 'var(--adm-success)' }}>₹{Number(totalSpentInr || 0).toLocaleString('en-IN')}</div>
            </div>
            <div className="adm-mini-stat">
              <div style={{ fontSize: 11, color: 'var(--adm-muted)' }}>Reviews</div>
              <div style={{ fontSize: 20, fontWeight: 700 }}>{reviews.length}</div>
            </div>
            <div className="adm-mini-stat">
              <div style={{ fontSize: 11, color: 'var(--adm-muted)' }}>Saved Venues</div>
              <div style={{ fontSize: 20, fontWeight: 700 }}>{bookmarks.length}</div>
            </div>
            <div className="adm-mini-stat">
              <div style={{ fontSize: 11, color: 'var(--adm-muted)' }}>AI Usage</div>
              <div style={{ fontSize: 20, fontWeight: 700 }}>{aiUsage.requestCount} ({`₹${aiUsage.totalCostInr}`})</div>
            </div>
          </div>
        </div>
      </div>

      {/* 2-Column Workspace: Edit Profile + User Actions */}
      <div className="adm-grid-2">
        <form onSubmit={saveProfile} className="adm-card">
          <div className="adm-section-head">
            <h3><UserCheck size={17} color="var(--adm-accent)" /> Edit Member Details & Verification</h3>
          </div>
          <div className="adm-form-grid" style={{ marginBottom: 14 }}>
            <div>
              <label className="adm-field-label">Display Name</label>
              <input className="adm-input" value={editForm.displayName} onChange={(e) => setEditForm({ ...editForm, displayName: e.target.value })} required />
            </div>
            <div>
              <label className="adm-field-label">Email Address</label>
              <input className="adm-input" value={editForm.email} onChange={(e) => setEditForm({ ...editForm, email: e.target.value })} />
            </div>
            <div>
              <label className="adm-field-label">Phone Number</label>
              <input className="adm-input" value={editForm.phone} onChange={(e) => setEditForm({ ...editForm, phone: e.target.value })} />
            </div>
          </div>

          <div style={{ display: 'flex', gap: 18, marginBottom: 16, flexWrap: 'wrap' }}>
            <label style={{ display: 'inline-flex', alignItems: 'center', gap: 8, fontSize: 13.5, cursor: 'pointer' }}>
              <input type="checkbox" checked={editForm.emailVerified} onChange={(e) => setEditForm({ ...editForm, emailVerified: e.target.checked })} />
              Email Verified
            </label>
            <label style={{ display: 'inline-flex', alignItems: 'center', gap: 8, fontSize: 13.5, cursor: 'pointer' }}>
              <input type="checkbox" checked={editForm.phoneVerified} onChange={(e) => setEditForm({ ...editForm, phoneVerified: e.target.checked })} />
              Phone OTP Verified
            </label>
          </div>

          <button type="submit" className="adm-btn adm-btn-primary" disabled={busy}>
            {busy ? 'Saving...' : 'Save Member Changes'}
          </button>
        </form>

        <div className="adm-card" style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div className="adm-section-head" style={{ marginBottom: 4 }}>
            <h3><Gift size={17} color="var(--adm-gold)" /> Member Operator Actions</h3>
          </div>

          {/* Grant VIP Pass */}
          <div style={{ background: 'var(--adm-elevated)', borderRadius: 12, padding: 14 }}>
            <div style={{ fontSize: 13, fontWeight: 700, marginBottom: 8 }}>Grant Complimentary VIP Premium Pass</div>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center' }}>
              <select className="adm-select" style={{ width: 120 }} value={vipDays} onChange={(e) => setVipDays(Number(e.target.value))}>
                <option value={7}>7 Days</option>
                <option value={30}>30 Days</option>
                <option value={90}>90 Days</option>
                <option value={365}>365 Days</option>
              </select>
              <input
                className="adm-input"
                style={{ flex: 1, minWidth: 160 }}
                placeholder="Reason for VIP grant"
                value={vipReason}
                onChange={(e) => setVipReason(e.target.value)}
              />
              <button type="button" className="adm-btn adm-btn-primary adm-btn-sm" disabled={busy} onClick={() => runAction('grant_complimentary', { days: vipDays, reason: vipReason })}>
                <Gift size={13} /> Grant Pass
              </button>
            </div>
          </div>

          {/* Suspend / Reinstate */}
          <div style={{ background: 'var(--adm-elevated)', borderRadius: 12, padding: 14 }}>
            <div style={{ fontSize: 13, fontWeight: 700, marginBottom: 8 }}>Account Standing</div>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center' }}>
              {user.status !== 'suspended' && (
                <input
                  className="adm-input"
                  style={{ flex: 1, minWidth: 180 }}
                  placeholder="Suspension reason (e.g. Spam reviews)"
                  value={suspendReason}
                  onChange={(e) => setSuspendReason(e.target.value)}
                />
              )}
              <button
                type="button"
                className="adm-btn adm-btn-sm"
                style={{ borderColor: user.status === 'suspended' ? 'var(--adm-success)' : 'var(--adm-danger)', color: user.status === 'suspended' ? 'var(--adm-success)' : 'var(--adm-danger)' }}
                disabled={busy}
                onClick={handleSuspendToggle}
              >
                <ShieldOff size={13} /> {user.status === 'suspended' ? 'Reinstate Member' : 'Suspend Member'}
              </button>
            </div>
          </div>

          {/* Privacy, Sessions, Delete */}
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            <button type="button" className="adm-btn adm-btn-sm" disabled={busy} onClick={() => runAction('toggle_ai_consent')}>
              <Sparkles size={13} /> {user.aiConsentGranted ? 'Revoke AI Consent' : 'Enable AI Consent'}
            </button>
            <button type="button" className="adm-btn adm-btn-sm" disabled={busy} onClick={() => runAction('revoke_sessions')}>
              <KeyRound size={13} /> Revoke Sessions
            </button>
            <button
              type="button"
              className="adm-btn adm-btn-sm"
              style={{ color: 'var(--adm-danger)', borderColor: 'var(--adm-danger)' }}
              disabled={busy || user.status === 'deleted'}
              onClick={() => {
                if (window.confirm(`Permanently mark ${user.displayName}'s account deleted?`)) {
                  runAction('delete_account', { reason: 'Admin account deletion' });
                }
              }}
            >
              <Trash2 size={13} /> Delete Account
            </button>
          </div>
        </div>
      </div>

      {/* Subscriptions & Payments */}
      <div className="adm-grid-2">
        <div className="adm-card adm-table-wrap">
          <div className="adm-section-head">
            <h3><CreditCard size={17} color="var(--adm-gold)" /> Entitlements & Passes ({entitlements.length})</h3>
          </div>
          {entitlements.length === 0 ? (
            <div style={{ color: 'var(--adm-muted)', fontSize: 13.5 }}>No paid or complimentary entitlements on file.</div>
          ) : (
            <table className="adm-table">
              <thead><tr><th>Plan</th><th>Provider</th><th>Status</th><th>Valid Until</th></tr></thead>
              <tbody>
                {entitlements.map((e: any) => (
                  <tr key={e.id}>
                    <td><strong>{e.planName}</strong></td>
                    <td><code>{e.provider}</code></td>
                    <td><span className={`adm-pill ${e.status === 'active' ? 'adm-pill-success' : ''}`}>{e.status}</span></td>
                    <td>{String(e.paidEndAt || '').slice(0, 10)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>

        <div className="adm-card adm-table-wrap">
          <div className="adm-section-head">
            <h3><CreditCard size={17} color="var(--adm-success)" /> Payment History ({payments.length})</h3>
          </div>
          {payments.length === 0 ? (
            <div style={{ color: 'var(--adm-muted)', fontSize: 13.5 }}>No verified billing transactions recorded yet.</div>
          ) : (
            <table className="adm-table">
              <thead><tr><th>Event</th><th>Provider</th><th>Amount</th><th>Date</th></tr></thead>
              <tbody>
                {payments.map((p: any) => (
                  <tr key={p.id}>
                    <td><code>{p.eventType}</code></td>
                    <td>{p.provider}</td>
                    <td style={{ fontWeight: 700, color: 'var(--adm-success)' }}>₹{Number(p.amountInr || 0).toLocaleString('en-IN')}</td>
                    <td>{String(p.processedAt || '').slice(0, 10)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>

      {/* Reviews & Saved Venues */}
      <div className="adm-grid-2">
        <div className="adm-card adm-table-wrap">
          <div className="adm-section-head">
            <h3><MessageSquare size={17} color="var(--adm-accent)" /> Authored Reviews ({reviews.length})</h3>
          </div>
          {reviews.length === 0 ? (
            <div style={{ color: 'var(--adm-muted)', fontSize: 13.5 }}>This member has not submitted any reviews.</div>
          ) : (
            <table className="adm-table">
              <thead><tr><th>Restaurant</th><th>Rating & Note</th><th>Status</th><th>Moderate</th></tr></thead>
              <tbody>
                {reviews.map((r: any) => {
                  const stars = r.pendingStars ?? r.approvedStars ?? 5;
                  const note = r.pendingText ?? r.approvedText ?? '';
                  const photo = r.pendingPhotoUrl || r.approvedPhotoUrl || r.photoUrl;
                  return (
                    <tr key={r.id}>
                      <td>
                        <strong>{r.venueName}</strong>
                        <div style={{ fontSize: 11.5, color: 'var(--adm-muted)' }}>{r.venueLocality}</div>
                      </td>
                      <td>
                        <div style={{ fontWeight: 700, color: 'var(--adm-gold)' }}>{stars} ★</div>
                        <div style={{ fontSize: 12.5, maxWidth: 260 }}>{note}</div>
                        {photo && (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img src={photo} alt="Review food" style={{ marginTop: 6, width: 84, height: 52, objectFit: 'cover', borderRadius: 8 }} />
                        )}
                      </td>
                      <td>
                        <span className={`adm-pill ${r.moderationStatus === 'approved' ? 'adm-pill-success' : r.moderationStatus === 'hidden' ? 'adm-pill-danger' : 'adm-pill-warning'}`}>
                          {r.moderationStatus}
                        </span>
                      </td>
                      <td>
                        <div style={{ display: 'flex', gap: 6 }}>
                          <button type="button" className="adm-btn adm-btn-sm" disabled={busy} onClick={() => runAction('moderate_review', { reviewId: r.id, decision: 'approve' })}>
                            <Check size={12} /> Approve
                          </button>
                          <button type="button" className="adm-btn adm-btn-sm" disabled={busy} onClick={() => runAction('moderate_review', { reviewId: r.id, decision: 'hide' })}>
                            <X size={12} /> Hide
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          )}
        </div>

        <div className="adm-card">
          <div className="adm-section-head">
            <h3><Bookmark size={17} color="var(--adm-gold)" /> Saved Tables ({bookmarks.length})</h3>
          </div>
          {bookmarks.length === 0 ? (
            <div style={{ color: 'var(--adm-muted)', fontSize: 13.5, marginBottom: 16 }}>No bookmarked restaurants yet.</div>
          ) : (
            <div className="adm-mini-grid" style={{ marginBottom: 18 }}>
              {bookmarks.map((b: any) => (
                <div key={b.venueId} className="adm-mini-stat">
                  <div style={{ fontWeight: 700, fontSize: 13.5 }}>{b.venueName}</div>
                  <div style={{ fontSize: 11.5, color: 'var(--adm-muted)' }}>{b.locality} · {b.cityId}</div>
                  {b.karanScore && <div style={{ fontSize: 11.5, color: 'var(--adm-gold)', fontWeight: 700, marginTop: 4 }}>{b.karanScore} ★ Karan</div>}
                </div>
              ))}
            </div>
          )}

          <div className="adm-section-head" style={{ marginTop: 8 }}>
            <h3><History size={16} color="var(--adm-muted)" /> Recent Admin Actions ({recentLogs.length})</h3>
          </div>
          {recentLogs.length === 0 ? (
            <div style={{ color: 'var(--adm-muted)', fontSize: 12.5 }}>No admin audit actions logged against this account yet.</div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {recentLogs.map((l: any) => (
                <div key={l.id} style={{ fontSize: 12.5, padding: '8px 10px', background: 'var(--adm-elevated)', borderRadius: 8 }}>
                  <strong>{l.action}</strong> · {l.reason || '—'}
                  <div style={{ fontSize: 11, color: 'var(--adm-muted)' }}>By {l.actorEmail} · {String(l.createdAt || '').slice(0, 16).replace('T', ' ')}</div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// ADM-13: Subscriptions & Revenue Operations
export function AdminSubscriptionsPage() {
  const [data, setData] = useState<any>({ entitlements: [], providerEvents: [], plans: [], eligibleMembers: [], summary: null });
  const [accountId, setAccountId] = useState('acc-member-free');
  const [days, setDays] = useState(30);
  const [reason, setReason] = useState('Editorial VIP Grant');
  const [filter, setFilter] = useState<'all' | 'paid' | 'complimentary' | 'apple_iap' | 'google_play' | 'razorpay'>('all');
  const [q, setQ] = useState('');
  const [notice, setNotice] = useState('');
  const [planPrices, setPlanPrices] = useState<Record<string, number>>({});
  const [busy, setBusy] = useState(false);

  const load = useCallback(async () => {
    const d = await adminFetch('/admin/subscriptions');
    setData(d);
    const prices: Record<string, number> = {};
    for (const p of d.plans || []) {
      prices[p.id] = p.priceInr;
    }
    setPlanPrices(prices);
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  async function grantComp(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setNotice('');
    try {
      await adminFetch('/admin/subscriptions/complimentary', {
        method: 'POST',
        body: JSON.stringify({ accountId, days: Number(days), reason })
      });
      await load();
      setNotice(`Granted ${days}-day complimentary VIP pass.`);
    } finally {
      setBusy(false);
    }
  }

  async function refreshEnt(id: string) {
    setBusy(true);
    try {
      await adminFetch(`/admin/subscriptions/${id}/refresh`, { method: 'POST' });
      await load();
      setNotice('Entitlement synced with store verification.');
    } finally {
      setBusy(false);
    }
  }

  async function revokeEnt(id: string, isComp: boolean) {
    setBusy(true);
    try {
      await adminFetch(`/admin/subscriptions/${id}/revoke`, {
        method: 'POST',
        body: JSON.stringify({ reason: isComp ? 'VIP pass revoked by admin' : 'Auto-renew disabled by admin' })
      });
      await load();
      setNotice(isComp ? 'Complimentary VIP pass revoked.' : 'Future renewal disabled.');
    } finally {
      setBusy(false);
    }
  }

  async function savePlanPrice(planId: string) {
    setBusy(true);
    try {
      await adminFetch(`/admin/subscriptions/plans/${planId}`, {
        method: 'PATCH',
        body: JSON.stringify({ priceInr: Number(planPrices[planId]) })
      });
      await load();
      setNotice('Subscription plan pricing updated.');
    } finally {
      setBusy(false);
    }
  }

  const summary = data.summary || { activePaid: 0, complimentaryCount: 0, grossEarningsInr: 0, mrrInr: 0, autoRenewCount: 0 };
  const ql = q.trim().toLowerCase();
  const filteredEntitlements = (data.entitlements || []).filter((e: any) => {
    if (filter === 'paid' && e.isComplimentary) return false;
    if (filter === 'complimentary' && !e.isComplimentary) return false;
    if (['apple_iap', 'google_play', 'razorpay'].includes(filter) && e.provider !== filter) return false;
    if (ql) {
      const hay = `${e.memberName || ''} ${e.memberEmail || ''} ${e.planName || ''} ${e.provider || ''}`.toLowerCase();
      if (!hay.includes(ql)) return false;
    }
    return true;
  });

  return (
    <div>
      <AdminPageHeader
        badge="ADM-13 Subscriptions & Reconciliation"
        title="Entitlements, Revenue & VIP Passes"
        action={
          <button type="button" className="adm-btn" onClick={load} disabled={busy}>
            <RefreshCw size={15} /> Refresh Billing
          </button>
        }
      />

      {notice && (
        <div className="adm-card adm-pill-success" style={{ marginBottom: 16, width: '100%', justifyContent: 'flex-start' }}>
          <CheckCircle2 size={16} /> {notice}
        </div>
      )}

      {/* KPI Strip */}
      <div className="adm-grid-kpis" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))' }}>
        <AdminStatCard
          icon={<Crown size={14} color="var(--adm-gold)" />}
          label="Active Paid Subscribers"
          value={summary.activePaid}
          hint={`${summary.autoRenewCount} auto-renewing`}
          hintColor="var(--adm-success)"
        />
        <AdminStatCard
          icon={<IndianRupee size={14} color="var(--adm-accent)" />}
          label="Gross Verified Earnings"
          value={`₹${Number(summary.grossEarningsInr || 0).toLocaleString('en-IN')}`}
          hint="All verified store & Razorpay receipts"
          hintColor="var(--adm-success)"
        />
        <AdminStatCard
          icon={<CreditCard size={14} color="var(--adm-gold)" />}
          label="Monthly Recurring (MRR)"
          value={`₹${Number(summary.mrrInr || 0).toLocaleString('en-IN')}`}
          hint={`ARR ₹${Number((summary.mrrInr || 0) * 12).toLocaleString('en-IN')}`}
        />
        <AdminStatCard
          icon={<Gift size={14} color="var(--adm-accent)" />}
          label="Complimentary VIP Passes"
          value={summary.complimentaryCount}
          hint="Editorial & partner grants"
        />
      </div>

      {/* Plans + VIP Pass Studio */}
      <div className="adm-grid-2">
        <div className="adm-card">
          <div className="adm-section-head">
            <h3><CreditCard size={17} color="var(--adm-gold)" /> Membership Plans & Store SKUs</h3>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {(data.plans || []).map((p: any) => (
              <div key={p.id} style={{ padding: 14, borderRadius: 12, background: 'var(--adm-elevated)', border: '1px solid var(--adm-border)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10, marginBottom: 8, flexWrap: 'wrap' }}>
                  <div>
                    <strong style={{ fontSize: 15 }}>{p.name}</strong>
                    <div style={{ fontSize: 11.5, color: 'var(--adm-muted)' }}>
                      {p.interval.toUpperCase()} · {p.activeSubscribers ?? 0} active paid · SKUs: <code>{p.appleProductId}</code> / <code>{p.googleProductId}</code>
                    </div>
                  </div>
                  <span className={`adm-pill ${p.isActive ? 'adm-pill-success' : ''}`}>{p.isActive ? 'Active' : 'Disabled'}</span>
                </div>
                <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                  <span style={{ fontSize: 13, fontWeight: 700 }}>₹</span>
                  <input
                    className="adm-input"
                    style={{ width: 120 }}
                    type="number"
                    min={1}
                    value={planPrices[p.id] ?? p.priceInr}
                    onChange={(e) => setPlanPrices({ ...planPrices, [p.id]: Number(e.target.value) })}
                  />
                  <button type="button" className="adm-btn adm-btn-sm adm-btn-primary" disabled={busy} onClick={() => savePlanPrice(p.id)}>
                    Update Price
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        <form onSubmit={grantComp} className="adm-card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 14 }}>
          <div>
            <div className="adm-section-head">
              <h3><Gift size={17} color="var(--adm-accent)" /> Grant Time-Limited Complimentary Access</h3>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <div>
                <label className="adm-field-label">Select Active Member</label>
                <select className="adm-select" value={accountId} onChange={(e) => setAccountId(e.target.value)} required>
                  {(data.eligibleMembers || []).map((m: any) => (
                    <option key={m.id} value={m.id}>
                      {m.displayName} ({m.email || m.id})
                    </option>
                  ))}
                </select>
              </div>
              <div className="adm-form-grid">
                <div>
                  <label className="adm-field-label">Duration (Days)</label>
                  <input className="adm-input" type="number" min={1} value={days} onChange={(e) => setDays(Number(e.target.value))} />
                </div>
                <div>
                  <label className="adm-field-label">Audit Reason</label>
                  <input className="adm-input" value={reason} onChange={(e) => setReason(e.target.value)} required />
                </div>
              </div>
            </div>
          </div>
          <button className="adm-btn adm-btn-primary" type="submit" disabled={busy}>
            <Gift size={14} /> Grant Complimentary Pass
          </button>
        </form>
      </div>

      {/* Entitlements Table */}
      <div className="adm-card" style={{ marginBottom: 20 }}>
        <div className="adm-section-head">
          <h3><Crown size={18} color="var(--adm-gold)" /> Member Entitlements ({filteredEntitlements.length})</h3>
          <input
            className="adm-input"
            style={{ width: 260 }}
            placeholder="Search member, plan, provider..."
            value={q}
            onChange={(e) => setQ(e.target.value)}
          />
        </div>

        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 14 }}>
          {([
            ['all', 'All'],
            ['paid', 'Paid Subscriptions'],
            ['complimentary', 'Complimentary VIP'],
            ['apple_iap', 'Apple IAP'],
            ['google_play', 'Google Play'],
            ['razorpay', 'Razorpay']
          ] as const).map(([key, label]) => (
            <button
              key={key}
              type="button"
              className={`adm-btn adm-btn-sm ${filter === key ? 'adm-btn-primary' : ''}`}
              onClick={() => setFilter(key)}
            >
              {label}
            </button>
          ))}
        </div>

        <div className="adm-table-wrap">
          <table className="adm-table">
            <thead>
              <tr><th>Member</th><th>Provider</th><th>Plan</th><th>Type</th><th>Renewal</th><th>Status</th><th>Valid Until</th><th>Actions</th></tr>
            </thead>
            <tbody>
              {filteredEntitlements.map((e: any) => (
                <tr key={e.id}>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                      <span className="adm-avatar">
                        {e.memberAvatarUrl ? (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img src={e.memberAvatarUrl} alt={e.memberName} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                        ) : (
                          String(e.memberName || 'M').slice(0, 1).toUpperCase()
                        )}
                      </span>
                      <div>
                        <strong>{e.memberName}</strong>
                        <div style={{ fontSize: 12, color: 'var(--adm-muted)' }}>{e.memberEmail || '—'}</div>
                      </div>
                    </div>
                  </td>
                  <td><span className="adm-pill">{e.provider}</span></td>
                  <td>{e.planName}</td>
                  <td><span className={`adm-pill ${e.isComplimentary ? 'adm-pill-gold' : 'adm-pill-success'}`}>{e.isComplimentary ? 'Complimentary' : 'Paid'}</span></td>
                  <td style={{ fontSize: 12.5 }}>{e.autoRenew ? 'Auto-renew ON' : 'Cancelled / One-time'}</td>
                  <td><span className={`adm-pill ${e.status === 'active' ? 'adm-pill-success' : 'adm-pill-danger'}`}>{e.status}</span></td>
                  <td>{new Date(e.paidEndAt).toLocaleDateString()}</td>
                  <td>
                    <div style={{ display: 'flex', gap: 6 }}>
                      <button type="button" className="adm-btn adm-btn-sm" disabled={busy} onClick={() => refreshEnt(e.id)}>
                        <RefreshCw size={12} /> Sync
                      </button>
                      {e.status === 'active' && (
                        <button type="button" className="adm-btn adm-btn-sm" disabled={busy} onClick={() => revokeEnt(e.id, Boolean(e.isComplimentary))}>
                          {e.isComplimentary ? 'Revoke' : 'Cancel Renewal'}
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Verified Provider Events Ledger */}
      <div className="adm-card adm-table-wrap">
        <div className="adm-section-head">
          <h3><Receipt size={18} color="var(--adm-success)" /> Verified Billing Receipts & Webhook Events ({(data.providerEvents || []).length})</h3>
          <span className="adm-pill adm-pill-success">Deduplicated Ledger</span>
        </div>
        <table className="adm-table">
          <thead>
            <tr><th>Member</th><th>Provider</th><th>Event Type</th><th>External Receipt ID</th><th>Amount</th><th>Status</th><th>Date</th></tr>
          </thead>
          <tbody>
            {(data.providerEvents || []).map((ev: any) => (
              <tr key={ev.id}>
                <td>
                  <strong>{ev.memberName}</strong>
                  <div style={{ fontSize: 11.5, color: 'var(--adm-muted)' }}>{ev.memberEmail}</div>
                </td>
                <td><span className="adm-pill">{ev.provider}</span></td>
                <td><code>{ev.eventType}</code></td>
                <td><code style={{ fontSize: 12 }}>{ev.externalEventId}</code></td>
                <td style={{ fontWeight: 700, color: 'var(--adm-success)' }}>₹{Number(ev.amountInr || 0).toLocaleString('en-IN')}</td>
                <td><span className="adm-pill adm-pill-success">{ev.status}</span></td>
                <td style={{ fontSize: 12, color: 'var(--adm-muted)' }}>{String(ev.processedAt || '').slice(0, 10)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// ADM-14: AI Usage & Limits
export function AdminAiLimitsPage() {
  const [data, setData] = useState<any>(null);
  const [cfg, setCfg] = useState<any>(null);
  const [saved, setSaved] = useState(false);

  const load = () => adminFetch('/admin/ai').then((d) => { setData(d); setCfg(d.config); });
  useEffect(() => { load(); }, []);

  async function save(e: React.FormEvent) {
    e.preventDefault();
    await adminFetch('/admin/ai/config', { method: 'PUT', body: JSON.stringify(cfg) });
    setSaved(true);
    load();
  }

  if (!cfg) return <div className="adm-card">Loading AI controls...</div>;

  return (
    <div>
      <span className="adm-pill adm-pill-gold" style={{ marginBottom: 8 }}>ADM-14 AI Usage & Hard Budget Cap</span>
      <h2 className="editorial" style={{ margin: '0 0 18px', fontSize: 26 }}>AI Food Concierge Safeguards</h2>
      {saved && <div className="adm-card adm-pill-success" style={{ marginBottom: 16 }}>AI settings saved and audited.</div>}

      <form onSubmit={save} className="adm-card" style={{ marginBottom: 20 }}>
        <div className="adm-form-grid">
          <div>
            <label className="adm-field-label">Concierge Enabled</label>
            <select className="adm-select" value={String(cfg.enabled)} onChange={(e) => setCfg({ ...cfg, enabled: e.target.value === 'true' })}>
              <option value="true">Enabled</option>
              <option value="false">Disabled (Off)</option>
            </select>
          </div>
          <div>
            <label className="adm-field-label">Approved Model</label>
            <input className="adm-input" value={cfg.modelName} onChange={(e) => setCfg({ ...cfg, modelName: e.target.value })} />
          </div>
          <div>
            <label className="adm-field-label">Hard Monthly Budget ({cfg.currency})</label>
            <input className="adm-input" type="number" value={cfg.monthlyHardBudget} onChange={(e) => setCfg({ ...cfg, monthlyHardBudget: Number(e.target.value) })} />
          </div>
          <div>
            <label className="adm-field-label">Member Daily Cap</label>
            <input className="adm-input" type="number" value={cfg.memberDailyLimit} onChange={(e) => setCfg({ ...cfg, memberDailyLimit: Number(e.target.value) })} />
          </div>
          <div>
            <label className="adm-field-label">Member Monthly Cap</label>
            <input className="adm-input" type="number" value={cfg.memberMonthlyLimit} onChange={(e) => setCfg({ ...cfg, memberMonthlyLimit: Number(e.target.value) })} />
          </div>
          <div>
            <label className="adm-field-label">Reset Timezone</label>
            <input className="adm-input" value={cfg.resetTimezone} onChange={(e) => setCfg({ ...cfg, resetTimezone: e.target.value })} />
          </div>
        </div>
        <button className="adm-btn adm-btn-primary" type="submit" style={{ marginTop: 14 }}><Sparkles size={14} /> Update AI Safeguards</button>
      </form>

      <div className="adm-card">
        <h3 style={{ marginTop: 0, fontSize: 15 }}>Estimated Application Usage vs Budget (Distinct from Provider Billing Actuals)</h3>
        <p style={{ color: 'var(--adm-muted)', fontSize: 13.5 }}>
          Current Month Spend: <b>{data.summary.currency} {data.summary.monthlyAppUsed}</b> / <b>{data.summary.monthlyHardBudget}</b> · Remaining: <b>{data.summary.monthlyRemainingBudget}</b>
        </p>
      </div>
    </div>
  );
}

// ADM-15: Branding & Policies
export function AdminBrandingPoliciesPage() {
  const [branding, setBranding] = useState<any>(null);
  const [policies, setPolicies] = useState<any[]>([]);
  const [msg, setMsg] = useState('');

  useEffect(() => {
    adminFetch('/admin/branding-policies').then((d) => {
      setBranding(d.branding);
      setPolicies(d.policies);
    });
  }, []);

  async function saveBrand(e: React.FormEvent) {
    e.preventDefault();
    await adminFetch('/admin/branding', { method: 'PUT', body: JSON.stringify(branding) });
    setMsg('Branding & payment route settings updated.');
  }

  if (!branding) return <div className="adm-card">Loading branding...</div>;

  return (
    <div>
      <span className="adm-pill adm-pill-gold" style={{ marginBottom: 8 }}>ADM-15 Branding, Tech Partner & Policies</span>
      <h2 className="editorial" style={{ margin: '0 0 18px', fontSize: 26 }}>Visual Identity & Legal Versions</h2>
      {msg && <div className="adm-card adm-pill-success" style={{ marginBottom: 16 }}>{msg}</div>}

      <form onSubmit={saveBrand} className="adm-card" style={{ marginBottom: 20 }}>
        <div className="adm-form-grid">
          <div><label className="adm-field-label">Public App Name</label><input className="adm-input" value={branding.appName} onChange={(e) => setBranding({ ...branding, appName: e.target.value })} /></div>
          <div><label className="adm-field-label">Tagline</label><input className="adm-input" value={branding.tagline} onChange={(e) => setBranding({ ...branding, tagline: e.target.value })} /></div>
          <div><label className="adm-field-label">Primary Accent</label><input className="adm-input" value={branding.primaryAccent} onChange={(e) => setBranding({ ...branding, primaryAccent: e.target.value })} /></div>
          <div><label className="adm-field-label">Editorial Gold</label><input className="adm-input" value={branding.editorialGold} onChange={(e) => setBranding({ ...branding, editorialGold: e.target.value })} /></div>
          <div><label className="adm-field-label">Technology Partner Name</label><input className="adm-input" value={branding.techPartnerName} onChange={(e) => setBranding({ ...branding, techPartnerName: e.target.value })} /></div>
          <div>
            <label className="adm-field-label">Razorpay In-App Route (BILL-01)</label>
            <select className="adm-select" value={String(branding.razorpayEnabled)} onChange={(e) => setBranding({ ...branding, razorpayEnabled: e.target.value === 'true' })}>
              <option value="false">Hidden (Store IAP Only)</option>
              <option value="true">Enabled (Approved Route)</option>
            </select>
          </div>
        </div>
        <button className="adm-btn adm-btn-primary" type="submit" style={{ marginTop: 14 }}><Palette size={14} /> Save Branding Config</button>
      </form>

      <div className="adm-card">
        <h3 style={{ marginTop: 0, fontSize: 15 }}>Published Policy Versions</h3>
        {policies.map((p) => (
          <div key={p.type} style={{ padding: '10px 0', borderBottom: '1px solid var(--adm-border)' }}>
            <strong style={{ textTransform: 'uppercase' }}>{p.type}</strong> · Version <code>{p.version}</code> · Effective {p.effectiveDate}
            <p style={{ margin: '6px 0 0', fontSize: 13, color: 'var(--adm-muted)' }}>{p.contentMarkdown}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

// ADM-16: Account Deletions
export function AdminDeletionsPage() {
  const [list, setList] = useState<any[]>([]);
  useEffect(() => { adminFetch('/admin/deletions').then((d) => setList(d.deletionRequests)); }, []);
  return (
    <div>
      <span className="adm-pill adm-pill-gold" style={{ marginBottom: 8 }}>ADM-16 Account Deletions</span>
      <h2 className="editorial" style={{ margin: '0 0 18px', fontSize: 26 }}><UserX size={22} /> Verified Deletion Requests</h2>
      <div className="adm-card adm-table-wrap">
        <table className="adm-table">
          <thead><tr><th>Request ID</th><th>Source</th><th>State</th><th>Retained Exceptions</th><th>Completed</th></tr></thead>
          <tbody>
            {list.length === 0 ? (
              <tr><td colSpan={5} style={{ color: 'var(--adm-muted)' }}>No account deletion requests recorded yet.</td></tr>
            ) : list.map((d) => (
              <tr key={d.id}>
                <td style={{ fontSize: 12 }}><code>{d.id}</code></td>
                <td>{d.source}</td>
                <td><span className="adm-pill adm-pill-success">{d.state}</span></td>
                <td style={{ fontSize: 12.5 }}>{d.retainedExceptions}</td>
                <td>{d.completedAt ? new Date(d.completedAt).toLocaleString() : '—'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// ADM-17: Activity / Audit Logs
export function AdminAuditLogsPage() {
  const [logs, setLogs] = useState<any[]>([]);
  useEffect(() => { adminFetch('/admin/audit-logs').then((d) => setLogs(d.logs)); }, []);
  return (
    <div>
      <span className="adm-pill adm-pill-gold" style={{ marginBottom: 8 }}>ADM-17 Activity & Audit History</span>
      <h2 className="editorial" style={{ margin: '0 0 18px', fontSize: 26 }}><History size={22} /> Immutable Admin Trail</h2>
      <div className="adm-card adm-table-wrap">
        <table className="adm-table">
          <thead><tr><th>When</th><th>Actor</th><th>Action</th><th>Target</th><th>Reason</th><th>Outcome</th></tr></thead>
          <tbody>
            {logs.map((l) => (
              <tr key={l.id}>
                <td style={{ fontSize: 12 }}>{new Date(l.createdAt).toLocaleString()}</td>
                <td>{l.actorEmail}</td>
                <td style={{ fontSize: 12 }}><code>{l.action}</code></td>
                <td style={{ fontSize: 12 }}><code>{l.targetType}:{l.targetId}</code></td>
                <td>{l.reason || '—'}</td>
                <td><span className="adm-pill adm-pill-success">{l.outcome}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// ADM-18: My Admin Account
export function AdminMyAccountPage({ onLogout }: { onLogout: () => void }) {
  const [data, setData] = useState<any>(null);
  useEffect(() => { adminFetch('/admin/me').then(setData); }, []);
  if (!data) return <div className="adm-card">Loading admin profile...</div>;
  return (
    <div>
      <span className="adm-pill adm-pill-gold" style={{ marginBottom: 8 }}>ADM-18 My Admin Account</span>
      <h2 className="editorial" style={{ margin: '0 0 18px', fontSize: 26 }}><UserCheck size={22} /> Super Admin Identity</h2>
      <div className="adm-card" style={{ marginBottom: 20 }}>
        <h3 style={{ marginTop: 0 }}>{data.me.displayName}</h3>
        <p style={{ color: 'var(--adm-muted)' }}>{data.me.email} · Equal Super Admin Permissions</p>
        <button className="adm-btn adm-btn-primary" onClick={onLogout}>Sign Out of Admin Console</button>
      </div>
      <div className="adm-card">
        <h3 style={{ marginTop: 0, fontSize: 15 }}>Named Super Admins (Independent Identities)</h3>
        {data.superAdmins.map((a: any) => (
          <div key={a.id} style={{ padding: '8px 0', borderBottom: '1px solid var(--adm-border)' }}>
            <strong>{a.displayName}</strong> — <code>{a.email}</code> <span className="adm-pill adm-pill-success">{a.status}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
