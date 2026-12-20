'use client';

import { useEffect, useState } from 'react';
import { Users, Crown, MapPin, Sparkles, AlertTriangle, ArrowRight, IndianRupee, Globe } from 'lucide-react';
import { adminFetch } from './adminApi';
import { AdminPageHeader, AdminStatCard } from './AdminUi';

export function AdminOverviewPage({ onNavigate }: { onNavigate: (tab: string) => void }) {
  const [data, setData] = useState<any>(null);
  const [error, setError] = useState('');

  useEffect(() => {
    adminFetch('/admin/overview').then(setData).catch((e) => setError(e.message));
  }, []);

  if (error) return <div className="adm-card adm-pill-danger">{error}</div>;
  if (!data) return <div className="adm-card">Loading business overview...</div>;

  const { kpis, attentionQueue } = data;
  const aiPct = kpis.aiMonthlyBudget > 0 ? (kpis.aiMonthlyUsed / kpis.aiMonthlyBudget) * 100 : 0;

  return (
    <div>
      <AdminPageHeader
        badge="ADM-03 Business Overview"
        title="Executive Operations Pulse"
        action={
          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
            <button className="adm-btn" onClick={() => onNavigate('website')}><Globe size={15} /> Website & Repo</button>
            <button className="adm-btn adm-btn-primary" onClick={() => onNavigate('imports')}>Bulk Import Catalog <ArrowRight size={15} /></button>
          </div>
        }
      />

      <div className="adm-grid-kpis">
        <AdminStatCard icon={<Users size={14} />} label="Total Customer Accounts" value={kpis.totalCustomers} hint="Verified mobile & web members" />
        <AdminStatCard icon={<Crown size={14} color="var(--adm-gold)" />} label="Active Paid Members" value={kpis.activePaidMembers} hint="Server-verified entitlements" hintColor="var(--adm-success)" />
        <AdminStatCard icon={<IndianRupee size={14} />} label="Estimated Monthly Revenue" value={`₹${kpis.estimatedMonthlyRevenueInr.toLocaleString('en-IN')}`} hint={kpis.revenueLabel} />
        <AdminStatCard icon={<MapPin size={14} />} label="Published Coverage" value={`${kpis.publishedVenues} Venues`} hint={`Across ${kpis.publishedCities} live cities (Mumbai & Delhi)`} />
        <AdminStatCard icon={<Sparkles size={14} color="var(--adm-accent)" />} label="Monthly AI Spend vs Cap" value={`₹${kpis.aiMonthlyUsed} / ₹${kpis.aiMonthlyBudget}`} progressPct={aiPct} />
      </div>

      <div className="adm-card">
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16 }}>
          <AlertTriangle size={18} color="var(--adm-warning)" />
          <h3 style={{ margin: 0, fontSize: 16 }}>Items Requiring Operator Attention</h3>
        </div>
        <div className="adm-form-grid">
          <button type="button" onClick={() => onNavigate('moderation')} className="adm-card" style={{ textAlign: 'left', cursor: 'pointer', background: 'var(--adm-elevated)' }}>
            <div className="adm-card-title">Pending Reviews</div>
            <div style={{ fontSize: 22, fontWeight: 700 }}>{attentionQueue.pendingReviews}</div>
            <span style={{ fontSize: 12, color: 'var(--adm-accent)' }}>Review queue →</span>
          </button>
          <button type="button" onClick={() => onNavigate('moderation')} className="adm-card" style={{ textAlign: 'left', cursor: 'pointer', background: 'var(--adm-elevated)' }}>
            <div className="adm-card-title">Open Abuse Reports</div>
            <div style={{ fontSize: 22, fontWeight: 700 }}>{attentionQueue.openReports}</div>
            <span style={{ fontSize: 12, color: 'var(--adm-accent)' }}>Inspect privately →</span>
          </button>
          <button type="button" onClick={() => onNavigate('deletions')} className="adm-card" style={{ textAlign: 'left', cursor: 'pointer', background: 'var(--adm-elevated)' }}>
            <div className="adm-card-title">Deletion Requests</div>
            <div style={{ fontSize: 22, fontWeight: 700 }}>{attentionQueue.pendingDeletions}</div>
            <span style={{ fontSize: 12, color: 'var(--adm-accent)' }}>View workflow →</span>
          </button>
          <button type="button" onClick={() => onNavigate('imports')} className="adm-card" style={{ textAlign: 'left', cursor: 'pointer', background: 'var(--adm-elevated)' }}>
            <div className="adm-card-title">Import Jobs w/ Errors</div>
            <div style={{ fontSize: 22, fontWeight: 700 }}>{attentionQueue.recentImportErrors}</div>
            <span style={{ fontSize: 12, color: 'var(--adm-accent)' }}>Download reports →</span>
          </button>
        </div>
      </div>
    </div>
  );
}
