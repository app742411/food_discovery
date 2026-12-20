'use client';

import React, { useCallback, useEffect, useState } from 'react';
import {
  Award, ShieldAlert, Check, EyeOff, Trash2, Star, MessageSquare, Clock,
  CheckCircle2, RefreshCw, Search, MapPin, Image as ImageIcon, X
} from 'lucide-react';
import { adminFetch } from './adminApi';
import { AdminPageHeader, AdminStatCard } from './AdminUi';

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
  const [data, setData] = useState<{ reviews: any[]; reports: any[]; summary?: any }>({ reviews: [], reports: [] });
  const [reason, setReason] = useState('Approved after editorial check');
  const [filter, setFilter] = useState<'all' | 'pending' | 'approved' | 'hidden' | 'reports'>('all');
  const [q, setQ] = useState('');
  const [visibleLimit, setVisibleLimit] = useState(24);
  const [zoomPhoto, setZoomPhoto] = useState<string | null>(null);
  const [busyId, setBusyId] = useState<string | null>(null);

  const load = useCallback(() => adminFetch('/admin/moderation').then(setData), []);
  useEffect(() => { load(); }, [load]);

  async function moderate(reviewId: string, decision: 'approve' | 'hide' | 'remove') {
    setBusyId(reviewId);
    try {
      await adminFetch(`/admin/moderation/reviews/${reviewId}`, {
        method: 'POST',
        body: JSON.stringify({ decision, reason })
      });
      await load();
    } finally {
      setBusyId(null);
    }
  }

  async function resolveReport(reportId: string) {
    setBusyId(reportId);
    try {
      await adminFetch(`/admin/moderation/reports/${reportId}/resolve`, {
        method: 'POST',
        body: JSON.stringify({ status: 'resolved' })
      });
      await load();
    } finally {
      setBusyId(null);
    }
  }

  const summary = data.summary || {
    total: data.reviews.length,
    approved: data.reviews.filter((r) => r.moderationStatus === 'approved').length,
    pending: data.reviews.filter((r) => r.moderationStatus === 'pending' || r.pendingStars != null).length,
    hidden: data.reviews.filter((r) => r.moderationStatus === 'hidden' || r.moderationStatus === 'removed').length,
    openReports: data.reports.filter((rep) => rep.status === 'open').length
  };

  const ql = q.trim().toLowerCase();
  const filteredReviews = data.reviews.filter((r) => {
    const isPending = r.moderationStatus === 'pending' || r.pendingStars != null;
    if (filter === 'pending' && !isPending) return false;
    if (filter === 'approved' && r.moderationStatus !== 'approved') return false;
    if (filter === 'hidden' && !['hidden', 'removed'].includes(r.moderationStatus)) return false;
    if (ql) {
      const hay = `${r.venueName || ''} ${r.venueLocality || ''} ${r.authorName || ''} ${r.approvedText || ''} ${r.pendingText || ''}`.toLowerCase();
      if (!hay.includes(ql)) return false;
    }
    return true;
  });

  const shownReviews = filteredReviews.slice(0, visibleLimit);

  return (
    <div>
      <AdminPageHeader
        badge="ADM-11 Trust & Review Moderation"
        title="Reviews & Abuse Queue"
        action={
          <button type="button" className="adm-btn" onClick={load}>
            <RefreshCw size={15} /> Refresh Queue
          </button>
        }
      />

      {/* KPI Strip */}
      <div className="adm-grid-kpis" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))' }}>
        <AdminStatCard
          icon={<Clock size={14} color="var(--adm-warning)" />}
          label="Pending Queue"
          value={summary.pending}
          hint="Needs editorial approval"
          hintColor={summary.pending > 0 ? 'var(--adm-warning)' : 'var(--adm-success)'}
        />
        <AdminStatCard
          icon={<CheckCircle2 size={14} color="var(--adm-success)" />}
          label="Approved Reviews"
          value={summary.approved}
          hint={`Across ${summary.total} total submissions`}
          hintColor="var(--adm-success)"
        />
        <AdminStatCard
          icon={<ShieldAlert size={14} color="var(--adm-danger)" />}
          label="Open Abuse Reports"
          value={summary.openReports}
          hint={`${summary.resolvedReports ?? 0} resolved privately`}
          hintColor={summary.openReports > 0 ? 'var(--adm-danger)' : 'var(--adm-muted)'}
        />
        <AdminStatCard
          icon={<EyeOff size={14} />}
          label="Hidden / Removed"
          value={(summary.hidden || 0) + (summary.removed || 0)}
          hint="Excluded from public scores"
        />
      </div>

      {/* Controls: Search, Filter Tabs, Moderation Reason */}
      <div className="adm-card" style={{ marginBottom: 20 }}>
        <div className="adm-grid-2" style={{ marginBottom: 14 }}>
          <div>
            <label className="adm-field-label">Search Reviews</label>
            <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
              <div style={{ position: 'relative', flex: 1 }}>
                <Search size={14} style={{ position: 'absolute', left: 12, top: 13, color: 'var(--adm-muted)' }} />
                <input
                  className="adm-input"
                  style={{ paddingLeft: 34 }}
                  placeholder="Filter by restaurant, locality, reviewer, or dish note..."
                  value={q}
                  onChange={(e) => {
                    setQ(e.target.value);
                    setVisibleLimit(24);
                  }}
                />
              </div>
            </div>
          </div>

          <div>
            <label className="adm-field-label">Default Moderation Reason (Audit Logged)</label>
            <input className="adm-input" value={reason} onChange={(e) => setReason(e.target.value)} />
          </div>
        </div>

        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            {([
              ['all', `All Reviews (${summary.total})`],
              ['pending', `Pending (${summary.pending})`],
              ['approved', `Approved (${summary.approved})`],
              ['hidden', 'Hidden / Removed'],
              ['reports', `Abuse Reports (${data.reports.length})`]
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

          <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
            {['Approved after editorial check', 'Verified dining details', 'Hidden for guideline review'].map((preset) => (
              <button
                key={preset}
                type="button"
                className="adm-pill"
                style={{ cursor: 'pointer', background: reason === preset ? 'var(--adm-elevated)' : 'transparent' }}
                onClick={() => setReason(preset)}
              >
                {preset}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Abuse Reports Section (shown on All or Reports filter) */}
      {(filter === 'reports' || (filter === 'all' && data.reports.length > 0)) && (
        <div className="adm-card" style={{ marginBottom: 20 }}>
          <div className="adm-section-head">
            <h3><ShieldAlert size={18} color="var(--adm-danger)" /> Private Abuse Reports ({data.reports.length})</h3>
            <span className="adm-pill adm-pill-warning">Operator Eyes Only</span>
          </div>

          {data.reports.length === 0 ? (
            <div style={{ color: 'var(--adm-muted)', fontSize: 13.5 }}>No open or historical abuse reports.</div>
          ) : (
            <div className="adm-table-wrap">
              <table className="adm-table">
                <thead>
                  <tr>
                    <th>Reported Review & Venue</th>
                    <th>Reporter</th>
                    <th>Reason & Notes</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {data.reports.map((rep) => (
                    <tr key={rep.id}>
                      <td>
                        <strong>{rep.venueName}</strong>
                        <div style={{ fontSize: 12, color: 'var(--adm-muted)' }}>Review by {rep.authorName}</div>
                      </td>
                      <td>
                        <div>{rep.reporterName}</div>
                        <div style={{ fontSize: 11.5, color: 'var(--adm-muted)' }}>{rep.reporterEmail}</div>
                      </td>
                      <td style={{ maxWidth: 300 }}>
                        <div style={{ fontWeight: 700 }}>{rep.reason}</div>
                        <div style={{ fontSize: 12.5, color: 'var(--adm-muted)' }}>{rep.notes || '—'}</div>
                      </td>
                      <td>
                        <span className={`adm-pill ${rep.status === 'resolved' ? 'adm-pill-success' : 'adm-pill-warning'}`}>
                          {rep.status}
                        </span>
                      </td>
                      <td>
                        <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                          {rep.status !== 'resolved' && (
                            <button type="button" className="adm-btn adm-btn-sm adm-btn-primary" disabled={busyId === rep.id} onClick={() => resolveReport(rep.id)}>
                              <Check size={12} /> Resolve
                            </button>
                          )}
                          {rep.reviewId && (
                            <button type="button" className="adm-btn adm-btn-sm" disabled={busyId === rep.reviewId} onClick={() => moderate(rep.reviewId, 'hide')}>
                              <EyeOff size={12} /> Hide Review
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {/* Premium Member Reviews Cards */}
      {filter !== 'reports' && (
        <div>
          <div className="adm-section-head">
            <h3><MessageSquare size={18} color="var(--adm-gold)" /> Member Reviews ({filteredReviews.length})</h3>
            <span style={{ fontSize: 12.5, color: 'var(--adm-muted)' }}>
              Showing {shownReviews.length} of {filteredReviews.length} · Pending reviews prioritized first
            </span>
          </div>

          {shownReviews.length === 0 ? (
            <div className="adm-card" style={{ textAlign: 'center', color: 'var(--adm-muted)', padding: 32 }}>
              No reviews match the active filter.
            </div>
          ) : (
            <div className="adm-grid-2">
              {shownReviews.map((r) => {
                const status = r.moderationStatus || 'pending';
                const hasPendingEdit = r.pendingStars != null && r.approvedStars != null;
                const displayStars = r.approvedStars ?? r.pendingStars ?? 5;
                const displayText = r.approvedText ?? r.pendingText ?? '';
                const dishPhoto = r.approvedPhotoUrl || r.pendingPhotoUrl || r.photoUrl;
                const pendingPhoto = r.pendingPhotoUrl;

                return (
                  <div key={r.id} className="adm-card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 14 }}>
                    <div>
                      {/* Card Header: Venue + Author + Status */}
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 12, marginBottom: 12 }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                          <span className="adm-avatar" style={{ width: 42, height: 42, borderRadius: 12 }}>
                            {r.authorAvatarUrl ? (
                              // eslint-disable-next-line @next/next/no-img-element
                              <img src={r.authorAvatarUrl} alt={r.authorName} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                            ) : (
                              String(r.authorName || 'M').slice(0, 1).toUpperCase()
                            )}
                          </span>
                          <div>
                            <div style={{ fontWeight: 700, fontSize: 15 }}>{r.venueName}</div>
                            <div style={{ fontSize: 12, color: 'var(--adm-muted)', display: 'flex', alignItems: 'center', gap: 5, flexWrap: 'wrap' }}>
                              <span>By <strong style={{ color: 'var(--adm-ink)' }}>{r.authorName}</strong></span>
                              {r.venueLocality && <span>· <MapPin size={11} style={{ verticalAlign: '-1px' }} /> {r.venueLocality}</span>}
                              <span>· {String(r.updatedAt || r.createdAt || '').slice(0, 10)}</span>
                            </div>
                          </div>
                        </div>

                        <span className={`adm-pill ${status === 'approved' ? 'adm-pill-success' : status === 'pending' ? 'adm-pill-warning' : 'adm-pill-danger'}`}>
                          {status.toUpperCase()}
                        </span>
                      </div>

                      {/* Star Rating + Review Body */}
                      <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 8 }}>
                        <span style={{ display: 'inline-flex', gap: 2 }}>
                          {[1, 2, 3, 4, 5].map((n) => (
                            <Star
                              key={n}
                              size={14}
                              fill={n <= displayStars ? '#D4AF63' : 'none'}
                              color={n <= displayStars ? '#D4AF63' : 'var(--adm-muted)'}
                            />
                          ))}
                        </span>
                        <strong style={{ fontSize: 13, color: 'var(--adm-gold)' }}>{displayStars}/5</strong>
                        {r.moderationReason && (
                          <span style={{ fontSize: 11.5, color: 'var(--adm-muted)', marginLeft: 4 }}>· {r.moderationReason}</span>
                        )}
                      </div>

                      <p style={{ margin: 0, fontSize: 13.5, lineHeight: 1.55, color: 'var(--adm-ink)' }}>
                        {displayText}
                      </p>

                      {/* Attached Food Photo */}
                      {dishPhoto && (
                        <button
                          type="button"
                          onClick={() => setZoomPhoto(dishPhoto)}
                          style={{
                            marginTop: 10,
                            padding: 0,
                            border: '1px solid var(--adm-border)',
                            borderRadius: 12,
                            overflow: 'hidden',
                            display: 'block',
                            width: '100%',
                            height: 150,
                            cursor: 'pointer',
                            background: 'var(--adm-elevated)',
                            position: 'relative'
                          }}
                        >
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img src={dishPhoto} alt={`${r.venueName} dish`} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                          <span
                            className="adm-pill"
                            style={{
                              position: 'absolute',
                              bottom: 8,
                              right: 8,
                              background: 'rgba(11, 22, 29, 0.82)',
                              color: '#FFFFFF',
                              borderColor: 'rgba(255,255,255,0.2)',
                              fontSize: 11
                            }}
                          >
                            <ImageIcon size={11} /> Click to enlarge
                          </span>
                        </button>
                      )}

                      {/* Pending Edit Banner (REV-01) */}
                      {hasPendingEdit && (
                        <div
                          style={{
                            marginTop: 12,
                            padding: 12,
                            borderRadius: 12,
                            background: 'rgba(229, 169, 59, 0.12)',
                            border: '1px solid rgba(229, 169, 59, 0.35)'
                          }}
                        >
                          <div style={{ fontSize: 11.5, fontWeight: 700, color: 'var(--adm-warning)', marginBottom: 4 }}>
                            PENDING EDIT ({r.pendingStars} ★) — PRIOR APPROVED VERSION REMAINS LIVE
                          </div>
                          <div style={{ fontSize: 13 }}>{r.pendingText}</div>
                          {pendingPhoto && pendingPhoto !== dishPhoto && (
                            // eslint-disable-next-line @next/next/no-img-element
                            <img src={pendingPhoto} alt="Pending edit dish" style={{ marginTop: 8, width: 110, height: 68, objectFit: 'cover', borderRadius: 8 }} />
                          )}
                        </div>
                      )}
                    </div>

                    {/* Footer Action Bar */}
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: 12, borderTop: '1px solid var(--adm-border)', gap: 8, flexWrap: 'wrap' }}>
                      <span style={{ fontSize: 11.5, color: 'var(--adm-muted)' }}>
                        ID: <code>{r.id}</code>
                      </span>
                      <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                        <button
                          type="button"
                          className="adm-btn adm-btn-primary adm-btn-sm"
                          disabled={busyId === r.id}
                          onClick={() => moderate(r.id, 'approve')}
                        >
                          <Check size={12} /> Approve
                        </button>
                        <button
                          type="button"
                          className="adm-btn adm-btn-sm"
                          disabled={busyId === r.id}
                          onClick={() => moderate(r.id, 'hide')}
                        >
                          <EyeOff size={12} /> Hide
                        </button>
                        <button
                          type="button"
                          className="adm-btn adm-btn-sm"
                          style={{ color: 'var(--adm-danger)', borderColor: 'rgba(239, 68, 68, 0.35)' }}
                          disabled={busyId === r.id}
                          onClick={() => moderate(r.id, 'remove')}
                        >
                          <Trash2 size={12} /> Remove
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {filteredReviews.length > shownReviews.length && (
            <div style={{ textAlign: 'center', marginTop: 18 }}>
              <button type="button" className="adm-btn" onClick={() => setVisibleLimit((n) => n + 24)}>
                Load 24 More Reviews ({filteredReviews.length - shownReviews.length} remaining)
              </button>
            </div>
          )}
        </div>
      )}

      {/* Photo Lightbox Modal */}
      {zoomPhoto && (
        <div
          onClick={() => setZoomPhoto(null)}
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(8, 17, 23, 0.85)',
            zIndex: 100,
            display: 'grid',
            placeItems: 'center',
            padding: 24
          }}
        >
          <div style={{ position: 'relative', maxWidth: 720, width: '100%' }} onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="adm-btn adm-btn-primary adm-btn-sm"
              onClick={() => setZoomPhoto(null)}
              style={{ position: 'absolute', top: 12, right: 12 }}
            >
              <X size={14} /> Close
            </button>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={zoomPhoto} alt="Dish photo preview" style={{ width: '100%', maxHeight: '80vh', objectFit: 'contain', borderRadius: 16 }} />
          </div>
        </div>
      )}
    </div>
  );
}
