'use client';

import React, { useCallback, useEffect, useState } from 'react';
import {
  Plus, Search, Edit3, CheckCircle2, Globe, Sparkles, MapPin, Star,
  UtensilsCrossed, MessageSquare, RefreshCw, AlertTriangle, X, LayoutGrid, List, ExternalLink
} from 'lucide-react';
import { adminFetch } from './adminApi';
import { AdminPageHeader, AdminStatCard } from './AdminUi';

const DEFAULT_CITY_HERO: Record<string, string> = {
  mumbai: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1200&q=80',
  delhi: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1200&q=80',
  gurgaon: 'https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&w=1200&q=80'
};

export function AdminCitiesPage() {
  const [cities, setCities] = useState<any[]>([]);
  const [newName, setNewName] = useState('');
  const [newStatus, setNewStatus] = useState('upcoming');
  const [teaserTitle, setTeaserTitle] = useState('');
  const [teaserCopy, setTeaserCopy] = useState('');
  const [heroUrl, setHeroUrl] = useState('');
  const [confirmCity, setConfirmCity] = useState<{ city: any; nextStatus: string } | null>(null);
  const [editingCity, setEditingCity] = useState<any>(null);
  const [notice, setNotice] = useState('');
  const [busy, setBusy] = useState(false);

  const load = useCallback(() => adminFetch('/admin/cities').then((d) => setCities(d.cities || [])), []);
  useEffect(() => { load(); }, [load]);

  async function handleCreate(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setNotice('');
    try {
      await adminFetch('/admin/cities', {
        method: 'POST',
        body: JSON.stringify({
          name: newName,
          status: newStatus,
          teaserTitle: teaserTitle || `${newName} — Coming Soon`,
          teaserCopy,
          heroImageUrl: heroUrl
        })
      });
      setNewName('');
      setTeaserTitle('');
      setTeaserCopy('');
      setHeroUrl('');
      await load();
      setNotice('New city added to catalog launch queue.');
    } finally {
      setBusy(false);
    }
  }

  async function confirmStatusChange() {
    if (!confirmCity) return;
    setBusy(true);
    try {
      await adminFetch(`/admin/cities/${confirmCity.city.id}`, {
        method: 'PATCH',
        body: JSON.stringify({ status: confirmCity.nextStatus })
      });
      setConfirmCity(null);
      await load();
      setNotice(`Visibility updated for ${confirmCity.city.name}.`);
    } finally {
      setBusy(false);
    }
  }

  async function saveCityDetails(e: React.FormEvent) {
    e.preventDefault();
    if (!editingCity) return;
    setBusy(true);
    try {
      await adminFetch(`/admin/cities/${editingCity.id}`, {
        method: 'PATCH',
        body: JSON.stringify({
          name: editingCity.name,
          status: editingCity.status,
          teaserTitle: editingCity.teaserTitle,
          teaserCopy: editingCity.teaserCopy,
          heroImageUrl: editingCity.heroImageUrl
        })
      });
      setEditingCity(null);
      await load();
      setNotice('City details and teaser copy updated.');
    } finally {
      setBusy(false);
    }
  }

  const publishedCount = cities.filter((c) => c.status === 'published').length;
  const upcomingCount = cities.filter((c) => c.status === 'upcoming').length;
  const totalVenues = cities.reduce((sum, c) => sum + Number(c.affectedVenueCount || 0), 0);

  return (
    <div>
      <AdminPageHeader
        badge="ADM-04 Cities & Teasers"
        title="City Visibility & Launch Controls"
        action={
          <button type="button" className="adm-btn" onClick={load} disabled={busy}>
            <RefreshCw size={15} /> Refresh Cities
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
        <AdminStatCard icon={<Globe size={14} />} label="Configured Cities" value={cities.length} hint="Active & upcoming markets" />
        <AdminStatCard icon={<CheckCircle2 size={14} color="var(--adm-success)" />} label="Published Live" value={publishedCount} hint="Visible in app & website" hintColor="var(--adm-success)" />
        <AdminStatCard icon={<Sparkles size={14} color="var(--adm-gold)" />} label="Upcoming Teasers" value={upcomingCount} hint="Coming-soon launch cards" hintColor="var(--adm-gold)" />
        <AdminStatCard icon={<UtensilsCrossed size={14} color="var(--adm-accent)" />} label="Covered Venues" value={totalVenues} hint="Across live city catalogs" />
      </div>

      {/* Visibility Impact Confirmation Banner */}
      {confirmCity && (
        <div className="adm-card" style={{ borderColor: 'var(--adm-warning)', background: 'rgba(229, 169, 59, 0.09)', marginBottom: 20 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 6 }}>
            <AlertTriangle size={18} color="var(--adm-warning)" />
            <strong>Preview Visibility Impact</strong>
          </div>
          <p style={{ margin: '0 0 12px', fontSize: 13.5 }}>
            Changing <b>{confirmCity.city.name}</b> from <code>{confirmCity.city.status}</code> to <code>{confirmCity.nextStatus}</code> affects{' '}
            <b>{confirmCity.city.affectedVenueCount}</b> catalog venues across Mobile App & Public Website.
          </p>
          <div style={{ display: 'flex', gap: 10 }}>
            <button type="button" className="adm-btn adm-btn-primary adm-btn-sm" onClick={confirmStatusChange} disabled={busy}>
              Confirm Visibility Change
            </button>
            <button type="button" className="adm-btn adm-btn-sm" onClick={() => setConfirmCity(null)}>Cancel</button>
          </div>
        </div>
      )}

      {/* Visual City Cards Grid */}
      <div className="adm-form-grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', marginBottom: 24 }}>
        {cities.map((c) => {
          const hero = c.heroImageUrl || DEFAULT_CITY_HERO[c.id] || DEFAULT_CITY_HERO.mumbai;
          const isPub = c.status === 'published';
          const isUp = c.status === 'upcoming';

          return (
            <div key={c.id} className="adm-card" style={{ padding: 0, overflow: 'hidden', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
              <div>
                {/* Hero Visual Header */}
                <div style={{ position: 'relative', height: 155, background: 'var(--adm-sidebar)' }}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={hero} alt={c.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  <div
                    style={{
                      position: 'absolute',
                      inset: 0,
                      background: 'linear-gradient(180deg, rgba(11,22,29,0.18) 0%, rgba(11,22,29,0.88) 100%)',
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'space-between',
                      padding: 16
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <span className={`adm-pill ${isPub ? 'adm-pill-success' : isUp ? 'adm-pill-warning' : ''}`} style={{ background: 'rgba(11,22,29,0.78)' }}>
                        {c.status.toUpperCase()}
                      </span>
                      <code style={{ color: 'rgba(255,255,255,0.78)', fontSize: 11 }}>{c.id}</code>
                    </div>
                    <div>
                      <h3 className="editorial" style={{ margin: 0, fontSize: 24, color: '#FFFFFF' }}>{c.name}</h3>
                      {c.teaserTitle && (
                        <div style={{ fontSize: 12, color: '#D4AF63', fontWeight: 600 }}>{c.teaserTitle}</div>
                      )}
                    </div>
                  </div>
                </div>

                {/* Metrics & Copy */}
                <div style={{ padding: 18 }}>
                  <div className="adm-mini-grid" style={{ gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', marginBottom: 14 }}>
                    <div className="adm-mini-stat" style={{ padding: 10 }}>
                      <div style={{ fontSize: 10.5, color: 'var(--adm-muted)' }}>Venues</div>
                      <div style={{ fontSize: 17, fontWeight: 800 }}>{c.affectedVenueCount ?? 0}</div>
                    </div>
                    <div className="adm-mini-stat" style={{ padding: 10 }}>
                      <div style={{ fontSize: 10.5, color: 'var(--adm-muted)' }}>Avg Karan</div>
                      <div style={{ fontSize: 17, fontWeight: 800, color: 'var(--adm-gold)' }}>
                        {c.avgKaranScore ? `${c.avgKaranScore} ★` : '—'}
                      </div>
                    </div>
                    <div className="adm-mini-stat" style={{ padding: 10 }}>
                      <div style={{ fontSize: 10.5, color: 'var(--adm-muted)' }}>Reviews</div>
                      <div style={{ fontSize: 17, fontWeight: 800 }}>{c.approvedReviewCount ?? 0}</div>
                    </div>
                  </div>

                  <p style={{ margin: 0, fontSize: 13.5, lineHeight: 1.5, color: 'var(--adm-muted)', minHeight: 42 }}>
                    {c.teaserCopy || 'No teaser description configured yet.'}
                  </p>
                  {c.topVenueName && (
                    <div style={{ marginTop: 10, fontSize: 12, color: 'var(--adm-ink)' }}>
                      <Star size={12} color="var(--adm-gold)" style={{ verticalAlign: '-2px' }} /> #1 Spotlight: <strong>{c.topVenueName}</strong>
                    </div>
                  )}
                </div>
              </div>

              {/* Controls Footer */}
              <div style={{ padding: '12px 18px', borderTop: '1px solid var(--adm-border)', display: 'flex', gap: 10, alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap' }}>
                <select
                  className="adm-select"
                  style={{ width: 150 }}
                  value={c.status}
                  onChange={(e) => setConfirmCity({ city: c, nextStatus: e.target.value })}
                >
                  <option value="published">published</option>
                  <option value="upcoming">upcoming</option>
                  <option value="draft">draft</option>
                  <option value="archived">archived</option>
                </select>
                <button type="button" className="adm-btn adm-btn-sm" onClick={() => setEditingCity({ ...c })}>
                  <Edit3 size={13} /> Edit City & Teaser
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Add New City Card */}
      <div className="adm-card">
        <div className="adm-section-head">
          <h3><MapPin size={17} color="var(--adm-accent)" /> Add New City or Launch Teaser</h3>
        </div>
        <form onSubmit={handleCreate} style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <div className="adm-form-grid">
            <div>
              <label className="adm-field-label">City Name</label>
              <input className="adm-input" placeholder="e.g., Bangalore" value={newName} onChange={(e) => setNewName(e.target.value)} required />
            </div>
            <div>
              <label className="adm-field-label">Initial Visibility</label>
              <select className="adm-select" value={newStatus} onChange={(e) => setNewStatus(e.target.value)}>
                <option value="upcoming">Upcoming (Teaser Only)</option>
                <option value="draft">Draft (Hidden)</option>
                <option value="published">Published (Live)</option>
              </select>
            </div>
            <div>
              <label className="adm-field-label">Teaser Headline</label>
              <input className="adm-input" placeholder="e.g., Bengaluru — Launching Next" value={teaserTitle} onChange={(e) => setTeaserTitle(e.target.value)} />
            </div>
            <div>
              <label className="adm-field-label">Hero Photo URL (optional)</label>
              <input className="adm-input" placeholder="https://..." value={heroUrl} onChange={(e) => setHeroUrl(e.target.value)} />
            </div>
          </div>
          <div>
            <label className="adm-field-label">Approved Teaser Copy</label>
            <input className="adm-input" placeholder="Short editorial description shown in Upcoming city card..." value={teaserCopy} onChange={(e) => setTeaserCopy(e.target.value)} />
          </div>
          <div>
            <button className="adm-btn adm-btn-primary" type="submit" disabled={busy}><Plus size={15} /> Add City</button>
          </div>
        </form>
      </div>

      {/* Edit City Modal */}
      {editingCity && (
        <div
          onClick={() => setEditingCity(null)}
          style={{ position: 'fixed', inset: 0, background: 'rgba(8, 17, 23, 0.78)', zIndex: 100, display: 'grid', placeItems: 'center', padding: 20 }}
        >
          <form
            onSubmit={saveCityDetails}
            onClick={(e) => e.stopPropagation()}
            className="adm-card"
            style={{ width: '100%', maxWidth: 520, display: 'flex', flexDirection: 'column', gap: 12 }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h3 style={{ margin: 0 }}>Edit {editingCity.name}</h3>
              <button type="button" className="adm-btn adm-btn-sm" onClick={() => setEditingCity(null)}><X size={14} /></button>
            </div>
            <div>
              <label className="adm-field-label">City Display Name</label>
              <input className="adm-input" value={editingCity.name || ''} onChange={(e) => setEditingCity({ ...editingCity, name: e.target.value })} required />
            </div>
            <div>
              <label className="adm-field-label">Teaser Headline</label>
              <input className="adm-input" value={editingCity.teaserTitle || ''} onChange={(e) => setEditingCity({ ...editingCity, teaserTitle: e.target.value })} />
            </div>
            <div>
              <label className="adm-field-label">Teaser Copy</label>
              <textarea className="adm-textarea" rows={3} value={editingCity.teaserCopy || ''} onChange={(e) => setEditingCity({ ...editingCity, teaserCopy: e.target.value })} />
            </div>
            <div>
              <label className="adm-field-label">Hero Photo URL</label>
              <input className="adm-input" value={editingCity.heroImageUrl || ''} onChange={(e) => setEditingCity({ ...editingCity, heroImageUrl: e.target.value })} />
            </div>
            <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end', marginTop: 6 }}>
              <button type="button" className="adm-btn" onClick={() => setEditingCity(null)}>Cancel</button>
              <button type="submit" className="adm-btn adm-btn-primary" disabled={busy}>Save City Changes</button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}

export function AdminRestaurantsPage() {
  const [venues, setVenues] = useState<any[]>([]);
  const [q, setQ] = useState('');
  const [cityId, setCityId] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'published' | 'draft' | 'archived' | 'featured'>('all');
  const [viewMode, setViewMode] = useState<'grid' | 'table'>('grid');
  const [visibleLimit, setVisibleLimit] = useState(24);
  const [editing, setEditing] = useState<any>(null);
  const [notice, setNotice] = useState('');
  const [saving, setSaving] = useState(false);

  const load = useCallback(() => {
    const params = new URLSearchParams();
    if (q) params.set('q', q);
    if (cityId) params.set('cityId', cityId);
    return adminFetch(`/admin/venues?${params.toString()}`).then((d) => setVenues(d.venues || []));
  }, [q, cityId]);

  useEffect(() => {
    load();
  }, [load]);

  function openEditor(v?: any) {
    if (!v) {
      setEditing({
        isNew: true,
        name: '',
        cityId: cityId || 'mumbai',
        locality: '',
        address: '',
        avgPriceForTwo: 1400,
        mapsUrl: 'https://maps.google.com/?q=',
        photoUrl: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1200&q=80',
        karanScore: 8.8,
        karanReview: '',
        cuisinesText: 'Modern Indian',
        dietaryText: 'Vegetarian Friendly',
        dishesText: '',
        isFeatured: false,
        isRankingEligible: true,
        isAiVerified: true,
        status: 'published'
      });
      return;
    }
    setEditing({
      ...v,
      isNew: false,
      avgPriceForTwo: v.avgPriceForTwo || 1200,
      photoUrl: v.galleryUrls?.[0] || '',
      cuisinesText: (v.cuisines || []).join(', '),
      dietaryText: (v.dietaryTags || []).join(', '),
      dishesText: (v.dishes || []).map((d: any) => d.name).join(', ')
    });
  }

  async function saveVenue(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setNotice('');
    try {
      const cuisines = String(editing.cuisinesText || '').split(',').map((s) => s.trim()).filter(Boolean);
      const dietaryTags = String(editing.dietaryText || '').split(',').map((s) => s.trim()).filter(Boolean);
      const dishNames = String(editing.dishesText || '').split(',').map((s) => s.trim()).filter(Boolean);
      const dishes = dishNames.map((name, i) => ({
        id: editing.dishes?.[i]?.id || `${editing.id || 'new'}_d_${i + 1}`,
        name,
        isMustTry: true
      }));
      const galleryUrls = editing.photoUrl
        ? [String(editing.photoUrl).trim(), ...(editing.galleryUrls?.slice(1) || [])]
        : (editing.galleryUrls || []);

      const payload = {
        ...editing,
        karanScore: Number(editing.karanScore),
        avgPriceForTwo: Number(editing.avgPriceForTwo || 1200),
        cuisines,
        dietaryTags,
        dishes,
        galleryUrls
      };
      if (editing.isNew) {
        await adminFetch('/admin/venues', { method: 'POST', body: JSON.stringify(payload) });
        setNotice(`Created venue "${editing.name}".`);
      } else {
        await adminFetch(`/admin/venues/${editing.id}`, { method: 'PATCH', body: JSON.stringify(payload) });
        setNotice(`Updated venue "${editing.name}".`);
      }
      setEditing(null);
      await load();
    } finally {
      setSaving(false);
    }
  }

  const publishedCount = venues.filter((v) => v.status === 'published').length;
  const featuredCount = venues.filter((v) => v.isFeatured).length;
  const aiVerifiedCount = venues.filter((v) => v.isAiVerified).length;

  const filtered = venues.filter((v) => {
    if (statusFilter === 'featured') return Boolean(v.isFeatured);
    if (statusFilter !== 'all') return v.status === statusFilter;
    return true;
  });
  const shown = filtered.slice(0, visibleLimit);

  return (
    <div>
      <AdminPageHeader
        badge="ADM-05 / ADM-06 Catalog & Editorial Studio"
        title={`Restaurants (${venues.length})`}
        action={
          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
            <button type="button" className="adm-btn" onClick={load}>
              <RefreshCw size={15} /> Refresh
            </button>
            <button type="button" className="adm-btn adm-btn-primary" onClick={() => openEditor()}>
              <Plus size={15} /> Add Venue
            </button>
          </div>
        }
      />

      {notice && (
        <div className="adm-card adm-pill-success" style={{ marginBottom: 16, width: '100%', justifyContent: 'flex-start' }}>
          <CheckCircle2 size={16} /> {notice}
        </div>
      )}

      {/* KPI Strip */}
      <div className="adm-grid-kpis" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))' }}>
        <AdminStatCard icon={<UtensilsCrossed size={14} />} label="Catalog Venues" value={venues.length} hint="Filtered city scope" />
        <AdminStatCard icon={<CheckCircle2 size={14} color="var(--adm-success)" />} label="Published Live" value={publishedCount} hint="Visible in search & details" hintColor="var(--adm-success)" />
        <AdminStatCard icon={<Star size={14} color="var(--adm-gold)" />} label="Featured & Top 10" value={featuredCount} hint="Homepage & ranking highlights" hintColor="var(--adm-gold)" />
        <AdminStatCard icon={<Sparkles size={14} color="var(--adm-accent)" />} label="AI-Verified Records" value={aiVerifiedCount} hint="Concierge grounded dining" />
      </div>

      {/* Create / Edit Modal */}
      {editing && (
        <div
          onClick={() => setEditing(null)}
          style={{ position: 'fixed', inset: 0, background: 'rgba(8, 17, 23, 0.78)', zIndex: 100, display: 'grid', placeItems: 'center', padding: 20, overflowY: 'auto' }}
        >
          <form
            onSubmit={saveVenue}
            onClick={(e) => e.stopPropagation()}
            className="adm-card"
            style={{ width: '100%', maxWidth: 760, maxHeight: '90vh', overflowY: 'auto', borderColor: 'var(--adm-gold)' }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
              <div>
                <span className="adm-pill adm-pill-gold" style={{ marginBottom: 4 }}>ADM-06 Venue Editor</span>
                <h3 style={{ margin: 0 }}>{editing.isNew ? 'Create New Restaurant' : `Edit ${editing.name}`}</h3>
              </div>
              <button type="button" className="adm-btn adm-btn-sm" onClick={() => setEditing(null)}><X size={14} /></button>
            </div>

            {editing.photoUrl && (
              <div style={{ height: 150, borderRadius: 14, overflow: 'hidden', marginBottom: 14, border: '1px solid var(--adm-border)', background: 'var(--adm-elevated)' }}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={editing.photoUrl} alt="Venue preview" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              </div>
            )}

            <div className="adm-form-grid" style={{ marginBottom: 14 }}>
              <div>
                <label className="adm-field-label">Restaurant Name</label>
                <input className="adm-input" value={editing.name} onChange={(e) => setEditing({ ...editing, name: e.target.value })} required />
              </div>
              <div>
                <label className="adm-field-label">City</label>
                <select className="adm-select" value={editing.cityId} onChange={(e) => setEditing({ ...editing, cityId: e.target.value })}>
                  <option value="mumbai">Mumbai</option>
                  <option value="delhi">Delhi</option>
                  <option value="gurgaon">Gurgaon</option>
                </select>
              </div>
              <div>
                <label className="adm-field-label">Locality / Branch</label>
                <input className="adm-input" value={editing.locality} onChange={(e) => setEditing({ ...editing, locality: e.target.value })} required />
              </div>
              <div>
                <label className="adm-field-label">Street Address</label>
                <input className="adm-input" value={editing.address || ''} onChange={(e) => setEditing({ ...editing, address: e.target.value })} />
              </div>
              <div>
                <label className="adm-field-label">Karan Base Score (0–10)</label>
                <input className="adm-input" type="number" step="0.1" min="0" max="10" value={editing.karanScore} onChange={(e) => setEditing({ ...editing, karanScore: e.target.value })} />
              </div>
              <div>
                <label className="adm-field-label">Approx. Price for Two (₹)</label>
                <input className="adm-input" type="number" min="100" step="50" value={editing.avgPriceForTwo} onChange={(e) => setEditing({ ...editing, avgPriceForTwo: e.target.value })} />
              </div>
              <div>
                <label className="adm-field-label">Visibility Status</label>
                <select className="adm-select" value={editing.status} onChange={(e) => setEditing({ ...editing, status: e.target.value })}>
                  <option value="published">published</option>
                  <option value="draft">draft</option>
                  <option value="archived">archived</option>
                </select>
              </div>
              <div>
                <label className="adm-field-label">Google Maps Link</label>
                <input className="adm-input" value={editing.mapsUrl} onChange={(e) => setEditing({ ...editing, mapsUrl: e.target.value })} required />
              </div>
              <div>
                <label className="adm-field-label">Cuisines (comma separated)</label>
                <input className="adm-input" value={editing.cuisinesText} onChange={(e) => setEditing({ ...editing, cuisinesText: e.target.value })} />
              </div>
              <div>
                <label className="adm-field-label">Dietary Tags (comma separated)</label>
                <input className="adm-input" value={editing.dietaryText} onChange={(e) => setEditing({ ...editing, dietaryText: e.target.value })} />
              </div>
            </div>

            <div style={{ marginBottom: 14 }}>
              <label className="adm-field-label">Primary Photo URL</label>
              <input className="adm-input" value={editing.photoUrl || ''} onChange={(e) => setEditing({ ...editing, photoUrl: e.target.value })} placeholder="https://..." />
            </div>

            <div style={{ marginBottom: 14 }}>
              <label className="adm-field-label">Must-Try Signature Dishes (comma separated)</label>
              <input className="adm-input" value={editing.dishesText || ''} onChange={(e) => setEditing({ ...editing, dishesText: e.target.value })} placeholder="Kejriwal Toast, Crab Sukha..." />
            </div>

            <div style={{ marginBottom: 14 }}>
              <label className="adm-field-label">Karan&apos;s Editorial Review</label>
              <textarea className="adm-textarea" rows={3} value={editing.karanReview || ''} onChange={(e) => setEditing({ ...editing, karanReview: e.target.value })} />
            </div>

            <div style={{ display: 'flex', gap: 18, flexWrap: 'wrap', marginBottom: 18 }}>
              <label style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 13.5 }}>
                <input type="checkbox" checked={Boolean(editing.isFeatured)} onChange={(e) => setEditing({ ...editing, isFeatured: e.target.checked })} /> Featured / Trending
              </label>
              <label style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 13.5 }}>
                <input type="checkbox" checked={Boolean(editing.isRankingEligible)} onChange={(e) => setEditing({ ...editing, isRankingEligible: e.target.checked })} /> Top 10 Ranking Eligible
              </label>
              <label style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 13.5 }}>
                <input type="checkbox" checked={Boolean(editing.isAiVerified)} onChange={(e) => setEditing({ ...editing, isAiVerified: e.target.checked })} /> AI Verified
              </label>
            </div>

            <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end' }}>
              <button className="adm-btn" type="button" onClick={() => setEditing(null)}>Cancel</button>
              <button className="adm-btn adm-btn-primary" type="submit" disabled={saving}>
                {saving ? 'Saving...' : 'Validate & Save Venue'}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Search & Filter Controls */}
      <div className="adm-card" style={{ marginBottom: 20 }}>
        <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginBottom: 12 }}>
          <div style={{ flex: 1, minWidth: 220, position: 'relative' }}>
            <Search size={15} style={{ position: 'absolute', left: 12, top: 12, color: 'var(--adm-muted)' }} />
            <input
              className="adm-input"
              style={{ paddingLeft: 36 }}
              placeholder="Search restaurant, locality, or cuisine..."
              value={q}
              onChange={(e) => {
                setQ(e.target.value);
                setVisibleLimit(24);
              }}
            />
          </div>
          <select className="adm-select" style={{ width: 170 }} value={cityId} onChange={(e) => { setCityId(e.target.value); setVisibleLimit(24); }}>
            <option value="">All Cities</option>
            <option value="mumbai">Mumbai</option>
            <option value="delhi">Delhi</option>
          </select>
          <div className="adm-theme-segmented">
            <button type="button" className={`adm-theme-btn ${viewMode === 'grid' ? 'active' : ''}`} onClick={() => setViewMode('grid')}>
              <LayoutGrid size={13} /> Cards
            </button>
            <button type="button" className={`adm-theme-btn ${viewMode === 'table' ? 'active' : ''}`} onClick={() => setViewMode('table')}>
              <List size={13} /> Table
            </button>
          </div>
        </div>

        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          {([
            ['all', `All (${venues.length})`],
            ['published', `Published (${publishedCount})`],
            ['featured', `Featured (${featuredCount})`],
            ['draft', 'Draft'],
            ['archived', 'Archived']
          ] as const).map(([key, label]) => (
            <button
              key={key}
              type="button"
              className={`adm-btn adm-btn-sm ${statusFilter === key ? 'adm-btn-primary' : ''}`}
              onClick={() => setStatusFilter(key)}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* Grid View or Table View */}
      {viewMode === 'grid' ? (
        <div className="adm-form-grid" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(290px, 1fr))' }}>
          {shown.map((v) => {
            const thumb = v.galleryUrls?.[0] || DEFAULT_CITY_HERO[v.cityId] || DEFAULT_CITY_HERO.mumbai;
            return (
              <div key={v.id} className="adm-card" style={{ padding: 0, overflow: 'hidden', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                <div>
                  <div style={{ position: 'relative', height: 148, background: 'var(--adm-elevated)' }}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={thumb} alt={v.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                    <div
                      style={{
                        position: 'absolute',
                        inset: 0,
                        background: 'linear-gradient(180deg, rgba(11,22,29,0.12) 0%, rgba(11,22,29,0.78) 100%)',
                        padding: 12,
                        display: 'flex',
                        flexDirection: 'column',
                        justifyContent: 'space-between'
                      }}
                    >
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <span className={`adm-pill ${v.status === 'published' ? 'adm-pill-success' : 'adm-pill-warning'}`} style={{ background: 'rgba(11,22,29,0.82)', fontSize: 10.5 }}>
                          {v.status.toUpperCase()}
                        </span>
                        <span className="adm-pill adm-pill-gold" style={{ background: 'rgba(11,22,29,0.85)', fontSize: 11.5 }}>
                          {v.karanScore} ★
                        </span>
                      </div>
                      <div>
                        <div style={{ fontWeight: 800, fontSize: 17, color: '#FFFFFF' }}>{v.name}</div>
                        <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.82)' }}>
                          {v.locality} · <span style={{ textTransform: 'capitalize' }}>{v.cityId}</span>
                          {v.avgPriceForTwo ? ` · ₹${v.avgPriceForTwo} for 2` : ''}
                        </div>
                      </div>
                    </div>
                  </div>

                  <div style={{ padding: 14 }}>
                    <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginBottom: 8 }}>
                      {(v.cuisines || []).slice(0, 2).map((c: string) => (
                        <span key={c} className="adm-pill" style={{ fontSize: 11 }}>{c}</span>
                      ))}
                      {v.isFeatured && <span className="adm-pill adm-pill-gold" style={{ fontSize: 11 }}>Featured</span>}
                      {v.isAiVerified && <span className="adm-pill adm-pill-success" style={{ fontSize: 11 }}>AI Verified</span>}
                    </div>
                    <p style={{ margin: 0, fontSize: 12.5, color: 'var(--adm-muted)', lineHeight: 1.45, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                      {v.karanReview || 'Verified table entry.'}
                    </p>
                    <div style={{ marginTop: 8, fontSize: 12, color: 'var(--adm-ink)' }}>
                      Community: <strong>{v.communityCount > 0 ? `${v.communityAvgStars} ★ (${v.communityCount})` : 'No ratings yet'}</strong>
                    </div>
                  </div>
                </div>

                <div style={{ padding: '10px 14px', borderTop: '1px solid var(--adm-border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
                  {v.mapsUrl ? (
                    <a href={v.mapsUrl} target="_blank" rel="noreferrer" className="adm-btn adm-btn-sm">
                      <ExternalLink size={12} /> Maps
                    </a>
                  ) : <span />}
                  <button type="button" className="adm-btn adm-btn-sm adm-btn-primary" onClick={() => openEditor(v)}>
                    <Edit3 size={12} /> Edit Venue
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="adm-card adm-table-wrap">
          <table className="adm-table">
            <thead>
              <tr>
                <th>Venue & Locality</th>
                <th>City</th>
                <th>Base Score</th>
                <th>Community</th>
                <th>Flags</th>
                <th>Status</th>
                <th>Edit</th>
              </tr>
            </thead>
            <tbody>
              {shown.map((v) => (
                <tr key={v.id}>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                      <span className="adm-avatar" style={{ borderRadius: 10 }}>
                        {v.galleryUrls?.[0] ? (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img src={v.galleryUrls[0]} alt={v.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                        ) : (
                          String(v.name || 'R').slice(0, 1)
                        )}
                      </span>
                      <div>
                        <strong>{v.name}</strong>
                        <div style={{ fontSize: 12, color: 'var(--adm-muted)' }}>{v.locality}</div>
                      </div>
                    </div>
                  </td>
                  <td style={{ textTransform: 'capitalize' }}>{v.cityId}</td>
                  <td><strong>{v.karanScore}</strong> ★</td>
                  <td>{v.communityCount > 0 ? `${v.communityAvgStars}★ (${v.communityCount})` : '—'}</td>
                  <td>
                    <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                      {v.isAiVerified && <span className="adm-pill adm-pill-success"><Sparkles size={11} /> AI</span>}
                      {v.isRankingEligible && <span className="adm-pill adm-pill-gold"><Globe size={11} /> Top10</span>}
                      {v.isFeatured && <span className="adm-pill"><CheckCircle2 size={11} /> Featured</span>}
                    </div>
                  </td>
                  <td><span className={`adm-pill ${v.status === 'published' ? 'adm-pill-success' : 'adm-pill-warning'}`}>{v.status}</span></td>
                  <td>
                    <button type="button" className="adm-btn adm-btn-sm adm-btn-primary" onClick={() => openEditor(v)}><Edit3 size={13} /> Edit</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {filtered.length > shown.length && (
        <div style={{ textAlign: 'center', marginTop: 18 }}>
          <button type="button" className="adm-btn" onClick={() => setVisibleLimit((n) => n + 24)}>
            Load 24 More Restaurants ({filtered.length - shown.length} remaining)
          </button>
        </div>
      )}
    </div>
  );
}
