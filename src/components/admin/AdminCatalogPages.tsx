'use client';

import React, { useEffect, useState } from 'react';
import { Plus, Search, Edit3, CheckCircle2, Globe, Sparkles } from 'lucide-react';
import { adminFetch } from './adminApi';

export function AdminCitiesPage() {
  const [cities, setCities] = useState<any[]>([]);
  const [newName, setNewName] = useState('');
  const [newStatus, setNewStatus] = useState('upcoming');
  const [teaserCopy, setTeaserCopy] = useState('');
  const [confirmCity, setConfirmCity] = useState<{ city: any; nextStatus: string } | null>(null);

  const load = () => adminFetch('/admin/cities').then((d) => setCities(d.cities));
  useEffect(() => { load(); }, []);

  async function handleCreate(e: React.FormEvent) {
    e.preventDefault();
    await adminFetch('/admin/cities', {
      method: 'POST',
      body: JSON.stringify({ name: newName, status: newStatus, teaserCopy })
    });
    setNewName('');
    setTeaserCopy('');
    load();
  }

  async function confirmStatusChange() {
    if (!confirmCity) return;
    await adminFetch(`/admin/cities/${confirmCity.city.id}`, {
      method: 'PATCH',
      body: JSON.stringify({ status: confirmCity.nextStatus })
    });
    setConfirmCity(null);
    load();
  }

  return (
    <div>
      <span className="adm-pill adm-pill-gold" style={{ marginBottom: 8 }}>ADM-04 Cities & Teasers</span>
      <h2 className="editorial" style={{ margin: '0 0 20px', fontSize: 26 }}>City Visibility & Launch Controls</h2>

      {confirmCity && (
        <div className="adm-card" style={{ borderColor: 'var(--adm-warning)', marginBottom: 20 }}>
          <strong>Preview Visibility Impact:</strong> Changing <b>{confirmCity.city.name}</b> from{' '}
          <code>{confirmCity.city.status}</code> to <code>{confirmCity.nextStatus}</code> affects{' '}
          <b>{confirmCity.city.affectedVenueCount}</b> catalog venues. Confirm change?
          <div style={{ display: 'flex', gap: 10, marginTop: 12 }}>
            <button className="adm-btn adm-btn-primary adm-btn-sm" onClick={confirmStatusChange}>Confirm Visibility Change</button>
            <button className="adm-btn adm-btn-sm" onClick={() => setConfirmCity(null)}>Cancel</button>
          </div>
        </div>
      )}

      <div className="adm-card" style={{ marginBottom: 20 }}>
        <h3 style={{ marginTop: 0, fontSize: 15 }}>Add New City or Upcoming Teaser</h3>
        <form onSubmit={handleCreate} className="adm-form-grid">
          <input className="adm-input" placeholder="City name (e.g., Bangalore)" value={newName} onChange={(e) => setNewName(e.target.value)} required />
          <select className="adm-select" value={newStatus} onChange={(e) => setNewStatus(e.target.value)}>
            <option value="upcoming">Upcoming (Teaser Only)</option>
            <option value="draft">Draft (Hidden)</option>
            <option value="published">Published (Live)</option>
          </select>
          <input className="adm-input" placeholder="Approved teaser copy" value={teaserCopy} onChange={(e) => setTeaserCopy(e.target.value)} />
          <button className="adm-btn adm-btn-primary" type="submit"><Plus size={15} /> Add City</button>
        </form>
      </div>

      <div className="adm-card adm-table-wrap">
        <table className="adm-table">
          <thead>
            <tr>
              <th>City</th>
              <th>Status</th>
              <th>Affected Venues</th>
              <th>Teaser / Description</th>
              <th>Change Status</th>
            </tr>
          </thead>
          <tbody>
            {cities.map((c) => (
              <tr key={c.id}>
                <td><strong>{c.name}</strong><div style={{ fontSize: 11, color: 'var(--adm-muted)' }}>{c.id}</div></td>
                <td>
                  <span className={`adm-pill ${c.status === 'published' ? 'adm-pill-success' : c.status === 'upcoming' ? 'adm-pill-warning' : ''}`}>
                    {c.status}
                  </span>
                </td>
                <td>{c.affectedVenueCount}</td>
                <td style={{ maxWidth: 360, color: 'var(--adm-muted)' }}>{c.teaserCopy}</td>
                <td>
                  <select className="adm-select" value={c.status} onChange={(e) => setConfirmCity({ city: c, nextStatus: e.target.value })}>
                    <option value="published">published</option>
                    <option value="upcoming">upcoming</option>
                    <option value="draft">draft</option>
                    <option value="archived">archived</option>
                  </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function AdminRestaurantsPage() {
  const [venues, setVenues] = useState<any[]>([]);
  const [q, setQ] = useState('');
  const [cityId, setCityId] = useState('');
  const [editing, setEditing] = useState<any>(null);

  const load = () => {
    const params = new URLSearchParams();
    if (q) params.set('q', q);
    if (cityId) params.set('cityId', cityId);
    adminFetch(`/admin/venues?${params.toString()}`).then((d) => setVenues(d.venues));
  };
  useEffect(() => { load(); }, [cityId]);

  async function saveVenue(e: React.FormEvent) {
    e.preventDefault();
    const payload = {
      ...editing,
      karanScore: Number(editing.karanScore),
      cuisines: typeof editing.cuisinesText === 'string' ? editing.cuisinesText.split(',').map((s: string) => s.trim()).filter(Boolean) : editing.cuisines,
      dietaryTags: typeof editing.dietaryText === 'string' ? editing.dietaryText.split(',').map((s: string) => s.trim()).filter(Boolean) : editing.dietaryTags
    };
    if (editing.isNew) {
      await adminFetch('/admin/venues', { method: 'POST', body: JSON.stringify(payload) });
    } else {
      await adminFetch(`/admin/venues/${editing.id}`, { method: 'PATCH', body: JSON.stringify(payload) });
    }
    setEditing(null);
    load();
  }

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 18, flexWrap: 'wrap', gap: 10 }}>
        <div>
          <span className="adm-pill adm-pill-gold" style={{ marginBottom: 8 }}>ADM-05 / ADM-06 Catalog Editor</span>
          <h2 className="editorial" style={{ margin: 0, fontSize: 26 }}>Restaurants ({venues.length})</h2>
        </div>
        <button
          className="adm-btn adm-btn-primary"
          onClick={() =>
            setEditing({
              isNew: true,
              name: '',
              cityId: 'mumbai',
              locality: '',
              address: '',
              mapsUrl: 'https://maps.google.com/?q=',
              karanScore: 8.8,
              karanReview: '',
              cuisinesText: 'Modern Indian',
              dietaryText: 'Vegetarian Friendly',
              isFeatured: false,
              isRankingEligible: true,
              isAiVerified: true,
              status: 'published'
            })
          }
        >
          <Plus size={15} /> Add Venue
        </button>
      </div>

      {editing && (
        <form onSubmit={saveVenue} className="adm-card" style={{ marginBottom: 20, borderColor: 'var(--adm-gold)' }}>
          <h3 style={{ marginTop: 0 }}>{editing.isNew ? 'Create New Venue' : `Edit ${editing.name}`}</h3>
          <div className="adm-form-grid" style={{ marginBottom: 14 }}>
            <div>
              <label className="adm-field-label">Name</label>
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
              <label className="adm-field-label">Karan Base Score (0–10)</label>
              <input className="adm-input" type="number" step="0.1" min="0" max="10" value={editing.karanScore} onChange={(e) => setEditing({ ...editing, karanScore: e.target.value })} />
            </div>
            <div>
              <label className="adm-field-label">Google Maps Link</label>
              <input className="adm-input" value={editing.mapsUrl} onChange={(e) => setEditing({ ...editing, mapsUrl: e.target.value })} required />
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
              <label className="adm-field-label">Cuisines (comma separated)</label>
              <input className="adm-input" value={editing.cuisinesText ?? editing.cuisines?.join(', ')} onChange={(e) => setEditing({ ...editing, cuisinesText: e.target.value })} />
            </div>
            <div>
              <label className="adm-field-label">Dietary Tags (comma separated)</label>
              <input className="adm-input" value={editing.dietaryText ?? editing.dietaryTags?.join(', ')} onChange={(e) => setEditing({ ...editing, dietaryText: e.target.value })} />
            </div>
          </div>
          <div style={{ marginBottom: 14 }}>
            <label className="adm-field-label">Karan's Editorial Review</label>
            <textarea className="adm-textarea" rows={3} value={editing.karanReview} onChange={(e) => setEditing({ ...editing, karanReview: e.target.value })} />
          </div>
          <div style={{ display: 'flex', gap: 18, flexWrap: 'wrap', marginBottom: 16 }}>
            <label><input type="checkbox" checked={editing.isFeatured} onChange={(e) => setEditing({ ...editing, isFeatured: e.target.checked })} /> Featured / Trending</label>
            <label><input type="checkbox" checked={editing.isRankingEligible} onChange={(e) => setEditing({ ...editing, isRankingEligible: e.target.checked })} /> Top 10 Ranking Eligible</label>
            <label><input type="checkbox" checked={editing.isAiVerified} onChange={(e) => setEditing({ ...editing, isAiVerified: e.target.checked })} /> AI Verified (Concierge Grounding)</label>
          </div>
          <div style={{ display: 'flex', gap: 10 }}>
            <button className="adm-btn adm-btn-primary" type="submit">Validate & Save Venue</button>
            <button className="adm-btn" type="button" onClick={() => setEditing(null)}>Cancel</button>
          </div>
        </form>
      )}

      <div className="adm-card" style={{ marginBottom: 16, display: 'flex', gap: 12, flexWrap: 'wrap' }}>
        <div style={{ flex: 1, minWidth: 220, position: 'relative' }}>
          <Search size={15} style={{ position: 'absolute', left: 12, top: 12, color: 'var(--adm-muted)' }} />
          <input className="adm-input" style={{ paddingLeft: 36 }} placeholder="Search venue or locality..." value={q} onChange={(e) => setQ(e.target.value)} />
        </div>
        <select className="adm-select" style={{ width: 180 }} value={cityId} onChange={(e) => setCityId(e.target.value)}>
          <option value="">All Cities</option>
          <option value="mumbai">Mumbai</option>
          <option value="delhi">Delhi</option>
        </select>
        <button className="adm-btn" onClick={load}>Filter</button>
      </div>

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
            {venues.slice(0, 80).map((v) => (
              <tr key={v.id}>
                <td>
                  <strong>{v.name}</strong>
                  <div style={{ fontSize: 12, color: 'var(--adm-muted)' }}>{v.locality}</div>
                </td>
                <td style={{ textTransform: 'capitalize' }}>{v.cityId}</td>
                <td>{v.karanScore}</td>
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
                  <button className="adm-btn adm-btn-sm" onClick={() => setEditing(v)}><Edit3 size={13} /> Edit</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
