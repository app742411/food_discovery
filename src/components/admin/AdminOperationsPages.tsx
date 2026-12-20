'use client';

import React, { useEffect, useState } from 'react';
import { ShieldOff, RefreshCw, Gift, Sparkles, Palette, UserX, History, UserCheck, Globe, GitBranch, ExternalLink } from 'lucide-react';
import { adminFetch } from './adminApi';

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

// ADM-12: Users
export function AdminUsersPage() {
  const [users, setUsers] = useState<any[]>([]);
  const [q, setQ] = useState('');

  const load = () => adminFetch(`/admin/users?q=${encodeURIComponent(q)}`).then((d) => setUsers(d.users));
  useEffect(() => { load(); }, []);

  async function toggleStatus(u: any) {
    const next = u.status === 'suspended' ? 'active' : 'suspended';
    const reason = next === 'suspended' ? window.prompt('Enter suspension reason:', 'Policy violation') || 'Policy review' : 'Reinstated by admin';
    await adminFetch(`/admin/users/${u.id}/status`, { method: 'POST', body: JSON.stringify({ status: next, reason }) });
    load();
  }

  return (
    <div>
      <span className="adm-pill adm-pill-gold" style={{ marginBottom: 8 }}>ADM-12 Customer Accounts</span>
      <h2 className="editorial" style={{ margin: '0 0 18px', fontSize: 26 }}>Members & Suspension Controls</h2>
      <div className="adm-card" style={{ display: 'flex', gap: 10, marginBottom: 16 }}>
        <input className="adm-input" placeholder="Search member name or email..." value={q} onChange={(e) => setQ(e.target.value)} />
        <button className="adm-btn adm-btn-primary" onClick={load}>Search</button>
      </div>
      <div className="adm-card adm-table-wrap">
        <table className="adm-table">
          <thead>
            <tr><th>Name</th><th>Contact</th><th>Status</th><th>Reason</th><th>Action</th></tr>
          </thead>
          <tbody>
            {users.map((u) => (
              <tr key={u.id}>
                <td><strong>{u.displayName}</strong></td>
                <td>{u.email || u.phone || '—'}</td>
                <td><span className={`adm-pill ${u.status === 'active' ? 'adm-pill-success' : 'adm-pill-danger'}`}>{u.status}</span></td>
                <td>{u.suspensionReason || '—'}</td>
                <td>
                  <button className="adm-btn adm-btn-sm" onClick={() => toggleStatus(u)}>
                    <ShieldOff size={12} /> {u.status === 'suspended' ? 'Reinstate' : 'Suspend'}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// ADM-13: Subscriptions
export function AdminSubscriptionsPage() {
  const [data, setData] = useState<any>({ entitlements: [], providerEvents: [] });
  const [accountId, setAccountId] = useState('acc-member-free');
  const [days, setDays] = useState(30);

  const load = () => adminFetch('/admin/subscriptions').then(setData);
  useEffect(() => { load(); }, []);

  async function grantComp(e: React.FormEvent) {
    e.preventDefault();
    await adminFetch('/admin/subscriptions/complimentary', {
      method: 'POST',
      body: JSON.stringify({ accountId, days: Number(days), reason: 'Editorial VIP Grant' })
    });
    load();
  }

  async function refreshEnt(id: string) {
    await adminFetch(`/admin/subscriptions/${id}/refresh`, { method: 'POST' });
    load();
  }

  return (
    <div>
      <span className="adm-pill adm-pill-gold" style={{ marginBottom: 8 }}>ADM-13 Subscriptions & Reconciliation</span>
      <h2 className="editorial" style={{ margin: '0 0 18px', fontSize: 26 }}>Entitlements, Providers & Complimentary Access</h2>

      <form onSubmit={grantComp} className="adm-card" style={{ marginBottom: 20 }}>
        <h3 style={{ marginTop: 0, fontSize: 15 }}><Gift size={15} /> Grant Time-Limited Complimentary Access (Stored Separately)</h3>
        <div className="adm-form-grid" style={{ alignItems: 'end' }}>
          <div>
            <label className="adm-field-label">Customer Account ID</label>
            <input className="adm-input" value={accountId} onChange={(e) => setAccountId(e.target.value)} required />
          </div>
          <div>
            <label className="adm-field-label">Duration (Days)</label>
            <input className="adm-input" type="number" min={1} value={days} onChange={(e) => setDays(Number(e.target.value))} />
          </div>
          <button className="adm-btn adm-btn-primary" type="submit">Grant Complimentary Pass</button>
        </div>
      </form>

      <div className="adm-card adm-table-wrap">
        <table className="adm-table">
          <thead>
            <tr><th>Member</th><th>Provider</th><th>Plan</th><th>Type</th><th>Status</th><th>Paid End Date</th><th>Refresh</th></tr>
          </thead>
          <tbody>
            {data.entitlements.map((e: any) => (
              <tr key={e.id}>
                <td><strong>{e.memberName}</strong><div style={{ fontSize: 12, color: 'var(--adm-muted)' }}>{e.memberEmail}</div></td>
                <td><code>{e.provider}</code></td>
                <td>{e.planName}</td>
                <td><span className={`adm-pill ${e.isComplimentary ? 'adm-pill-gold' : 'adm-pill-success'}`}>{e.isComplimentary ? 'Complimentary' : 'Paid'}</span></td>
                <td><span className="adm-pill">{e.status}</span></td>
                <td>{new Date(e.paidEndAt).toLocaleDateString()}</td>
                <td><button className="adm-btn adm-btn-sm" onClick={() => refreshEnt(e.id)}><RefreshCw size={12} /> Refresh</button></td>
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
