import type { Metadata } from 'next';

export const metadata: Metadata = { title: 'Refund & Cancellation — Palate by Karan' };

export default function RefundPage() {
  return (
    <div className="container" style={{ paddingTop: 40, maxWidth: 820 }}>
      <div className="card">
        <span className="badge">WEB-04 · Channel-Specific Billing Rules</span>
        <h1 className="editorial">Refund & Cancellation Policy</h1>
        <h3>Apple App Store (iPhone & iPad)</h3>
        <p>Manage or cancel renewals in iOS Settings → Apple ID → Subscriptions. Refunds are handled exclusively by Apple via <a href="https://reportaproblem.apple.com" target="_blank" rel="noreferrer">reportaproblem.apple.com</a>.</p>
        <h3>Google Play (Android)</h3>
        <p>Manage or cancel renewals in Google Play Store → Payments & subscriptions. Refund requests follow Google Play’s billing policies.</p>
        <h3>Important Notice</h3>
        <p>Cancelled plans retain Premium access until the verified paid-access end date. Deleting your app account does <strong>not</strong> cancel an active store subscription—please cancel via your store provider directly.</p>
      </div>
    </div>
  );
}
