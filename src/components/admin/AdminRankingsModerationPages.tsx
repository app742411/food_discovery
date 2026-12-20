'use client';

import React, { useEffect, useState } from 'react';
import { Award, ShieldAlert, Check, EyeOff, Trash2 } from 'lucide-react';
import { adminFetch } from './adminApi';

export function AdminRankingsPage() {
  const [cityId, setCityId] = useState('mumbai');
  const [data, setData] = useState<any>(null);
  const [cfg, setCfg] = useState({ editorialWeight: 70, communityWeight: 30, minRatingThreshold: 5, freePreviewCount: 3 });
  const [overrideVenueId, setOverrideVenueId] = useState('');
  const [overrideScore, setOverrideScore] = useState('9.9');
  const [overrideReason, setOverrideReason] = useState('');
  const [feedback, setFeedback] = useState('');

  const load = () => {
    adminFetch(`/admin/rankings?cityId=${cityId}`).then((d) => {
      setData(d);
      setCfg(d.config);
    });
  };
  useEffect(() => { load(); }, [cityId]);

  async function saveConfig(e: React.FormEvent) {
    e.preventDefault();
    setFeedback('');
    try {
      await adminFetch('/admin/rankings/config', { method: 'PUT', body: JSON.stringify(cfg) });
      setFeedback('Ranking rules updated (propagates within 30s).');
      load();
    } catch (err: any) {
      setFeedback(err.message);
    }
  }

  async function applyOverride(e: React.FormEvent) {
    e.preventDefault();
    await adminFetch('/admin/rankings/override', {
      method: 'POST',
      body: JSON.stringify({ venueId: overrideVenueId, overrideScore: Number(overrideScore), reason: overrideReason })
    });
    setOverrideVenueId('');
    setOverrideReason('');
    load();
  }

  async function clearOverride(venueId: string) {
    await adminFetch(`/admin/rankings/override/${venueId}`, { method: 'DELETE' });
    load();
  }

  return (
    <div>
      <span className="adm-pill adm-pill-gold" style={{ marginBottom: 8 }}>ADM-10 Ranking Settings & Overrides</span>
      <h2 className="editorial" style={{ margin: '0 0 18px', fontSize: 26 }}>Top 10 Scoring Formula & Live Standings</h2>

      {feedback && <div className="adm-card adm-pill-success" style={{ marginBottom: 16 }}>{feedback}</div>}

      <div className="adm-form-grid" style={{ marginBottom: 20 }}>
        <form onSubmit={saveConfig} className="adm-card">
          <h3 style={{ marginTop: 0, fontSize: 15 }}>Active Formula Rules (Must Total 100%)</h3>
          <div className="adm-form-grid">
            <div>
              <label className="adm-field-label">Editorial Weight (%)</label>
              <input className="adm-input" type="number" value={cfg.editorialWeight} onChange={(e) => setCfg({ ...cfg, editorialWeight: Number(e.target.value), communityWeight: 100 - Number(e.target.value) })} />
            </div>
            <div>
              <label className="adm-field-label">Community Weight (%)</label>
              <input className="adm-input" type="number" value={cfg.communityWeight} readOnly />
            </div>
            <div>
              <label className="adm-field-label">Min Approved Ratings Threshold (N)</label>
              <input className="adm-input" type="number" min={1} value={cfg.minRatingThreshold} onChange={(e) => setCfg({ ...cfg, minRatingThreshold: Number(e.target.value) })} />
            </div>
            <div>
              <label className="adm-field-label">Guest/Free Preview Positions</label>
              <input className="adm-input" type="number" min={0} max={10} value={cfg.freePreviewCount} onChange={(e) => setCfg({ ...cfg, freePreviewCount: Number(e.target.value) })} />
            </div>
          </div>
          <button className="adm-btn adm-btn-primary" type="submit" style={{ marginTop: 14 }}>Save Ranking Rules</button>
        </form>

        <form onSubmit={applyOverride} className="adm-card">
          <h3 style={{ marginTop: 0, fontSize: 15 }}>Manual Final-Score Override</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <input className="adm-input" placeholder="Venue ID (e.g. mumbai_v_004)" value={overrideVenueId} onChange={(e) => setOverrideVenueId(e.target.value)} required />
            <input className="adm-input" type="number" step="0.1" min="0" max="10" placeholder="Override Score (0-10)" value={overrideScore} onChange={(e) => setOverrideScore(e.target.value)} required />
            <input className="adm-input" placeholder="Mandatory Audit Reason" value={overrideReason} onChange={(e) => setOverrideReason(e.target.value)} required />
            <button className="adm-btn adm-btn-primary" type="submit"><Award size={14} /> Apply Override</button>
          </div>
        </form>
      </div>

      <div className="adm-card adm-table-wrap">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
          <h3 style={{ margin: 0, fontSize: 16 }}>Live Per-City Top 10 Preview</h3>
          <select className="adm-select" style={{ width: 180 }} value={cityId} onChange={(e) => setCityId(e.target.value)}>
            <option value="mumbai">Mumbai</option>
            <option value="delhi">Delhi</option>
          </select>
        </div>
        <table className="adm-table">
          <thead>
            <tr>
              <th>Rank</th>
              <th>Venue</th>
              <th>Karan Base</th>
              <th>Approved Ratings</th>
              <th>Rule Applied</th>
              <th>Final Score</th>
              <th>Override</th>
            </tr>
          </thead>
          <tbody>
            {data?.preview?.top10?.map((row: any) => (
              <tr key={row.venue.id}>
                <td><span className="adm-pill adm-pill-gold">#{row.rank}</span></td>
                <td>
                  <strong>{row.venue.name}</strong>
                  <div style={{ fontSize: 11, color: 'var(--adm-muted)' }}>{row.venue.id} · {row.venue.locality}</div>
                </td>
                <td>{row.venue.karanScore}</td>
                <td>{row.communityCount} {row.communityAvgStars ? `(${row.communityAvgStars}★)` : ''}</td>
                <td><span className="adm-pill">{row.formulaApplied}</span></td>
                <td><strong>{row.finalScore}</strong></td>
                <td>
                  {row.hasOverride ? (
                    <button className="adm-btn adm-btn-sm" onClick={() => clearOverride(row.venue.id)}>Clear Override</button>
                  ) : (
                    <span style={{ fontSize: 12, color: 'var(--adm-muted)' }}>—</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function AdminModerationPage() {
  const [data, setData] = useState<{ reviews: any[]; reports: any[] }>({ reviews: [], reports: [] });
  const [reason, setReason] = useState('Approved after editorial check');

  const load = () => adminFetch('/admin/moderation').then(setData);
  useEffect(() => { load(); }, []);

  async function moderate(reviewId: string, decision: 'approve' | 'hide' | 'remove') {
    await adminFetch(`/admin/moderation/reviews/${reviewId}`, {
      method: 'POST',
      body: JSON.stringify({ decision, reason })
    });
    load();
  }

  async function resolveReport(reportId: string) {
    await adminFetch(`/admin/moderation/reports/${reportId}/resolve`, {
      method: 'POST',
      body: JSON.stringify({ status: 'resolved' })
    });
    load();
  }

  return (
    <div>
      <span className="adm-pill adm-pill-gold" style={{ marginBottom: 8 }}>ADM-11 Moderation & Private Reports</span>
      <h2 className="editorial" style={{ margin: '0 0 18px', fontSize: 26 }}>Reviews & Abuse Queue</h2>

      <div className="adm-card" style={{ marginBottom: 20 }}>
        <label className="adm-field-label">Moderation Reason (Recorded in Audit Log)</label>
        <input className="adm-input" value={reason} onChange={(e) => setReason(e.target.value)} />
      </div>

      <div className="adm-card adm-table-wrap" style={{ marginBottom: 20 }}>
        <h3 style={{ marginTop: 0, fontSize: 16 }}>Member Reviews ({data.reviews.length})</h3>
        <table className="adm-table">
          <thead>
            <tr>
              <th>Venue & Author</th>
              <th>Status</th>
              <th>Live Approved</th>
              <th>Pending Submission / Edit</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {data.reviews.map((r) => (
              <tr key={r.id}>
                <td>
                  <strong>{r.venueName}</strong>
                  <div style={{ fontSize: 12, color: 'var(--adm-muted)' }}>By {r.authorName}</div>
                </td>
                <td>
                  <span className={`adm-pill ${r.moderationStatus === 'approved' ? 'adm-pill-success' : r.moderationStatus === 'pending' ? 'adm-pill-warning' : 'adm-pill-danger'}`}>
                    {r.moderationStatus}
                  </span>
                </td>
                <td style={{ maxWidth: 260 }}>
                  {r.approvedStars ? `${r.approvedStars}★ — ${r.approvedText}` : '—'}
                </td>
                <td style={{ maxWidth: 260 }}>
                  {r.pendingStars ? <span className="adm-pill adm-pill-warning">{r.pendingStars}★ — {r.pendingText}</span> : 'None'}
                </td>
                <td>
                  <div style={{ display: 'flex', gap: 6 }}>
                    <button className="adm-btn adm-btn-primary adm-btn-sm" onClick={() => moderate(r.id, 'approve')}><Check size={12} /> Approve</button>
                    <button className="adm-btn adm-btn-sm" onClick={() => moderate(r.id, 'hide')}><EyeOff size={12} /> Hide</button>
                    <button className="adm-btn adm-btn-sm" onClick={() => moderate(r.id, 'remove')}><Trash2 size={12} /> Remove</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="adm-card adm-table-wrap">
        <h3 style={{ marginTop: 0, fontSize: 16 }}><ShieldAlert size={16} /> Private Abuse Reports ({data.reports.length})</h3>
        <table className="adm-table">
          <thead>
            <tr>
              <th>Reason</th>
              <th>Notes</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {data.reports.map((rep) => (
              <tr key={rep.id}>
                <td><strong>{rep.reason}</strong></td>
                <td>{rep.notes || '—'}</td>
                <td><span className={`adm-pill ${rep.status === 'resolved' ? 'adm-pill-success' : 'adm-pill-warning'}`}>{rep.status}</span></td>
                <td>
                  {rep.status !== 'resolved' && (
                    <button className="adm-btn adm-btn-sm" onClick={() => resolveReport(rep.id)}>Mark Resolved</button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
