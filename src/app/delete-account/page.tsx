'use client';

import { useState } from 'react';

const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api';

export default function DeleteAccountPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmText, setConfirmText] = useState('');
  const [status, setStatus] = useState<string>('');
  const [error, setError] = useState<string>('');
  const [loading, setLoading] = useState(false);

  async function handleWebDelete(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    setStatus('');
    setLoading(true);
    try {
      const loginRes = await fetch(`${API_BASE}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });
      const loginData = await loginRes.json();
      if (!loginRes.ok) throw new Error(loginData.message || 'Ownership verification failed.');

      const delRes = await fetch(`${API_BASE}/me/delete-account`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${loginData.token}`
        },
        body: JSON.stringify({ confirmText, source: 'web' })
      });
      const delData = await delRes.json();
      if (!delRes.ok) throw new Error(delData.message || 'Deletion request failed.');

      setStatus(
        `Deletion completed (Request ${delData.deletionRequest.id}). ${delData.storeCancellationWarning}`
      );
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="container" style={{ paddingTop: 40, maxWidth: 640 }}>
      <div className="card">
        <span className="badge">WEB-06 · Standalone Web Deletion (No App Required)</span>
        <h1 className="editorial">Delete Your Account</h1>
        <p style={{ color: 'var(--muted)' }}>
          Verify ownership of your Palate account below to permanently delete your profile, bookmarks, and submitted ratings/reviews.
        </p>
        <div className="card" style={{ background: '#FFF7ED', borderColor: '#FDBA74', marginBottom: 20 }}>
          <strong>Important Billing Notice:</strong> Deleting your app account does <strong>not</strong> cancel an active Apple App Store or Google Play subscription. Cancellation is not required to delete your account, but you should cancel renewals directly in your store settings.
        </div>

        {error && <div className="card" style={{ background: '#FEF2F2', borderColor: '#FCA5A5', color: '#991B1B', marginBottom: 16 }}>{error}</div>}
        {status && <div className="card" style={{ background: '#ECFDF5', borderColor: '#6EE7B7', color: '#065F46', marginBottom: 16 }}>{status}</div>}

        <form onSubmit={handleWebDelete} style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div>
            <label style={{ display: 'block', fontSize: 13, fontWeight: 600, marginBottom: 6 }}>Account Email</label>
            <input className="input" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required placeholder="member@example.com" />
          </div>
          <div>
            <label style={{ display: 'block', fontSize: 13, fontWeight: 600, marginBottom: 6 }}>Account Password (Ownership Verification)</label>
            <input className="input" type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
          </div>
          <div>
            <label style={{ display: 'block', fontSize: 13, fontWeight: 600, marginBottom: 6 }}>Type DELETE to confirm</label>
            <input className="input" value={confirmText} onChange={(e) => setConfirmText(e.target.value)} required placeholder="DELETE" />
          </div>
          <button className="btn btn-primary" type="submit" disabled={loading}>
            {loading ? 'Verifying & Processing...' : 'Verify Ownership & Delete Account'}
          </button>
        </form>
      </div>
    </div>
  );
}
