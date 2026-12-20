import Link from 'next/link';
import { LiveCityHighlights } from '../components/SiteComponents';

export default function HomePage() {
  return (
    <>
      {/* 1. Full-Screen-Width Hero Band (1440px Inner Grid) */}
      <section className="hero-band">
        <div className="hero-inner">
          <div>
            <span className="badge">Mumbai & Delhi Live · V1 Production</span>
            <h1 className="hero-title">
              Curated Culinary Intelligence. Built on{' '}
              <span style={{ color: 'var(--accent)' }}>Verified Taste.</span>
            </h1>
            <p className="hero-desc">
              Discover truly great restaurants, iconic dishes, and unbought Top 10 city rankings curated by Karan Malik across iPhone, iPad, and Android—with zero paid placements.
            </p>
            <div className="hero-cta-row">
              <a className="btn btn-primary" href="#download">Download Mobile App</a>
              <a className="btn" href="#about">Explore Platform</a>
            </div>

            <div className="hero-metrics">
              <div className="hero-metric-item">
                <div className="hero-metric-val">156+</div>
                <div className="hero-metric-lbl">Verified Venues</div>
              </div>
              <div className="hero-metric-item">
                <div className="hero-metric-val">70 / 30</div>
                <div className="hero-metric-lbl">Ranking Blend</div>
              </div>
              <div className="hero-metric-item">
                <div className="hero-metric-val">&lt; 1s</div>
                <div className="hero-metric-lbl">Search SLA</div>
              </div>
              <div className="hero-metric-item">
                <div className="hero-metric-val">0%</div>
                <div className="hero-metric-lbl">Paid Listings</div>
              </div>
            </div>
          </div>

          {/* Floating Glassmorphic Visual Stage */}
          <div className="hero-visual-stage">
            <img
              className="hero-visual-img"
              src="/images/app-mockup.jpg"
              alt="Palate by Karan mobile app showing Mumbai Top 10 Light Mode and AI Food Concierge Dark Mode"
            />
            <div className="float-glass-top">
              <span className="float-dot" />
              <div>
                <div style={{ fontWeight: 700, color: 'var(--ink)', lineHeight: 1.2 }}>Live Curated Catalog</div>
                <div style={{ fontSize: 11.5, color: 'var(--muted)' }}>Mumbai & Delhi · Updated Every 30s</div>
              </div>
            </div>
            <div className="float-glass-bottom">
              <span style={{ fontSize: 18, color: 'var(--gold)' }}>✦</span>
              <div>
                <div style={{ fontWeight: 700, color: 'var(--ink)', lineHeight: 1.2 }}>AI Food Concierge</div>
                <div style={{ fontSize: 11.5, color: 'var(--muted)' }}>100% Catalog-Verified Recommendations</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Platform Architecture & Pillars (1440px Band) */}
      <section id="about" className="section-band">
        <div className="container">
          <div className="section-header">
            <span className="badge badge-gold">Enterprise Curation</span>
            <h2 className="section-title">Why Diners & Curators Trust Palate</h2>
            <p className="section-sub">
              Open review platforms suffer from rating inflation, and delivery apps optimize for packaging margins. Palate separates culinary discovery into six rigorous pillars.
            </p>
          </div>

          <div className="grid-3">
            <div className="bento-card">
              <span className="badge">01 · Editorial Authority</span>
              <h3 className="editorial" style={{ margin: 0, fontSize: 20 }}>Verified Tables Only</h3>
              <p style={{ color: 'var(--muted)', margin: 0, fontSize: 14.5 }}>
                Every restaurant and signature dish across Mumbai and Delhi is vetted, photographed, and scored on a 0–10 editorial scale before publication.
              </p>
            </div>
            <div className="bento-card">
              <span className="badge">02 · Transparent Scoring</span>
              <h3 className="editorial" style={{ margin: 0, fontSize: 20 }}>70 / 30 Blended Top 10</h3>
              <p style={{ color: 'var(--muted)', margin: 0, fontSize: 14.5 }}>
                Official Top 10 shortlists blend 70% Karan editorial score with 30% moderated Premium member ratings once a venue crosses the minimum threshold.
              </p>
            </div>
            <div className="bento-card">
              <span className="badge">03 · Zero Hallucinations</span>
              <h3 className="editorial" style={{ margin: 0, fontSize: 20 }}>Catalog-Grounded AI</h3>
              <p style={{ color: 'var(--muted)', margin: 0, fontSize: 14.5 }}>
                Ask for dishes, cuisines, or budgets. Post-generation ID checks ensure the AI Concierge recommends only verified venues and real dishes.
              </p>
            </div>
            <div className="bento-card">
              <span className="badge">04 · Native Multi-Device</span>
              <h3 className="editorial" style={{ margin: 0, fontSize: 20 }}>iPhone, iPad & Android</h3>
              <p style={{ color: 'var(--muted)', margin: 0, fontSize: 14.5 }}>
                Shared Flutter engineering with adaptive phone bottom navigation, iPad split-rail layouts, and automatic Day/Night Light & Dark themes.
              </p>
            </div>
            <div className="bento-card">
              <span className="badge">05 · Direct Navigation</span>
              <h3 className="editorial" style={{ margin: 0, fontSize: 20 }}>One-Tap Google Maps</h3>
              <p style={{ color: 'var(--muted)', margin: 0, fontSize: 14.5 }}>
                No forced middleman bookings or fake live-table estimates—every verified venue links directly to its approved Google Maps location.
              </p>
            </div>
            <div className="bento-card">
              <span className="badge">06 · Privacy & Control</span>
              <h3 className="editorial" style={{ margin: 0, fontSize: 20 }}>Consent & Deletion First</h3>
              <p style={{ color: 'var(--muted)', margin: 0, fontSize: 14.5 }}>
                Explicit opt-in AI permissions, session-only chat context, pre-publication review moderation, and self-serve mobile or web account deletion.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Live Cities Coverage (Full-Bleed Surface Band) */}
      <section id="cities" className="section-band-surface">
        <div className="container">
          <div className="section-header">
            <span className="badge">Live Coverage</span>
            <h2 className="section-title">Launch Cities & Verified Catalog</h2>
            <p className="section-sub">
              Launching in English with verified Mumbai and Delhi guides, while Gurgaon prepares for launch with zero placeholder or fictional listings.
            </p>
          </div>
          <LiveCityHighlights />
        </div>
      </section>

      {/* 4. Three-Step Member Journey (1440px Band) */}
      <section id="journey" className="section-band">
        <div className="container">
          <div className="section-header">
            <span className="badge badge-gold">User Journey</span>
            <h2 className="section-title">From Discovery to Table in 3 Steps</h2>
            <p className="section-sub">
              Start exploring immediately as a Guest—no mandatory login—and upgrade inside the mobile app whenever you want full rankings and AI access.
            </p>
          </div>

          <div className="grid-3">
            <div className="bento-card">
              <div className="step-num">01</div>
              <h3 className="editorial" style={{ margin: 0, fontSize: 19 }}>Explore as Guest</h3>
              <p style={{ color: 'var(--muted)', margin: 0, fontSize: 14.5 }}>
                Select Mumbai or Delhi, inspect featured picks, browse the wider verified catalog, and preview the Top 3 ranked tables without creating an account.
              </p>
            </div>
            <div className="bento-card">
              <div className="step-num">02</div>
              <h3 className="editorial" style={{ margin: 0, fontSize: 19 }}>Search by Dish or Locality</h3>
              <p style={{ color: 'var(--muted)', margin: 0, fontSize: 14.5 }}>
                Combine City, Cuisine, Category, Locality, and Dietary filters in under a second, bookmark favorites, and jump straight to Google Maps.
              </p>
            </div>
            <div className="bento-card">
              <div className="step-num">03</div>
              <h3 className="editorial" style={{ margin: 0, fontSize: 19 }}>Unlock Top 10 & AI</h3>
              <p style={{ color: 'var(--muted)', margin: 0, fontSize: 14.5 }}>
                Upgrade via Apple IAP or Google Play to unlock Ranks #4–#10, submit moderated 1–5★ reviews, and chat with the AI Food Concierge.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Guest vs Free vs Premium Comparison (Full-Bleed Surface Band) */}
      <section id="membership" className="section-band-surface">
        <div className="container">
          <div className="section-header">
            <span className="badge">Access & Entitlements</span>
            <h2 className="section-title">Transparent Membership Matrix</h2>
            <p className="section-sub">
              Server-authoritative entitlements across iPhone, iPad, and Android—with bookmarks and prior approved reviews preserved even after expiry.
            </p>
          </div>

          <div className="card table-scroll">
            <table className="table-clean">
              <thead>
                <tr>
                  <th>Platform Capability</th>
                  <th>Guest</th>
                  <th>Free Member</th>
                  <th>Premium Member</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>Published Cities, Wider Catalog & Venue Details</strong></td>
                  <td>✓</td>
                  <td>✓</td>
                  <td>✓</td>
                </tr>
                <tr>
                  <td><strong>Multi-Facet Search (Cuisine, Locality, Dietary, Category)</strong></td>
                  <td>✓</td>
                  <td>✓</td>
                  <td>✓</td>
                </tr>
                <tr>
                  <td><strong>Official Top 10 City Rankings</strong></td>
                  <td>Top 3 Preview</td>
                  <td>Top 3 Preview</td>
                  <td><strong>Full Top 10 Unlocked</strong></td>
                </tr>
                <tr>
                  <td><strong>Save Bookmarks, Profile & Report/Block Tools</strong></td>
                  <td>Prompts Sign-In</td>
                  <td>✓</td>
                  <td>✓</td>
                </tr>
                <tr>
                  <td><strong>AI Food Concierge & Submit/Edit Verified Reviews</strong></td>
                  <td>—</td>
                  <td>Upgrade Route</td>
                  <td><strong>✓ Included</strong></td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 6. Full-Bleed Enterprise Download Band (1440px Inner Grid) */}
      <section id="download" className="enterprise-band-wrap">
        <div className="container">
          <span className="badge badge-gold">Mobile Release · V1</span>
          <h2 className="editorial" style={{ fontSize: 'clamp(1.9rem, 3.2vw, 2.7rem)', margin: '12px 0 10px', color: '#FFFFFF' }}>
            Download Palate by Karan
          </h2>
          <p style={{ color: '#C7D4DC', maxWidth: 680, margin: '0 0 32px', fontSize: 16.5 }}>
            Available natively for iPhone, iPad, and Android phones with automatic Day/Night Dark & Light modes and seamless cross-device account restore.
          </p>

          <div className="grid-2" style={{ marginBottom: 28 }}>
            <div className="download-card">
              <span className="badge badge-gold">Apple Ecosystem</span>
              <h3 style={{ margin: '12px 0 6px', color: '#FFFFFF', fontSize: 21 }}>App Store (iPhone & iPad)</h3>
              <p style={{ color: '#B4C5CF', fontSize: 14.5, margin: '0 0 18px' }}>
                Adaptive phone & iPad master-detail navigation, Sign in with Apple, and Apple In-App Purchase.
              </p>
              <a className="btn btn-light" href="https://apps.apple.com" target="_blank" rel="noreferrer">
                Download on the App Store
              </a>
            </div>

            <div className="download-card">
              <span className="badge">Android Ecosystem</span>
              <h3 style={{ margin: '12px 0 6px', color: '#FFFFFF', fontSize: 21 }}>Google Play Store</h3>
              <p style={{ color: '#B4C5CF', fontSize: 14.5, margin: '0 0 18px' }}>
                Material 3 Expressive design, Google One-Tap Sign-In, Phone OTP, and Google Play Billing.
              </p>
              <a className="btn btn-primary" href="https://play.google.com" target="_blank" rel="noreferrer">
                Get it on Google Play
              </a>
            </div>
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 14, borderTop: '1px solid rgba(255,255,255,0.14)', paddingTop: 22 }}>
            <span style={{ fontSize: 14, color: '#B4C5CF' }}>
              Looking for store refund instructions, grievance contacts, or web-only account deletion?
            </span>
            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
              <Link className="btn btn-sm" href="/support">Support & Grievance</Link>
              <Link className="btn btn-sm btn-primary" href="/delete-account">Delete Account (Web)</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
