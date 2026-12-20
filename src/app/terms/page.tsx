import type { Metadata } from 'next';

export const metadata: Metadata = { title: 'Terms & Conditions — Palate by Karan' };

export default function TermsPage() {
  return (
    <div className="container" style={{ paddingTop: 40, maxWidth: 820 }}>
      <div className="card">
        <span className="badge">WEB-03 · Effective 2026-12-01 (v1.0)</span>
        <h1 className="editorial">Terms & Conditions</h1>
        <p><strong>Eligibility:</strong> Membership is available to users aged 18+.</p>
        <h3>1. Membership & Rankings</h3>
        <p>Guests and Free members may browse published cities, venue/dish details, Maps links, and configured Top 10 previews. Premium members unlock full Top 10 city rankings, AI Food Concierge (subject to consent and allowances), and rating/review submissions.</p>
        <h3>2. Community & Moderation</h3>
        <p>All member ratings and reviews undergo pre-publication moderation. Abuse reports are reviewed privately. We reserve the right to hide, remove, or suspend accounts violating community standards.</p>
        <h3>3. Subscriptions</h3>
        <p>Subscriptions are processed by Apple App Store or Google Play (and Razorpay only where explicitly enabled) and renew automatically unless cancelled prior to renewal.</p>
      </div>
    </div>
  );
}
