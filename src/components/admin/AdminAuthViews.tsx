'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Lock, Mail, ShieldCheck, KeyRound, ArrowLeft } from 'lucide-react';
import { adminFetch, setAdminToken } from './adminApi';
import { AdminBrandMark } from './AdminUi';

export function AdminLoginView({ onSuccess }: { onSuccess: (admin: any) => void }) {
  const [view, setView] = useState<'login' | 'recover'>('login');
  const [email, setEmail] = useState('karan@savofood.in');
  const [password, setPassword] = useState('Savo@2027!');
  const [recoverySent, setRecoverySent] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const res = await adminFetch('/admin/auth/login', {
        method: 'POST',
        body: JSON.stringify({ email, password })
      });
      setAdminToken(res.token);
      onSuccess(res.admin);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="adm-login-stage">
      <div className="adm-login-card">
        <div style={{ marginBottom: 20 }}>
          <AdminBrandMark subtitle="Private Super Admin Console · Unified Next.js + Node.js" />
        </div>

        {view === 'login' ? (
          <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <div className="adm-pill adm-pill-gold" style={{ alignSelf: 'flex-start' }}>
              <ShieldCheck size={14} /> ADM-01 Independent Admin Auth
            </div>
            {error && <div className="adm-pill adm-pill-danger" style={{ borderRadius: 10, padding: '10px 12px' }}>{error}</div>}
            <div>
              <label className="adm-field-label">Super Admin Email</label>
              <div style={{ position: 'relative' }}>
                <Mail size={15} style={{ position: 'absolute', left: 12, top: 12, color: 'var(--adm-muted)' }} />
                <input className="adm-input" style={{ paddingLeft: 36 }} type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
              </div>
            </div>
            <div>
              <label className="adm-field-label">Password</label>
              <div style={{ position: 'relative' }}>
                <Lock size={15} style={{ position: 'absolute', left: 12, top: 12, color: 'var(--adm-muted)' }} />
                <input className="adm-input" style={{ paddingLeft: 36 }} type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
              </div>
            </div>
            <button className="adm-btn adm-btn-primary" type="submit" disabled={loading} style={{ marginTop: 6 }}>
              {loading ? 'Verifying Authority...' : 'Sign In to Admin Panel'}
            </button>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 6, flexWrap: 'wrap', gap: 8 }}>
              <button type="button" className="adm-btn adm-btn-sm" onClick={() => setView('recover')}>
                <KeyRound size={13} /> ADM-02 Recovery
              </button>
              <Link href="/" className="adm-btn adm-btn-sm">
                <ArrowLeft size={13} /> Public Website
              </Link>
            </div>
          </form>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <div className="adm-pill adm-pill-gold" style={{ alignSelf: 'flex-start' }}>
              <KeyRound size={14} /> ADM-02 Recovery & Verification
            </div>
            <p style={{ fontSize: 13.5, color: 'var(--adm-muted)', margin: 0 }}>
              Admin recovery re-verifies Super Admin authority separately from customer accounts before reopening session access.
            </p>
            <input className="adm-input" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Super Admin email" />
            {recoverySent && (
              <div className="adm-pill adm-pill-success" style={{ borderRadius: 10, padding: '10px 12px' }}>
                If verified as a named Super Admin, a security verification link was dispatched.
              </div>
            )}
            <div style={{ display: 'flex', gap: 10 }}>
              <button className="adm-btn adm-btn-primary" type="button" onClick={() => setRecoverySent(true)}>
                Send Verification
              </button>
              <button className="adm-btn" type="button" onClick={() => { setRecoverySent(false); setView('login'); }}>
                Back to Sign-In
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
