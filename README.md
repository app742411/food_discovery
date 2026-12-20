# food_discovery

Unified Next.js 15 + React 19 **Admin Console & Public Landing Website** for **Palate by Karan** (Food Discovery & Curated Top 10 Restaurant Rankings).

## Included Routes

- **Public Website (No Login Required):**
  - `/` (`WEB-01`) — Responsive Landing Page, City Highlights (Mumbai, Delhi, Gurgaon Upcoming), Mobile App Showcase & Store Downloads
  - `/privacy` (`WEB-02`) — Privacy Policy
  - `/terms` (`WEB-03`) — Terms & Conditions
  - `/refund` (`WEB-04`) — Refund & Cancellation Policy
  - `/support` (`WEB-05`) — Contact & Grievance Support
  - `/delete-account` (`WEB-06`) — Standalone Web Account Deletion
- **Super Admin Console:**
  - `/admin` (`ADM-01`–`ADM-18`) — Executive Business Overview (Revenue & User Growth Charts), Cities & Teasers, Restaurants & Editor, Bulk `.xlsx`/`.csv` Imports, Ranking Settings & Overrides, Reviews & Abuse Moderation, Users Directory & Member Detail Actions, Subscriptions & VIP Grants, AI Usage & Caps, Branding & Policies, Deletions, Audit Logs, and Website & Repo controls.
  - Automatically falls back to realistic interactive demo data when the Node.js backend (`NEXT_PUBLIC_API_URL`, default `http://localhost:4000/api`) is offline.

## Quick Start

```bash
npm install
npm run dev
```

Open `http://localhost:3000` for the landing page and `http://localhost:3000/admin` for the Admin Console (`karan@savofood.in` / `Savo@2027!`).
