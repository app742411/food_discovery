'use client';

import { useCallback, useEffect, useState } from 'react';
import {
  Users, Crown, MapPin, Sparkles, AlertTriangle, ArrowRight, IndianRupee, Globe,
  UserPlus, Activity, CreditCard, Award, MessageSquareWarning, Bookmark, RefreshCw, ShieldCheck,
  TrendingUp, BarChart3
} from 'lucide-react';
import { adminFetch } from './adminApi';
import { AdminPageHeader, AdminStatCard } from './AdminUi';
import { RevenueTrendChart, UserGrowthBarChart, MembershipDonutChart } from './AdminCharts';

function formatInr(amount: number): string {
  return `₹${Number(amount || 0).toLocaleString('en-IN', { maximumFractionDigits: 2 })}`;
}

function providerLabel(provider: string): string {
  switch (provider) {
    case 'apple_iap':
      return 'Apple IAP';
    case 'google_play':
      return 'Google Play';
    case 'razorpay':
      return 'Razorpay';
    default:
      return provider;
  }
}

export function AdminOverviewPage({ onNavigate }: { onNavigate: (tab: string) => void }) {
  const [data, setData] = useState<any>(null);
  const [error, setError] = useState('');
  const [refreshing, setRefreshing] = useState(false);

  const load = useCallback(async () => {
    setRefreshing(true);
    try {
      const res = await adminFetch('/admin/overview');
      setData(res);
      setError('');
    } catch (e: any) {
      setError(e?.message || 'Failed to load business overview.');
    } finally {
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  if (error) return <div className="adm-card adm-pill-danger">{error}</div>;
  if (!data) return <div className="adm-card">Loading executive dashboard...</div>;

  const { kpis, earningsBreakdown, userPulse, featurePulse, analyticsSeries, attentionQueue } = data;
  const aiPct = kpis.aiMonthlyBudget > 0 ? (kpis.aiMonthlyUsed / kpis.aiMonthlyBudget) * 100 : 0;

  return (
    <div>
      <AdminPageHeader
        badge="ADM-03 Business Overview"
        title="Executive Operations Pulse"
        action={
          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
            <button type="button" className="adm-btn" onClick={load} disabled={refreshing}>
              <RefreshCw size={15} /> {refreshing ? 'Syncing...' : 'Refresh Live'}
            </button>
            <button type="button" className="adm-btn" onClick={() => onNavigate('website')}>
              <Globe size={15} /> Website & Repo
            </button>
            <button type="button" className="adm-btn adm-btn-primary" onClick={() => onNavigate('imports')}>
              Bulk Import Catalog <ArrowRight size={15} />
            </button>
          </div>
        }
      />

      {/* Row 1: Symmetrical 3 x 2 Executive KPI Strip */}
      <div className="adm-grid-kpis">
        <AdminStatCard
          icon={<Users size={14} />}
          label="Active & Total Users"
          value={`${kpis.activeUsers ?? kpis.totalCustomers} / ${kpis.totalCustomers}`}
          hint={`+${kpis.newUsers7d ?? 0} new in 7d · +${kpis.newUsersToday ?? 0} today`}
          hintColor="var(--adm-success)"
        />
        <AdminStatCard
          icon={<Crown size={14} color="var(--adm-gold)" />}
          label="Paid Premium Members"
          value={kpis.activePaidMembers}
          hint={`${kpis.premiumConversionPct ?? 0}% paid conversion · ${kpis.freeUsers ?? 0} free`}
          hintColor="var(--adm-gold)"
        />
        <AdminStatCard
          icon={<IndianRupee size={14} color="var(--adm-accent)" />}
          label="Membership Earnings"
          value={formatInr(kpis.totalMembershipEarningsInr ?? kpis.estimatedMonthlyRevenueInr)}
          hint={`MRR ${formatInr(kpis.estimatedMonthlyRevenueInr)} · ARR ${formatInr(kpis.estimatedAnnualRunRateInr ?? kpis.estimatedMonthlyRevenueInr * 12)}`}
          hintColor="var(--adm-success)"
        />
        <AdminStatCard
          icon={<MapPin size={14} />}
          label="Published Coverage"
          value={`${kpis.publishedVenues} Venues`}
          hint={`${kpis.publishedCities} live cities (Mumbai & Delhi) · Gurgaon soon`}
        />
        <AdminStatCard
          icon={<Sparkles size={14} color="var(--adm-accent)" />}
          label="AI Spend & Requests"
          value={`${formatInr(kpis.aiMonthlyUsed)} / ${formatInr(kpis.aiMonthlyBudget)}`}
          hint={`${kpis.aiRequestsTotal ?? 0} concierge requests logged`}
          progressPct={aiPct}
        />
        <AdminStatCard
          icon={<Bookmark size={14} color="var(--adm-gold)" />}
          label="Diner Engagement"
          value={`${kpis.approvedReviews ?? 0} Reviews`}
          hint={`${kpis.totalBookmarks ?? 0} saved table bookmarks`}
        />
      </div>

      {/* Row 2: Visual Charts — Revenue Trend & User Growth */}
      <div className="adm-grid-2">
        <div className="adm-card">
          <div className="adm-section-head">
            <h3><TrendingUp size={18} color="var(--adm-accent)" /> Membership Earnings & MRR Trend</h3>
            <span className="adm-pill adm-pill-success">ARR {formatInr(kpis.estimatedAnnualRunRateInr)}</span>
          </div>
          <RevenueTrendChart points={analyticsSeries?.revenueTrend || []} />
        </div>

        <div className="adm-card">
          <div className="adm-section-head">
            <h3><BarChart3 size={18} color="var(--adm-success)" /> Active vs. New User Growth</h3>
            <span className="adm-pill adm-pill-gold">+{kpis.newUsers7d ?? 0} this week</span>
          </div>
          <UserGrowthBarChart points={analyticsSeries?.userGrowth || []} />
        </div>
      </div>

      {/* Row 3: Membership Revenue Channels & Recent Payments */}
      <div className="adm-grid-2">
        <div className="adm-card">
          <div className="adm-section-head">
            <h3><CreditCard size={18} color="var(--adm-gold)" /> Revenue Mix & Plan Distribution</h3>
            <button type="button" className="adm-btn adm-btn-sm" onClick={() => onNavigate('subscriptions')}>
              Subscriptions <ArrowRight size={13} />
            </button>
          </div>

          <div style={{ marginBottom: 18, paddingBottom: 16, borderBottom: '1px solid var(--adm-border)' }}>
            <MembershipDonutChart
              paidUsers={userPulse?.paidUsers ?? kpis.activePaidMembers}
              freeUsers={userPulse?.freeUsers ?? kpis.freeUsers ?? 0}
              conversionPct={kpis.premiumConversionPct ?? 0}
            />
          </div>

          <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--adm-muted)', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 10 }}>
            By Subscription Plan
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginBottom: 16 }}>
            {(earningsBreakdown?.byPlan || []).map((plan: any) => (
              <div key={plan.id}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13.5, gap: 8 }}>
                  <span>
                    <strong>{plan.name}</strong> <span style={{ color: 'var(--adm-muted)' }}>({formatInr(plan.priceInr)} / {plan.interval})</span>
                  </span>
                  <span style={{ fontWeight: 700 }}>
                    {formatInr(plan.totalEarningsInr)} <span style={{ color: 'var(--adm-muted)', fontWeight: 500 }}>({plan.activeSubscribers} active)</span>
                  </span>
                </div>
                <div className="adm-bar-track">
                  <div className="adm-bar-fill" style={{ width: `${Math.max(4, plan.sharePct)}%` }} />
                </div>
              </div>
            ))}
          </div>

          <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--adm-muted)', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 10 }}>
            By Payment Provider
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {(earningsBreakdown?.byProvider || []).map((prov: any) => (
              <div key={prov.provider}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13 }}>
                  <span>{prov.label}</span>
                  <span>
                    <strong>{formatInr(prov.totalEarningsInr)}</strong>{' '}
                    <span style={{ color: 'var(--adm-muted)' }}>({prov.activeSubscribers} subs · {prov.sharePct}%)</span>
                  </span>
                </div>
                <div className="adm-bar-track">
                  <div className="adm-bar-fill" style={{ width: `${Math.max(prov.totalEarningsInr > 0 ? 6 : 0, prov.sharePct)}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="adm-card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
          <div>
            <div className="adm-section-head">
              <h3><IndianRupee size={18} color="var(--adm-accent)" /> Recent Membership Payments</h3>
              <span className="adm-pill adm-pill-success">Server Verified</span>
            </div>
            <div className="adm-table-wrap">
              <table className="adm-table">
                <thead>
                  <tr>
                    <th>Member</th>
                    <th>Plan</th>
                    <th>Channel</th>
                    <th>Amount</th>
                    <th>Date</th>
                  </tr>
                </thead>
                <tbody>
                  {(earningsBreakdown?.recentPayments || []).map((tx: any) => (
                    <tr key={tx.id}>
                      <td>
                        <div style={{ fontWeight: 700 }}>{tx.accountName}</div>
                        <div style={{ fontSize: 11.5, color: 'var(--adm-muted)' }}>{tx.accountEmail}</div>
                      </td>
                      <td>{tx.planName}</td>
                      <td><span className="adm-pill">{providerLabel(tx.provider)}</span></td>
                      <td style={{ fontWeight: 700, color: 'var(--adm-success)' }}>{formatInr(tx.amountInr)}</td>
                      <td style={{ fontSize: 12, color: 'var(--adm-muted)' }}>{String(tx.processedAt || '').slice(0, 10)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="adm-mini-grid" style={{ marginTop: 16 }}>
            <div className="adm-mini-stat">
              <div style={{ fontSize: 11.5, color: 'var(--adm-muted)' }}>Gross Verified Earnings</div>
              <div style={{ fontSize: 19, fontWeight: 700, marginTop: 2 }}>{formatInr(kpis.totalMembershipEarningsInr)}</div>
            </div>
            <div className="adm-mini-stat">
              <div style={{ fontSize: 11.5, color: 'var(--adm-muted)' }}>Auto-Renew Active</div>
              <div style={{ fontSize: 19, fontWeight: 700, marginTop: 2, color: 'var(--adm-success)' }}>
                {earningsBreakdown?.autoRenewCount ?? kpis.activePaidMembers}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Row 4: User Lifecycle & New/Active Members */}
      <div className="adm-grid-2">
        <div className="adm-card">
          <div className="adm-section-head">
            <h3><UserPlus size={18} color="var(--adm-accent)" /> User Lifecycle & Activity</h3>
            <button type="button" className="adm-btn adm-btn-sm" onClick={() => onNavigate('users')}>
              All Users <ArrowRight size={13} />
            </button>
          </div>

          <div className="adm-mini-grid">
            <div className="adm-mini-stat">
              <div style={{ fontSize: 11.5, color: 'var(--adm-muted)' }}>Active Users</div>
              <div style={{ fontSize: 22, fontWeight: 700, color: 'var(--adm-success)' }}>{userPulse?.activeUsers ?? 0}</div>
              <div style={{ fontSize: 11, color: 'var(--adm-muted)' }}>Standing accounts</div>
            </div>
            <div className="adm-mini-stat">
              <div style={{ fontSize: 11.5, color: 'var(--adm-muted)' }}>New Today</div>
              <div style={{ fontSize: 22, fontWeight: 700, color: 'var(--adm-accent)' }}>{userPulse?.newUsersToday ?? 0}</div>
              <div style={{ fontSize: 11, color: 'var(--adm-muted)' }}>Last 24 hours</div>
            </div>
            <div className="adm-mini-stat">
              <div style={{ fontSize: 11.5, color: 'var(--adm-muted)' }}>New (7 Days)</div>
              <div style={{ fontSize: 22, fontWeight: 700 }}>{userPulse?.newUsers7d ?? 0}</div>
              <div style={{ fontSize: 11, color: 'var(--adm-muted)' }}>Weekly signups</div>
            </div>
            <div className="adm-mini-stat">
              <div style={{ fontSize: 11.5, color: 'var(--adm-muted)' }}>New (30 Days)</div>
              <div style={{ fontSize: 22, fontWeight: 700 }}>{userPulse?.newUsers30d ?? 0}</div>
              <div style={{ fontSize: 11, color: 'var(--adm-muted)' }}>Monthly signups</div>
            </div>
            <div className="adm-mini-stat">
              <div style={{ fontSize: 11.5, color: 'var(--adm-muted)' }}>Verified Contacts</div>
              <div style={{ fontSize: 22, fontWeight: 700 }}>{userPulse?.verifiedContactUsers ?? 0}</div>
              <div style={{ fontSize: 11, color: 'var(--adm-muted)' }}>Email or Phone</div>
            </div>
            <div className="adm-mini-stat">
              <div style={{ fontSize: 11.5, color: 'var(--adm-muted)' }}>AI Opt-In / Suspended</div>
              <div style={{ fontSize: 22, fontWeight: 700 }}>{userPulse?.aiConsentedUsers ?? 0} / {userPulse?.suspendedUsers ?? 0}</div>
              <div style={{ fontSize: 11, color: 'var(--adm-muted)' }}>Deleted: {userPulse?.deletedUsers ?? 0}</div>
            </div>
          </div>
        </div>

        <div className="adm-card">
          <div className="adm-section-head">
            <h3><Activity size={18} color="var(--adm-gold)" /> New & Active Members</h3>
            <span className="adm-pill adm-pill-gold">Latest Signups</span>
          </div>
          <div className="adm-table-wrap">
            <table className="adm-table">
              <thead>
                <tr>
                  <th>Member</th>
                  <th>Tier</th>
                  <th>Status</th>
                  <th>Joined</th>
                </tr>
              </thead>
              <tbody>
                {(userPulse?.recentUsers || []).map((u: any) => (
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
                          <div style={{ fontSize: 11.5, color: 'var(--adm-muted)' }}>{u.email}</div>
                        </div>
                      </div>
                    </td>
                    <td>
                      <span className={`adm-pill ${u.tier === 'premium' ? 'adm-pill-gold' : ''}`}>
                        {u.tier === 'premium' ? 'PREMIUM' : 'FREE'}
                      </span>
                    </td>
                    <td>
                      <span className={`adm-pill ${u.status === 'active' ? 'adm-pill-success' : 'adm-pill-danger'}`}>
                        {u.status}
                      </span>
                    </td>
                    <td style={{ fontSize: 12, color: 'var(--adm-muted)' }}>{String(u.createdAt || '').slice(0, 10)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Row 5: Platform Features & City Coverage */}
      <div className="adm-card" style={{ marginBottom: 24 }}>
        <div className="adm-section-head">
          <h3><ShieldCheck size={18} color="var(--adm-success)" /> Platform Features & City Coverage</h3>
          <span style={{ fontSize: 12.5, color: 'var(--adm-muted)' }}>Live status across every V1 module</span>
        </div>

        <div className="adm-form-grid">
          <button type="button" onClick={() => onNavigate('rankings')} className="adm-feature-card">
            <div className="adm-card-title"><Award size={15} color="var(--adm-gold)" /> Top 10 Ranking Engine</div>
            <div style={{ fontSize: 20, fontWeight: 700 }}>{featurePulse?.editorialWeight ?? 70}% / {featurePulse?.communityWeight ?? 30}%</div>
            <span style={{ fontSize: 12, color: 'var(--adm-muted)' }}>
              Min threshold: {featurePulse?.minRatingThreshold ?? 5} ratings · {featurePulse?.rankingOverridesCount ?? 0} overrides
            </span>
          </button>

          <button type="button" onClick={() => onNavigate('cities')} className="adm-feature-card">
            <div className="adm-card-title"><MapPin size={15} color="var(--adm-accent)" /> City Coverage</div>
            <div style={{ fontSize: 20, fontWeight: 700 }}>{(featurePulse?.cities || []).length} Cities Configured</div>
            <span style={{ fontSize: 12, color: 'var(--adm-muted)' }}>
              {(featurePulse?.cities || []).map((c: any) => `${c.name}: ${c.status === 'upcoming' ? 'Upcoming' : `${c.venueCount}`}`).join(' · ')}
            </span>
          </button>

          <button type="button" onClick={() => onNavigate('moderation')} className="adm-feature-card">
            <div className="adm-card-title"><MessageSquareWarning size={15} color="var(--adm-success)" /> Reviews & Moderation</div>
            <div style={{ fontSize: 20, fontWeight: 700 }}>{featurePulse?.totalReviews ?? 0} Total Reviews</div>
            <span style={{ fontSize: 12, color: 'var(--adm-muted)' }}>
              {featurePulse?.approvedReviews ?? 0} approved · {attentionQueue.pendingReviews} pending · {featurePulse?.hiddenReviews ?? 0} hidden
            </span>
          </button>

          <button type="button" onClick={() => onNavigate('ai')} className="adm-feature-card">
            <div className="adm-card-title"><Sparkles size={15} color="var(--adm-accent)" /> AI Food Concierge</div>
            <div style={{ fontSize: 20, fontWeight: 700 }}>{featurePulse?.aiModelName ?? 'gemini-2.5-flash'}</div>
            <span style={{ fontSize: 12, color: 'var(--adm-muted)' }}>
              Limits: {featurePulse?.aiDailyLimit ?? 15}/day · {featurePulse?.aiMonthlyLimit ?? 150}/month per member
            </span>
          </button>
        </div>
      </div>

      {/* Row 6: Items Requiring Operator Attention */}
      <div className="adm-card">
        <div className="adm-section-head">
          <h3><AlertTriangle size={18} color="var(--adm-warning)" /> Items Requiring Operator Attention</h3>
        </div>
        <div className="adm-form-grid">
          <button type="button" onClick={() => onNavigate('moderation')} className="adm-feature-card">
            <div className="adm-card-title">Pending Reviews</div>
            <div style={{ fontSize: 22, fontWeight: 700 }}>{attentionQueue.pendingReviews}</div>
            <span style={{ fontSize: 12, color: 'var(--adm-accent)' }}>Review queue →</span>
          </button>
          <button type="button" onClick={() => onNavigate('moderation')} className="adm-feature-card">
            <div className="adm-card-title">Open Abuse Reports</div>
            <div style={{ fontSize: 22, fontWeight: 700 }}>{attentionQueue.openReports}</div>
            <span style={{ fontSize: 12, color: 'var(--adm-accent)' }}>Inspect privately →</span>
          </button>
          <button type="button" onClick={() => onNavigate('deletions')} className="adm-feature-card">
            <div className="adm-card-title">Deletion Requests</div>
            <div style={{ fontSize: 22, fontWeight: 700 }}>{attentionQueue.pendingDeletions}</div>
            <span style={{ fontSize: 12, color: 'var(--adm-accent)' }}>View workflow →</span>
          </button>
          <button type="button" onClick={() => onNavigate('imports')} className="adm-feature-card">
            <div className="adm-card-title">Import Jobs w/ Errors</div>
            <div style={{ fontSize: 22, fontWeight: 700 }}>{attentionQueue.recentImportErrors}</div>
            <span style={{ fontSize: 12, color: 'var(--adm-accent)' }}>Download reports →</span>
          </button>
        </div>
      </div>
    </div>
  );
}
