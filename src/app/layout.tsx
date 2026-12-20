import type { Metadata } from 'next';
import Link from 'next/link';
import { Plus_Jakarta_Sans, Fraunces, JetBrains_Mono } from 'next/font/google';
import { BrandLogo, ChromeShell, SiteNavbar } from '../components/SiteComponents';
import './globals.css';

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-sans',
  display: 'swap'
});

const fraunces = Fraunces({
  subsets: ['latin'],
  weight: ['600', '700', '800'],
  variable: '--font-editorial',
  display: 'swap'
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-mono',
  display: 'swap'
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'),
  title: 'Palate by Karan — Curated Food Discovery for Mumbai & Delhi',
  description: 'Karan-verified culinary discovery, unbought Top 10 city rankings, and a grounded AI Food Concierge for iPhone, iPad, and Android.',
  openGraph: {
    title: 'Palate by Karan — Curated Food Discovery',
    description: '150+ verified restaurants across Mumbai & Delhi. Coming soon to Gurgaon.',
    type: 'website',
    images: ['/images/app-mockup.jpg']
  }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${plusJakarta.variable} ${fraunces.variable} ${jetbrainsMono.variable}`}>
      <body>
        <ChromeShell
          navbar={<SiteNavbar />}
          footer={
            <footer className="footer">
              <div className="container">
                <div className="footer-grid">
                  <div>
                    <BrandLogo inverted />
                    <p style={{ margin: '14px 0 14px', fontSize: 14, color: '#B4C5CF', maxWidth: 340 }}>
                      An editorial-first food discovery and restaurant ranking platform for Mumbai and Delhi—built on verified taste, never paid placements or delivery commissions.
                    </p>
                    <div style={{ fontSize: 13, color: '#9BB0BC' }}>
                      Technology Partner:{' '}
                      <a href="https://savotechnologies.example.com" target="_blank" rel="noreferrer" style={{ color: '#F47B38', fontWeight: 700 }}>
                        Savo Technologies Private Limited
                      </a>
                    </div>
                  </div>

                  <div>
                    <h4>Platform</h4>
                    <ul>
                      <li><Link href="/">Home</Link></li>
                      <li><Link href="/#about">Architecture & Pillars</Link></li>
                      <li><Link href="/#cities">Mumbai, Delhi & Gurgaon</Link></li>
                      <li><Link href="/#journey">How It Works</Link></li>
                      <li><Link href="/#download">Download Mobile App</Link></li>
                    </ul>
                  </div>

                  <div>
                    <h4>Governance & Legal</h4>
                    <ul>
                      <li><Link href="/privacy">Privacy Policy</Link></li>
                      <li><Link href="/terms">Terms & Conditions</Link></li>
                      <li><Link href="/refund">Refund & Cancellation</Link></li>
                    </ul>
                  </div>

                  <div>
                    <h4>Support & Account</h4>
                    <ul>
                      <li><Link href="/support">Contact & Grievance</Link></li>
                      <li><Link href="/delete-account">Delete Account (Web)</Link></li>
                      <li><a href="mailto:support@palatebykaran.example.com">support@palatebykaran.example.com</a></li>
                    </ul>
                  </div>
                </div>

                <div className="footer-bottom">
                  <div>© 2026–2027 Palate by Karan · Public informational website — no browser login required.</div>
                  <div>Built for iPhone · iPad · Android</div>
                </div>
              </div>
            </footer>
          }
        >
          {children}
        </ChromeShell>
      </body>
    </html>
  );
}
