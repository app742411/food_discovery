import type { Metadata } from 'next';
import { LivePolicyBody } from '../../components/SiteComponents';

export const metadata: Metadata = { title: 'Privacy Policy — Palate by Karan' };

export default function PrivacyPage() {
  return (
    <div className="container" style={{ paddingTop: 40, maxWidth: 820 }}>
      <div className="card">
        <span className="badge">WEB-02 · Live Synced with Admin</span>
        <LivePolicyBody
          type="privacy"
          fallbackTitle="Privacy Policy"
          fallbackText="We collect only verified contact identifiers, bookmarks, moderated reviews, and billing status necessary to operate Palate by Karan. AI Food Concierge requests send only your current dining query and anonymized catalog context after explicit consent."
        />
        <h3>Retention & Account Deletion</h3>
        <p style={{ color: 'var(--muted)' }}>
          You may request permanent deletion at any time via the mobile app or our standalone <a href="/delete-account" style={{ color: 'var(--accent)' }}>Delete Account</a> page.
        </p>
      </div>
    </div>
  );
}
