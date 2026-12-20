import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = { title: 'Contact & Support — Palate by Karan' };

export default function SupportPage() {
  return (
    <div className="container" style={{ paddingTop: 40, maxWidth: 820 }}>
      <div className="card">
        <span className="badge">WEB-05 · Support & Grievance</span>
        <h1 className="editorial">Contact & Member Support</h1>
        <p><strong>Member Support:</strong> support@palatebykaran.example.com</p>
        <p><strong>Business & Press:</strong> partnerships@palatebykaran.example.com</p>
        <p><strong>Grievance Officer:</strong> grievance@palatebykaran.example.com (Response within 48 business hours)</p>
        <div style={{ display: 'flex', gap: 12, marginTop: 20, flexWrap: 'wrap' }}>
          <Link className="btn" href="/refund">Refund & Cancellation Guide</Link>
          <Link className="btn btn-primary" href="/delete-account">Request Account Deletion</Link>
        </div>
      </div>
    </div>
  );
}
