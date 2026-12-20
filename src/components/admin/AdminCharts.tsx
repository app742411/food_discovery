'use client';

import React, { useState } from 'react';

export interface RevenuePoint {
  label: string;
  earningsInr: number;
  mrrInr: number;
  paidMembers: number;
}

export interface UserGrowthPoint {
  label: string;
  activeUsers: number;
  newUsers: number;
}

export function RevenueTrendChart({ points }: { points: RevenuePoint[] }) {
  const [hoveredIdx, setHoveredIdx] = useState<number>(Math.max(0, points.length - 1));
  if (!points || points.length === 0) return null;

  const w = 480;
  const h = 190;
  const padX = 34;
  const padTop = 20;
  const padBottom = 30;
  const plotW = w - padX * 2;
  const plotH = h - padTop - padBottom;

  const maxVal = Math.max(100, ...points.map((p) => p.earningsInr)) * 1.15;
  const coords = points.map((p, i) => {
    const x = padX + (points.length === 1 ? plotW / 2 : (i / (points.length - 1)) * plotW);
    const y = padTop + plotH - (p.earningsInr / maxVal) * plotH;
    const mrrY = padTop + plotH - (p.mrrInr / maxVal) * plotH;
    return { x, y, mrrY, ...p };
  });

  const linePath = coords.map((pt, i) => `${i === 0 ? 'M' : 'L'} ${pt.x.toFixed(1)} ${pt.y.toFixed(1)}`).join(' ');
  const mrrPath = coords.map((pt, i) => `${i === 0 ? 'M' : 'L'} ${pt.x.toFixed(1)} ${pt.mrrY.toFixed(1)}`).join(' ');
  const areaPath = `${linePath} L ${coords[coords.length - 1].x.toFixed(1)} ${(padTop + plotH).toFixed(1)} L ${coords[0].x.toFixed(1)} ${(padTop + plotH).toFixed(1)} Z`;

  const activePt = coords[Math.min(hoveredIdx, coords.length - 1)];

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10, gap: 10, flexWrap: 'wrap' }}>
        <div style={{ display: 'flex', gap: 14, fontSize: 12, color: 'var(--adm-muted)' }}>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
            <span style={{ width: 10, height: 10, borderRadius: 99, background: '#F47B38' }} />
            Gross Earnings
          </span>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
            <span style={{ width: 10, height: 10, borderRadius: 99, background: '#D4AF63' }} />
            MRR Run Rate
          </span>
        </div>
        <div className="adm-pill adm-pill-gold" style={{ fontSize: 11.5 }}>
          {activePt.label}: ₹{activePt.earningsInr.toLocaleString('en-IN')} · MRR ₹{activePt.mrrInr.toLocaleString('en-IN')}
        </div>
      </div>

      <svg viewBox={`0 0 ${w} ${h}`} style={{ width: '100%', height: 'auto', display: 'block', overflow: 'visible' }}>
        <defs>
          <linearGradient id="admEarnGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#F47B38" stopOpacity="0.34" />
            <stop offset="100%" stopColor="#F47B38" stopOpacity="0.02" />
          </linearGradient>
        </defs>

        {[0.25, 0.5, 0.75, 1].map((t) => {
          const gy = padTop + plotH * (1 - t);
          return (
            <line
              key={t}
              x1={padX}
              x2={w - padX}
              y1={gy}
              y2={gy}
              stroke="var(--adm-border)"
              strokeDasharray="3 4"
            />
          );
        })}

        <path d={areaPath} fill="url(#admEarnGrad)" />
        <path d={mrrPath} fill="none" stroke="#D4AF63" strokeWidth="2.2" strokeDasharray="5 4" strokeLinecap="round" />
        <path d={linePath} fill="none" stroke="#F47B38" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />

        {coords.map((pt, i) => {
          const isSel = i === hoveredIdx;
          return (
            <g key={pt.label} onMouseEnter={() => setHoveredIdx(i)} style={{ cursor: 'pointer' }}>
              <circle cx={pt.x} cy={pt.mrrY} r={isSel ? 4.5 : 3} fill="#D4AF63" />
              <circle
                cx={pt.x}
                cy={pt.y}
                r={isSel ? 6 : 4}
                fill="#F47B38"
                stroke="var(--adm-surface)"
                strokeWidth="2"
              />
              <text
                x={pt.x}
                y={h - 8}
                textAnchor="middle"
                fontSize="11"
                fontWeight={isSel ? '700' : '500'}
                fill={isSel ? 'var(--adm-ink)' : 'var(--adm-muted)'}
              >
                {pt.label}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}

export function UserGrowthBarChart({ points }: { points: UserGrowthPoint[] }) {
  if (!points || points.length === 0) return null;

  const w = 420;
  const h = 190;
  const padX = 24;
  const padTop = 22;
  const padBottom = 30;
  const plotW = w - padX * 2;
  const plotH = h - padTop - padBottom;

  const maxVal = Math.max(4, ...points.map((p) => Math.max(p.activeUsers, p.newUsers))) * 1.2;
  const groupW = plotW / points.length;

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10, gap: 10, flexWrap: 'wrap' }}>
        <div style={{ display: 'flex', gap: 14, fontSize: 12, color: 'var(--adm-muted)' }}>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
            <span style={{ width: 10, height: 10, borderRadius: 3, background: '#38A169' }} />
            Active Users
          </span>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
            <span style={{ width: 10, height: 10, borderRadius: 3, background: '#F47B38' }} />
            New Signups
          </span>
        </div>
      </div>

      <svg viewBox={`0 0 ${w} ${h}`} style={{ width: '100%', height: 'auto', display: 'block' }}>
        {[0.25, 0.5, 0.75, 1].map((t) => {
          const gy = padTop + plotH * (1 - t);
          return <line key={t} x1={padX} x2={w - padX} y1={gy} y2={gy} stroke="var(--adm-border)" strokeDasharray="3 4" />;
        })}

        {points.map((p, i) => {
          const cx = padX + i * groupW + groupW / 2;
          const activeH = (p.activeUsers / maxVal) * plotH;
          const newH = (p.newUsers / maxVal) * plotH;
          const barW = Math.min(20, groupW * 0.28);

          return (
            <g key={p.label}>
              <rect
                x={cx - barW - 2}
                y={padTop + plotH - activeH}
                width={barW}
                height={Math.max(4, activeH)}
                rx="5"
                fill="#38A169"
              />
              <text
                x={cx - barW / 2 - 2}
                y={padTop + plotH - activeH - 5}
                textAnchor="middle"
                fontSize="10"
                fontWeight="700"
                fill="var(--adm-ink)"
              >
                {p.activeUsers}
              </text>

              <rect
                x={cx + 2}
                y={padTop + plotH - newH}
                width={barW}
                height={Math.max(4, newH)}
                rx="5"
                fill="#F47B38"
              />
              <text
                x={cx + barW / 2 + 2}
                y={padTop + plotH - newH - 5}
                textAnchor="middle"
                fontSize="10"
                fontWeight="700"
                fill="#F47B38"
              >
                +{p.newUsers}
              </text>

              <text x={cx} y={h - 8} textAnchor="middle" fontSize="11" fontWeight="600" fill="var(--adm-muted)">
                {p.label}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}

export function MembershipDonutChart({
  paidUsers,
  freeUsers,
  conversionPct
}: {
  paidUsers: number;
  freeUsers: number;
  conversionPct: number;
}) {
  const total = Math.max(1, paidUsers + freeUsers);
  const r = 42;
  const circ = 2 * Math.PI * r;
  const paidStroke = (paidUsers / total) * circ;

  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 18, flexWrap: 'wrap' }}>
      <svg width="112" height="112" viewBox="0 0 112 112" style={{ flexShrink: 0 }}>
        <circle cx="56" cy="56" r={r} fill="none" stroke="var(--adm-elevated)" strokeWidth="14" />
        <circle
          cx="56"
          cy="56"
          r={r}
          fill="none"
          stroke="#D4AF63"
          strokeWidth="14"
          strokeDasharray={`${paidStroke} ${circ}`}
          strokeLinecap="round"
          transform="rotate(-90 56 56)"
        />
        <text x="56" y="54" textAnchor="middle" fontSize="16" fontWeight="800" fill="var(--adm-ink)">
          {conversionPct}%
        </text>
        <text x="56" y="69" textAnchor="middle" fontSize="9.5" fontWeight="600" fill="var(--adm-muted)">
          PAID
        </text>
      </svg>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 8, minWidth: 130 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', gap: 12, fontSize: 13 }}>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
            <span style={{ width: 9, height: 9, borderRadius: 99, background: '#D4AF63' }} />
            Premium Paid
          </span>
          <strong>{paidUsers}</strong>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', gap: 12, fontSize: 13 }}>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
            <span style={{ width: 9, height: 9, borderRadius: 99, background: 'var(--adm-border-strong)' }} />
            Free Members
          </span>
          <strong>{freeUsers}</strong>
        </div>
      </div>
    </div>
  );
}
