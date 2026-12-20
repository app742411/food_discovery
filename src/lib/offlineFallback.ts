'use client';

// Stateful offline demo fallback for both Public Website and Admin Console
// Activated automatically whenever the Node.js backend is offline or unreachable.

const AVATARS = [
  'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80',
  'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80',
  'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=300&q=80',
  'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=300&q=80',
  'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=300&q=80',
  'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=300&q=80'
];

const VENUE_IMAGES = [
  'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1544148103-0773bf10d330?auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=1200&q=80'
];

const DISH_IMAGES = [
  'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=900&q=80',
  'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=900&q=80',
  'https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?auto=format&fit=crop&w=900&q=80',
  'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=900&q=80',
  'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=900&q=80'
];

function randInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function createOfflineStore() {
  const now = Date.now();
  const day = 86400000;

  const cities = [
    {
      id: 'mumbai',
      name: 'Mumbai',
      slug: 'mumbai',
      status: 'published',
      teaserTitle: 'Coastal Heritage & Modern Tables',
      teaserCopy: 'Coastal heritage, modern tasting rooms, and Bandra icons — verified across 78+ tables.',
      heroImageUrl: VENUE_IMAGES[0],
      displayOrder: 1
    },
    {
      id: 'delhi',
      name: 'Delhi',
      slug: 'delhi',
      status: 'published',
      teaserTitle: 'Old Delhi Legends & Culinary Ateliers',
      teaserCopy: 'From Old Delhi legends to Mehrauli culinary ateliers — curated across 78+ verified dining rooms.',
      heroImageUrl: VENUE_IMAGES[2],
      displayOrder: 2
    },
    {
      id: 'gurgaon',
      name: 'Gurgaon',
      slug: 'gurgaon',
      status: 'upcoming',
      teaserTitle: 'Gurgaon — Coming Next',
      teaserCopy: 'Karan is tasting across CyberHub and Golf Course Road. Verified Gurgaon tables launch soon.',
      heroImageUrl: VENUE_IMAGES[4],
      displayOrder: 3
    }
  ];

  const mumbaiSeeds: Array<[string, string, number, string[], string[]]> = [
    ['Bombay Canteen', 'Lower Parel', 9.6, ['Modern Indian', 'Regional'], ['Kejriwal Toast', 'Crab Sukha']],
    ['Masque', 'Mahalaxmi', 9.5, ['Modern Indian', 'Tasting Menu'], ['Kashmiri Morel Broth', 'Charred Carrot']],
    ['O Pedro', 'BKC', 9.4, ['Goan', 'Coastal Seafood'], ['Poee & Chorizo Butter', 'Crab Xec Xec']],
    ['Trishna', 'Fort', 9.3, ['Coastal Seafood', 'Konkani'], ['Butter Garlic Crab', 'Neer Dosa']],
    ['Americano', 'Kala Ghoda', 9.2, ['Italian', 'Pizza'], ['Smoked Pepperoni Pizza', 'Tiramisu']],
    ['Izumi', 'Bandra West', 9.1, ['Japanese', 'Izakaya'], ['Shoyu Ramen', 'Hamachi Carpaccio']],
    ['Pali Village Cafe', 'Pali Hill', 9.0, ['European', 'Mediterranean'], ['Truffle Burrata Flatbread', 'Lamb Shank']],
    ['Swati Snacks', 'Kemps Corner', 8.9, ['Gujarati', 'Vegetarian Craft'], ['Panki Chutney', 'Fada Ni Khichdi']],
    ['Britannia & Co.', 'Ballard Estate', 8.8, ['Parsi', 'Irani Heritage'], ['Berry Pulao', 'Sali Boti']],
    ['Soam', 'Babulnath', 8.7, ['Gujarati', 'Regional'], ['Sabudana Khichdi', 'Malpua Rabri']],
    ['Bastian', 'Worli', 8.6, ['Coastal Seafood', 'Modern'], ['Lobster Roll', 'Animal Style Prawns']],
    ['Bizza', 'Bandra West', 8.5, ['Italian', 'Pizza'], ['Burrata Woodfire Pizza', 'Pistachio Gelato']]
  ];

  const delhiSeeds: Array<[string, string, number, string[], string[]]> = [
    ['Indian Accent', 'Lodhi Colony', 9.6, ['Modern Indian', 'Tasting Menu'], ['Blue Cheese Naan', 'Daulat Ki Chaat']],
    ['Bukhara', 'Chanakyapuri', 9.5, ['North Indian', 'Mughlai'], ['Dal Bukhara', 'Sikandari Raan']],
    ['Dum Pukht', 'Chanakyapuri', 9.4, ['North Indian', 'Awadhi'], ['Dum Pukht Biryani', 'Kakori Kebab']],
    ['Comorin Delhi', 'Sunder Nagar', 9.3, ['Modern Indian', 'Regional'], ['Haleem & Paan', 'Banoffee Pie']],
    ['Olive Qutub', 'Mehrauli', 9.2, ['Mediterranean', 'Italian'], ['Woodfire Truffle Pizza', 'Mushroom Risotto']],
    ['Carnatic Cafe', 'Greater Kailash I', 9.1, ['South Indian', 'Regional'], ['Malleshwaram Dosa', 'Filter Kaapi']],
    ['Karim’s Jama Masjid', 'Old Delhi', 9.0, ['North Indian', 'Mughlai'], ['Mutton Burra', 'Khamiri Roti']],
    ['Leo’s Pizzeria', 'Vasant Vihar', 8.9, ['Italian', 'Pizza'], ['Burrata Woodfire Pizza', 'Diavola Sourdough']],
    ['Perch Wine & Coffee', 'Khan Market', 8.8, ['European', 'Specialty Coffee'], ['Coffee Sangria', 'Brioche French Toast']],
    ['Megu', 'Chanakyapuri', 8.7, ['Japanese', 'Izakaya'], ['Crispy Kanpachi', 'Wagyu Gyoza']],
    ['Big Chill Khan Market', 'Khan Market', 8.6, ['Italian', 'Dessert'], ['Vodka Penne Pasta', 'Belgian Chocolate Shake']],
    ['Diggin Anand Lok', 'Hauz Khas', 8.5, ['Italian', 'Cafe'], ['Zucchini Fries', 'Sage Butter Ravioli']]
  ];

  const buildVenues = (cityId: string, cityName: string, list: typeof mumbaiSeeds, offset: number) =>
    list.map(([name, locality, karanScore, cuisines, dishes], idx) => ({
      id: `${cityId}_v_${String(idx + 1).padStart(3, '0')}`,
      cityId,
      name,
      locality,
      address: `${18 + idx} Heritage Road, ${locality}, ${cityName}`,
      mapsUrl: `https://maps.google.com/?q=${encodeURIComponent(`${name} ${locality} ${cityName}`)}`,
      karanReview: `${name} in ${locality} delivers crisp execution across ${dishes.join(' and ')} with dependable hospitality.`,
      karanScore,
      cuisines,
      categories: [idx < 4 ? 'Fine Dining' : 'Chef-Led Bistro'],
      dietaryTags: ['Vegetarian Friendly'],
      galleryUrls: [VENUE_IMAGES[(idx + offset) % VENUE_IMAGES.length]],
      dishes: dishes.map((d, j) => ({ id: `${cityId}_d_${idx}_${j}`, name: d, isMustTry: true })),
      isFeatured: idx < 6,
      isRankingEligible: true,
      isAiVerified: true,
      status: 'published',
      stableOrder: offset + idx + 1
    }));

  const venues = [
    ...buildVenues('mumbai', 'Mumbai', mumbaiSeeds, 0),
    ...buildVenues('delhi', 'Delhi', delhiSeeds, 100)
  ];

  const superAdmins = [
    { id: 'acc-admin-karan', displayName: 'Karan Malik', email: 'karan@savofood.in', role: 'super_admin', status: 'active' },
    { id: 'acc-admin-ayush', displayName: 'Ayush Sharma', email: 'ayush@savofood.in', role: 'super_admin', status: 'active' }
  ];

  const accounts: any[] = [
    ...superAdmins,
    { id: 'acc-member-premium', displayName: 'Aarav Mehta', email: 'aarav.premium@example.com', phone: '+919820111222', avatarUrl: AVATARS[0], role: 'premium', status: 'active', suspensionReason: null, emailVerified: true, phoneVerified: true, ageConfirmed: true, createdAt: new Date(now - 34 * day).toISOString() },
    { id: 'acc-member-priya', displayName: 'Priya Nair', email: 'priya.nair@example.com', phone: '+919820555666', avatarUrl: AVATARS[2], role: 'premium', status: 'active', suspensionReason: null, emailVerified: true, phoneVerified: true, ageConfirmed: true, createdAt: new Date(now - 26 * day).toISOString() },
    { id: 'acc-member-rohan', displayName: 'Rohan Kapoor', email: 'rohan.kapoor@example.com', phone: '+919820777888', avatarUrl: AVATARS[3], role: 'premium', status: 'active', suspensionReason: null, emailVerified: true, phoneVerified: true, ageConfirmed: true, createdAt: new Date(now - 2 * day).toISOString() },
    { id: 'acc-member-meera', displayName: 'Meera Joshi', email: 'meera.joshi@example.com', phone: '+919820999000', avatarUrl: AVATARS[4], role: 'free', status: 'active', suspensionReason: null, emailVerified: true, phoneVerified: true, ageConfirmed: true, createdAt: new Date(now).toISOString() },
    { id: 'acc-member-free', displayName: 'Diya Kapoor', email: 'diya.free@example.com', phone: '+919820333444', avatarUrl: AVATARS[1], role: 'free', status: 'active', suspensionReason: null, emailVerified: true, phoneVerified: false, ageConfirmed: true, createdAt: new Date(now - 19 * day).toISOString() },
    { id: 'acc-member-kabir', displayName: 'Kabir Malhotra', email: 'kabir.m@example.com', phone: '+919820444555', avatarUrl: AVATARS[5], role: 'premium', status: 'active', suspensionReason: null, emailVerified: true, phoneVerified: true, ageConfirmed: true, createdAt: new Date(now - 4 * day).toISOString() },
    { id: 'acc-member-ananya', displayName: 'Ananya Desai', email: 'ananya.d@example.com', phone: '+919820666777', avatarUrl: AVATARS[1], role: 'free', status: 'active', suspensionReason: null, emailVerified: true, phoneVerified: false, ageConfirmed: true, createdAt: new Date(now - 1 * day).toISOString() },
    { id: 'acc-member-vikram', displayName: 'Vikram Singhania', email: 'vikram.s@example.com', phone: '+919820888999', avatarUrl: AVATARS[0], role: 'free', status: 'suspended', suspensionReason: 'Promotional spam link in review', emailVerified: true, phoneVerified: false, ageConfirmed: true, createdAt: new Date(now - 42 * day).toISOString() }
  ];

  const plans = [
    { id: 'plan_monthly_inr', name: 'Palate Premium Monthly', interval: 'monthly', priceInr: 299, appleProductId: 'com.savo.palate.premium.monthly', googleProductId: 'palate_premium_monthly', isActive: true },
    { id: 'plan_annual_inr', name: 'Palate Premium Annual', interval: 'annual', priceInr: 2399, appleProductId: 'com.savo.palate.premium.annual', googleProductId: 'palate_premium_annual', isActive: true }
  ];

  const entitlements: any[] = [
    { id: 'ent-1', accountId: 'acc-member-premium', planId: 'plan_annual_inr', provider: 'apple_iap', status: 'active', isComplimentary: false, autoRenew: true, paidStartAt: new Date(now - 34 * day).toISOString(), paidEndAt: new Date(now + 331 * day).toISOString() },
    { id: 'ent-2', accountId: 'acc-member-priya', planId: 'plan_monthly_inr', provider: 'google_play', status: 'active', isComplimentary: false, autoRenew: true, paidStartAt: new Date(now - 18 * day).toISOString(), paidEndAt: new Date(now + 12 * day).toISOString() },
    { id: 'ent-3', accountId: 'acc-member-rohan', planId: 'plan_monthly_inr', provider: 'razorpay', status: 'active', isComplimentary: false, autoRenew: true, paidStartAt: new Date(now - 2 * day).toISOString(), paidEndAt: new Date(now + 28 * day).toISOString() },
    { id: 'ent-4', accountId: 'acc-member-kabir', planId: 'plan_annual_inr', provider: 'apple_iap', status: 'active', isComplimentary: false, autoRenew: true, paidStartAt: new Date(now - 4 * day).toISOString(), paidEndAt: new Date(now + 361 * day).toISOString() }
  ];

  const providerEvents: any[] = [
    { id: 'pevt-4', provider: 'apple_iap', externalEventId: `apple_txn_${randInt(41000, 49999)}`, accountId: 'acc-member-kabir', planId: 'plan_annual_inr', eventType: 'INITIAL_BUY', amountInr: 2399, status: 'verified', processedAt: new Date(now - 4 * day).toISOString() },
    { id: 'pevt-3', provider: 'razorpay', externalEventId: `rzp_txn_${randInt(31000, 39999)}`, accountId: 'acc-member-rohan', planId: 'plan_monthly_inr', eventType: 'SUBSCRIPTION_CHARGED', amountInr: 299, status: 'verified', processedAt: new Date(now - 2 * day).toISOString() },
    { id: 'pevt-2', provider: 'google_play', externalEventId: `gp_txn_${randInt(21000, 29999)}`, accountId: 'acc-member-priya', planId: 'plan_monthly_inr', eventType: 'SUBSCRIPTION_PURCHASED', amountInr: 299, status: 'verified', processedAt: new Date(now - 18 * day).toISOString() },
    { id: 'pevt-1', provider: 'apple_iap', externalEventId: `apple_txn_${randInt(11000, 19999)}`, accountId: 'acc-member-premium', planId: 'plan_annual_inr', eventType: 'INITIAL_BUY', amountInr: 2399, status: 'verified', processedAt: new Date(now - 34 * day).toISOString() }
  ];

  const reviews: any[] = [
    {
      id: 'rev-pending-1',
      accountId: 'acc-member-priya',
      venueId: 'mumbai_v_002',
      approvedStars: null,
      approvedText: null,
      approvedPhotoUrl: null,
      pendingStars: 5,
      pendingText: 'Ten-course tasting felt deeply rooted in local foraging. Incredible pairing and pacing.',
      pendingPhotoUrl: DISH_IMAGES[1],
      moderationStatus: 'pending',
      moderationReason: null,
      createdAt: new Date(now - 3600000 * 6).toISOString(),
      updatedAt: new Date(now - 3600000 * 6).toISOString()
    },
    {
      id: 'rev-pending-2',
      accountId: 'acc-member-rohan',
      venueId: 'mumbai_v_005',
      approvedStars: 4,
      approvedText: 'Great woodfire crust and lively Kala Ghoda bar crowd.',
      approvedPhotoUrl: DISH_IMAGES[0],
      pendingStars: 5,
      pendingText: 'Updated after second dinner: Smoked pepperoni pie & tiramisu are 5-star consistent.',
      pendingPhotoUrl: DISH_IMAGES[2],
      moderationStatus: 'approved',
      moderationReason: 'Pending edit queued for review',
      createdAt: new Date(now - 2 * day).toISOString(),
      updatedAt: new Date(now - 3600000 * 3).toISOString()
    }
  ];

  venues.forEach((v, i) => {
    const authors = ['acc-member-premium', 'acc-member-priya', 'acc-member-rohan', 'acc-member-kabir'];
    const accId = authors[i % authors.length];
    const dish = v.dishes[0]?.name || 'Chef Special';
    reviews.push({
      id: `rev-live-${v.id}`,
      accountId: accId,
      venueId: v.id,
      approvedStars: i % 4 === 0 ? 4 : 5,
      approvedText: `Verified dinner in ${v.locality}: ${dish} stood out immediately with crisp hospitality.`,
      approvedPhotoUrl: DISH_IMAGES[i % DISH_IMAGES.length],
      pendingStars: null,
      pendingText: null,
      pendingPhotoUrl: null,
      moderationStatus: 'approved',
      moderationReason: 'Approved after editorial check',
      createdAt: new Date(now - (3 + (i % 12)) * day).toISOString(),
      updatedAt: new Date(now - (3 + (i % 12)) * day).toISOString()
    });
  });

  const abuseReports: any[] = [
    {
      id: 'rep-1',
      reviewId: 'rev-live-mumbai_v_001',
      reporterId: 'acc-member-free',
      reason: 'Promotional phrasing check',
      notes: 'Flagged automatically during community review sweep for editorial check.',
      status: 'open',
      createdAt: new Date(now - day).toISOString()
    }
  ];

  const bookmarks: any[] = [
    { accountId: 'acc-member-premium', venueId: 'mumbai_v_001', createdAt: new Date(now - 5 * day).toISOString() },
    { accountId: 'acc-member-premium', venueId: 'mumbai_v_002', createdAt: new Date(now - 4 * day).toISOString() },
    { accountId: 'acc-member-premium', venueId: 'delhi_v_001', createdAt: new Date(now - 3 * day).toISOString() },
    { accountId: 'acc-member-rohan', venueId: 'mumbai_v_005', createdAt: new Date(now - 2 * day).toISOString() },
    { accountId: 'acc-member-free', venueId: 'mumbai_v_003', createdAt: new Date(now - day).toISOString() }
  ];

  const aiConsents = [
    { accountId: 'acc-member-premium', granted: true },
    { accountId: 'acc-member-priya', granted: true },
    { accountId: 'acc-member-rohan', granted: true },
    { accountId: 'acc-member-kabir', granted: true }
  ];

  const aiConfig = {
    enabled: true,
    providerName: 'External AI Concierge',
    modelName: 'gemini-2.5-flash',
    currency: 'INR',
    resetTimezone: 'Asia/Kolkata',
    monthlyHardBudget: 15000,
    memberDailyLimit: 15,
    memberMonthlyLimit: 150
  };

  const aiSpend = Number((randInt(18, 95) * 0.42).toFixed(2));
  const aiReqCount = randInt(14, 48);

  const rankingConfig = {
    editorialWeight: 70,
    communityWeight: 30,
    minRatingThreshold: 5,
    freePreviewCount: 3
  };
  const rankingOverrides: any[] = [];

  const websiteConfig = {
    heroEyebrow: 'Mumbai & Delhi Live · V1 Production',
    heroHeadline: 'Curated Culinary Intelligence. Built on Verified Taste.',
    heroSubheadline: 'Discover unbought Top 10 city rankings, iconic signature dishes, and a catalog-grounded AI Food Concierge.',
    publicDomain: 'https://palatebykaran.example.com',
    appStoreUrl: 'https://apps.apple.com',
    playStoreUrl: 'https://play.google.com',
    repoProvider: 'GitHub',
    repoUrl: 'https://github.com/savotechnologies/palate-by-karan',
    defaultBranch: 'main'
  };

  const brandingConfig = {
    appName: 'Palate by Karan',
    tagline: 'Discover. Explore. Save. Experience.',
    primaryAccent: '#F47B38',
    editorialGold: '#D4AF63',
    techPartnerName: 'Savo Technologies Private Limited',
    razorpayEnabled: true
  };

  const policyVersions = [
    { type: 'privacy', version: 'v1.2', effectiveDate: '2026-12-01', contentMarkdown: 'We collect only verified contact details, saved tables, moderated reviews, and explicit AI consent preferences.' },
    { type: 'terms', version: 'v1.1', effectiveDate: '2026-12-01', contentMarkdown: 'Top 10 city rankings blend Karan editorial ratings (70%) and verified Premium member reviews (30%) with zero paid placements.' },
    { type: 'refund', version: 'v1.0', effectiveDate: '2026-12-01', contentMarkdown: 'Store subscriptions follow Apple App Store or Google Play billing policies. Cancelling keeps access until period end.' }
  ];

  const importJobs = [
    { id: 'imp-seed-1', filename: 'mumbai-delhi-q4-catalog.csv', status: 'completed', createdCount: 24, updatedCount: 132, errorCount: 0, createdAt: new Date(now - 6 * day).toISOString() }
  ];

  const deletionRequests: any[] = [];
  const auditLogs: any[] = [
    { id: 'log-1', actorEmail: 'karan@savofood.in', action: 'CATALOG_SYNC', targetType: 'city', targetId: 'mumbai', reason: 'Published Q4 Mumbai & Delhi shortlist', outcome: 'success', createdAt: new Date(now - 2 * day).toISOString() },
    { id: 'log-2', actorEmail: 'ayush@savofood.in', action: 'REVIEW_APPROVE', targetType: 'review', targetId: 'rev-live-mumbai_v_001', reason: 'Verified dining notes', outcome: 'success', createdAt: new Date(now - day).toISOString() }
  ];

  return {
    cities,
    venues,
    accounts,
    plans,
    entitlements,
    providerEvents,
    reviews,
    abuseReports,
    bookmarks,
    aiConsents,
    aiConfig,
    aiSpend,
    aiReqCount,
    rankingConfig,
    rankingOverrides,
    websiteConfig,
    brandingConfig,
    policyVersions,
    importJobs,
    deletionRequests,
    auditLogs
  };
}

let _store: ReturnType<typeof createOfflineStore> | null = null;
function getStore() {
  if (!_store) _store = createOfflineStore();
  return _store;
}

function logAction(actorEmail: string, action: string, targetType: string, targetId: string, reason: string) {
  const s = getStore();
  s.auditLogs.unshift({
    id: `log-${Date.now()}`,
    actorEmail,
    action,
    targetType,
    targetId,
    reason,
    outcome: 'success',
    createdAt: new Date().toISOString()
  });
}

function computeRankings(cityId: string) {
  const s = getStore();
  const cfg = s.rankingConfig;
  const ovMap = new Map(s.rankingOverrides.map((o) => [o.venueId, o]));
  const eligible = s.venues.filter((v) => v.cityId === cityId && v.status === 'published' && v.isRankingEligible);

  const scored = eligible.map((v) => {
    const approved = s.reviews.filter((r) => r.venueId === v.id && r.moderationStatus === 'approved' && r.approvedStars != null);
    const count = approved.length;
    const avg = count > 0 ? Number((approved.reduce((a, r) => a + r.approvedStars, 0) / count).toFixed(2)) : null;
    const ov = ovMap.get(v.id);

    let computed = v.karanScore;
    let formulaApplied = 'editorial_only_below_threshold';
    if (count >= cfg.minRatingThreshold && avg != null) {
      computed = Number(((cfg.editorialWeight / 100) * v.karanScore + (cfg.communityWeight / 100) * (avg * 2)).toFixed(2));
      formulaApplied = 'blended_editorial_community';
    }
    const finalScore = ov ? Number(ov.overrideScore) : computed;

    return {
      venue: v,
      communityCount: count,
      communityAvgStars: avg,
      computedScore: computed,
      finalScore,
      hasOverride: Boolean(ov),
      overrideReason: ov ? ov.reason : null,
      formulaApplied: ov ? 'admin_override' : formulaApplied
    };
  });

  scored.sort((a, b) => b.finalScore - a.finalScore || b.venue.karanScore - a.venue.karanScore);
  return {
    city: s.cities.find((c) => c.id === cityId) || null,
    top10: scored.slice(0, 10).map((row, idx) => ({ rank: idx + 1, ...row })),
    config: cfg,
    updatedAt: new Date().toISOString()
  };
}

export function handleOfflineRequest(method: string, rawPath: string, bodyRaw?: any): any {
  const s = getStore();
  const url = new URL(rawPath, 'http://offline.local');
  const path = url.pathname;
  const qp = url.searchParams;
  const body = typeof bodyRaw === 'string' ? JSON.parse(bodyRaw || '{}') : (bodyRaw || {});
  const now = Date.now();
  const day = 86400000;

  // --- PUBLIC ROUTES ---
  if (method === 'GET' && path === '/web/highlights') {
    return {
      branding: s.brandingConfig,
      website: s.websiteConfig,
      totalVerifiedVenues: 156,
      cities: s.cities.map((c) => ({
        ...c,
        venueCount: c.status === 'published' ? 78 : 0,
        featuredSample: s.venues.filter((v) => v.cityId === c.id && v.isFeatured).slice(0, 3)
      }))
    };
  }

  if (method === 'GET' && path === '/policies') {
    return { policies: s.policyVersions };
  }

  if (method === 'POST' && path === '/auth/login') {
    return { token: 'offline_member_demo_token' };
  }

  if (method === 'POST' && path === '/me/delete-account') {
    const reqObj = {
      id: `del_${Date.now()}`,
      source: body.source || 'web',
      state: 'completed',
      retainedExceptions: 'Verified billing receipts retained for tax compliance',
      completedAt: new Date().toISOString()
    };
    s.deletionRequests.unshift(reqObj);
    return { deletionRequest: reqObj, storeCancellationWarning: 'Manage active store renewals in Apple App Store or Google Play.' };
  }

  // --- ADMIN AUTH ---
  if (method === 'POST' && path === '/admin/auth/login') {
    const admin = s.accounts.find((a) => a.role === 'super_admin' && a.email === body.email) || s.accounts[0];
    return { token: 'offline_admin_demo_token', admin };
  }

  if (method === 'GET' && path === '/admin/me') {
    const admins = s.accounts.filter((a) => a.role === 'super_admin');
    return { me: admins[0], superAdmins: admins };
  }

  // --- ADMIN OVERVIEW ---
  if (method === 'GET' && path === '/admin/overview') {
    const customers = s.accounts.filter((a) => a.role !== 'super_admin');
    const activeCustomers = customers.filter((a) => a.status !== 'deleted');
    const activeStanding = activeCustomers.filter((a) => a.status === 'active');
    const activePaidEnts = s.entitlements.filter((e) => !e.isComplimentary && e.status === 'active' && new Date(e.paidEndAt).getTime() > now);
    const paidIds = new Set(activePaidEnts.map((e) => e.accountId));
    const freeUsers = activeCustomers.filter((a) => !paidIds.has(a.id)).length;
    const newUsersToday = activeCustomers.filter((a) => String(a.createdAt).slice(0, 10) === new Date(now).toISOString().slice(0, 10)).length;
    const newUsers7d = activeCustomers.filter((a) => now - new Date(a.createdAt).getTime() <= 7 * day).length;
    const newUsers30d = activeCustomers.filter((a) => now - new Date(a.createdAt).getTime() <= 30 * day).length;

    const totalEarnings = s.providerEvents.reduce((acc, ev) => acc + Number(ev.amountInr || 0), 0);
    const mrr = activePaidEnts.reduce((acc, e) => {
      const plan = s.plans.find((p) => p.id === e.planId);
      return acc + (plan ? (plan.interval === 'annual' ? plan.priceInr / 12 : plan.priceInr) : 0);
    }, 0);

    const byPlan = s.plans.map((p) => {
      const subs = activePaidEnts.filter((e) => e.planId === p.id);
      const evtSum = s.providerEvents.filter((ev) => ev.planId === p.id).reduce((sum, ev) => sum + ev.amountInr, 0);
      return {
        id: p.id,
        name: p.name,
        interval: p.interval,
        priceInr: p.priceInr,
        activeSubscribers: subs.length,
        totalEarningsInr: evtSum,
        sharePct: totalEarnings > 0 ? Number(((evtSum / totalEarnings) * 100).toFixed(1)) : 0
      };
    });

    const byProvider = [
      { key: 'apple_iap', label: 'Apple In-App Purchase' },
      { key: 'google_play', label: 'Google Play Billing' },
      { key: 'razorpay', label: 'Razorpay (UPI / Cards)' }
    ].map((pd) => {
      const subs = activePaidEnts.filter((e) => e.provider === pd.key).length;
      const sum = s.providerEvents.filter((ev) => ev.provider === pd.key).reduce((a, ev) => a + ev.amountInr, 0);
      return {
        provider: pd.key,
        label: pd.label,
        activeSubscribers: subs,
        totalEarningsInr: sum,
        sharePct: totalEarnings > 0 ? Number(((sum / totalEarnings) * 100).toFixed(1)) : 0
      };
    });

    const recentPayments = s.providerEvents.slice(0, 6).map((ev) => {
      const acc = s.accounts.find((a) => a.id === ev.accountId);
      const plan = s.plans.find((p) => p.id === ev.planId);
      return {
        id: ev.id,
        accountName: acc?.displayName || 'Member',
        accountEmail: acc?.email || '',
        provider: ev.provider,
        planName: plan?.name || 'Palate Premium',
        amountInr: ev.amountInr,
        status: ev.status,
        processedAt: ev.processedAt
      };
    });

    const recentUsers = [...activeCustomers]
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
      .slice(0, 6)
      .map((a) => ({
        id: a.id,
        displayName: a.displayName,
        email: a.email,
        avatarUrl: a.avatarUrl,
        tier: paidIds.has(a.id) ? 'premium' : 'free',
        status: a.status,
        isNew7d: now - new Date(a.createdAt).getTime() <= 7 * day,
        createdAt: a.createdAt
      }));

    return {
      kpis: {
        totalCustomers: activeCustomers.length,
        activeUsers: activeStanding.length,
        newUsersToday,
        newUsers7d,
        newUsers30d,
        freeUsers,
        activePaidMembers: activePaidEnts.length,
        premiumConversionPct: activeCustomers.length > 0 ? Number(((activePaidEnts.length / activeCustomers.length) * 100).toFixed(1)) : 0,
        totalMembershipEarningsInr: Number(totalEarnings.toFixed(2)),
        estimatedMonthlyRevenueInr: Number(mrr.toFixed(2)),
        estimatedAnnualRunRateInr: Number((mrr * 12).toFixed(2)),
        publishedCities: s.cities.filter((c) => c.status === 'published').length,
        publishedVenues: 156,
        aiMonthlyUsed: s.aiSpend,
        aiMonthlyBudget: s.aiConfig.monthlyHardBudget,
        aiCurrency: s.aiConfig.currency,
        aiRequestsTotal: s.aiReqCount,
        totalBookmarks: s.bookmarks.length,
        approvedReviews: s.reviews.filter((r) => r.moderationStatus === 'approved').length
      },
      earningsBreakdown: {
        byPlan,
        byProvider,
        recentPayments,
        autoRenewCount: activePaidEnts.filter((e) => e.autoRenew !== false).length
      },
      userPulse: {
        totalCustomers: activeCustomers.length,
        activeUsers: activeStanding.length,
        newUsersToday,
        newUsers7d,
        newUsers30d,
        freeUsers,
        paidUsers: activePaidEnts.length,
        suspendedUsers: activeCustomers.filter((a) => a.status === 'suspended').length,
        deletedUsers: customers.filter((a) => a.status === 'deleted').length,
        aiConsentedUsers: s.aiConsents.filter((c) => c.granted).length,
        verifiedContactUsers: activeCustomers.filter((a) => a.emailVerified || a.phoneVerified).length,
        recentUsers
      },
      featurePulse: {
        cities: s.cities.map((c) => ({
          id: c.id,
          name: c.name,
          status: c.status,
          venueCount: c.status === 'published' ? 78 : 0
        })),
        editorialWeight: s.rankingConfig.editorialWeight,
        communityWeight: s.rankingConfig.communityWeight,
        minRatingThreshold: s.rankingConfig.minRatingThreshold,
        rankingOverridesCount: s.rankingOverrides.length,
        totalReviews: s.reviews.length,
        approvedReviews: s.reviews.filter((r) => r.moderationStatus === 'approved').length,
        hiddenReviews: s.reviews.filter((r) => r.moderationStatus === 'hidden').length,
        aiModelName: s.aiConfig.modelName,
        aiDailyLimit: s.aiConfig.memberDailyLimit,
        aiMonthlyLimit: s.aiConfig.memberMonthlyLimit
      },
      analyticsSeries: {
        revenueTrend: [
          { label: 'Aug', earningsInr: 1196, mrrInr: 598, paidMembers: 2 },
          { label: 'Sep', earningsInr: 1794, mrrInr: 897, paidMembers: 3 },
          { label: 'Oct', earningsInr: 2697, mrrInr: 1196, paidMembers: 4 },
          { label: 'Nov', earningsInr: 3297, mrrInr: 1395, paidMembers: 4 },
          { label: 'Dec', earningsInr: Number(totalEarnings.toFixed(2)), mrrInr: Number(mrr.toFixed(2)), paidMembers: activePaidEnts.length }
        ],
        userGrowth: [
          { label: 'Wk 1', activeUsers: 3, newUsers: 2 },
          { label: 'Wk 2', activeUsers: 4, newUsers: 1 },
          { label: 'Wk 3', activeUsers: 5, newUsers: 2 },
          { label: 'Wk 4', activeUsers: 6, newUsers: 2 },
          { label: 'Now', activeUsers: activeStanding.length, newUsers: newUsers7d }
        ]
      },
      attentionQueue: {
        pendingReviews: s.reviews.filter((r) => r.moderationStatus === 'pending' || r.pendingStars != null).length,
        openReports: s.abuseReports.filter((r) => r.status === 'open').length,
        pendingDeletions: s.deletionRequests.length,
        recentImportErrors: 0
      }
    };
  }

  // --- CITIES ---
  if (method === 'GET' && path === '/admin/cities') {
    return {
      cities: s.cities.map((c) => {
        const cv = s.venues.filter((v) => v.cityId === c.id);
        const pub = cv.filter((v) => v.status === 'published');
        const vIds = new Set(cv.map((v) => v.id));
        const revCount = s.reviews.filter((r) => vIds.has(r.venueId) && r.moderationStatus === 'approved').length;
        const avgScore = pub.length > 0 ? Number((pub.reduce((acc, v) => acc + v.karanScore, 0) / pub.length).toFixed(2)) : null;
        return {
          ...c,
          affectedVenueCount: c.status === 'published' ? Math.max(78, cv.length) : cv.length,
          publishedVenueCount: c.status === 'published' ? Math.max(78, pub.length) : pub.length,
          featuredVenueCount: pub.filter((v) => v.isFeatured).length,
          avgKaranScore: avgScore,
          approvedReviewCount: revCount,
          topVenueName: pub[0]?.name || null
        };
      })
    };
  }
  if (method === 'POST' && path === '/admin/cities') {
    const city = { id: String(body.name || 'city').toLowerCase().replace(/[^a-z0-9]+/g, '-'), ...body };
    s.cities.push(city);
    logAction('karan@savofood.in', 'CITY_CREATE', 'city', city.id, `Created ${city.name}`);
    return { city };
  }
  if (method === 'PATCH' && path.startsWith('/admin/cities/')) {
    const cid = path.split('/').pop()!;
    const city = s.cities.find((c) => c.id === cid);
    if (city) Object.assign(city, body);
    logAction('karan@savofood.in', 'CITY_UPDATE', 'city', cid, `Updated status to ${body.status}`);
    return { city };
  }

  // --- VENUES ---
  if (method === 'GET' && path === '/admin/venues') {
    const q = (qp.get('q') || '').toLowerCase();
    const cid = qp.get('cityId') || '';
    const st = qp.get('status') || '';
    const filtered = s.venues
      .filter((v) => !cid || v.cityId === cid)
      .filter((v) => !st || v.status === st)
      .filter((v) => !q || `${v.name} ${v.locality} ${(v.cuisines || []).join(' ')}`.toLowerCase().includes(q))
      .map((v) => {
        const approved = s.reviews.filter((r) => r.venueId === v.id && r.moderationStatus === 'approved' && r.approvedStars != null);
        const count = approved.length;
        const avg = count > 0 ? Number((approved.reduce((acc, r) => acc + r.approvedStars, 0) / count).toFixed(1)) : null;
        return { ...v, avgPriceForTwo: (v as any).avgPriceForTwo || 1200, communityCount: count, communityAvgStars: avg };
      });
    return { total: filtered.length, venues: filtered };
  }
  if (method === 'POST' && path === '/admin/venues') {
    const v = { id: `${body.cityId || 'mumbai'}_v_${Date.now()}`, galleryUrls: [VENUE_IMAGES[0]], dishes: [], status: 'published', isRankingEligible: true, ...body };
    s.venues.unshift(v);
    logAction('karan@savofood.in', 'VENUE_CREATE', 'venue', v.id, `Created ${v.name}`);
    return { venue: v };
  }
  if (method === 'PATCH' && path.startsWith('/admin/venues/')) {
    const vid = path.split('/').pop()!;
    const v = s.venues.find((x) => x.id === vid);
    if (v) Object.assign(v, body);
    logAction('karan@savofood.in', 'VENUE_UPDATE', 'venue', vid, `Updated ${v?.name || vid}`);
    return { venue: v };
  }

  // --- IMPORTS ---
  if (method === 'GET' && path === '/admin/imports/jobs') {
    return { jobs: s.importJobs };
  }
  if (method === 'POST' && path === '/admin/imports/preview') {
    return {
      preview: {
        previewId: 'prev-offline-1',
        totalRows: 3,
        validRows: 3,
        errorCount: 0,
        rows: [
          { rowNumber: 1, name: 'Bandra Smokehouse', city: 'Mumbai', status: 'new', errors: [] },
          { rowNumber: 2, name: 'Bombay Canteen', city: 'Mumbai', status: 'existing_update', errors: [] },
          { rowNumber: 3, name: 'Jamavar Delhi', city: 'Delhi', status: 'new', errors: [] }
        ]
      }
    };
  }
  if (method === 'POST' && path === '/admin/imports/commit') {
    const job = { id: `imp-${Date.now()}`, filename: 'offline-import.csv', status: 'completed', createdCount: 2, updatedCount: 1, errorCount: 0, createdAt: new Date().toISOString() };
    s.importJobs.unshift(job);
    logAction('karan@savofood.in', 'IMPORT_COMMIT', 'import', job.id, 'Committed offline preview');
    return { job };
  }

  // --- RANKINGS ---
  if (method === 'GET' && path === '/admin/rankings') {
    const cityId = qp.get('cityId') || 'mumbai';
    return {
      config: s.rankingConfig,
      overrides: s.rankingOverrides.map((o) => {
        const v = s.venues.find((x) => x.id === o.venueId);
        return { ...o, venueName: v?.name || o.venueId, venueLocality: v?.locality || '' };
      }),
      eligibleVenues: s.venues.filter((v) => v.cityId === cityId && v.status === 'published'),
      preview: computeRankings(cityId)
    };
  }
  if (method === 'PUT' && path === '/admin/rankings/config') {
    Object.assign(s.rankingConfig, body);
    logAction('karan@savofood.in', 'RANKING_CONFIG_UPDATE', 'ranking_config', 'global', `Updated split ${s.rankingConfig.editorialWeight}/${s.rankingConfig.communityWeight}`);
    return { config: s.rankingConfig };
  }
  if (method === 'POST' && path === '/admin/rankings/override') {
    const idx = s.rankingOverrides.findIndex((o) => o.venueId === body.venueId);
    const entry = { venueId: body.venueId, overrideScore: Number(body.overrideScore), reason: body.reason, updatedAt: new Date().toISOString() };
    if (idx >= 0) s.rankingOverrides[idx] = entry;
    else s.rankingOverrides.push(entry);
    logAction('karan@savofood.in', 'RANKING_OVERRIDE_SET', 'venue', body.venueId, body.reason);
    return { override: entry };
  }
  if (method === 'DELETE' && path.startsWith('/admin/rankings/override/')) {
    const vid = path.split('/').pop()!;
    s.rankingOverrides = s.rankingOverrides.filter((o) => o.venueId !== vid);
    logAction('karan@savofood.in', 'RANKING_OVERRIDE_CLEAR', 'venue', vid, 'Cleared override');
    return { cleared: true };
  }

  // --- MODERATION ---
  if (method === 'GET' && path === '/admin/moderation') {
    const reviews = s.reviews.map((r) => {
      const v = s.venues.find((x) => x.id === r.venueId);
      const a = s.accounts.find((x) => x.id === r.accountId);
      return {
        ...r,
        venueName: v?.name || r.venueId,
        venueLocality: v?.locality || '',
        venueCityId: v?.cityId || '',
        venuePhotoUrl: v?.galleryUrls?.[0] || null,
        authorName: a?.displayName || 'Member',
        authorEmail: a?.email || '',
        authorAvatarUrl: a?.avatarUrl || null
      };
    });
    const reports = s.abuseReports.map((rep) => {
      const rev = s.reviews.find((r) => r.id === rep.reviewId);
      const v = rev ? s.venues.find((x) => x.id === rev.venueId) : null;
      const author = rev ? s.accounts.find((a) => a.id === rev.accountId) : null;
      const reporter = s.accounts.find((a) => a.id === rep.reporterId);
      return { ...rep, venueName: v?.name || 'Venue', authorName: author?.displayName || 'Member', reporterName: reporter?.displayName || 'Member', reporterEmail: reporter?.email || '' };
    });
    return {
      reviews,
      reports,
      summary: {
        total: reviews.length,
        approved: reviews.filter((r) => r.moderationStatus === 'approved').length,
        pending: reviews.filter((r) => r.moderationStatus === 'pending' || r.pendingStars != null).length,
        hidden: reviews.filter((r) => r.moderationStatus === 'hidden').length,
        removed: reviews.filter((r) => r.moderationStatus === 'removed').length,
        openReports: reports.filter((r) => r.status === 'open').length,
        resolvedReports: reports.filter((r) => r.status === 'resolved').length
      }
    };
  }
  if (method === 'POST' && path.startsWith('/admin/moderation/reviews/')) {
    const rid = path.split('/').pop()!;
    const rev = s.reviews.find((r) => r.id === rid);
    if (rev) {
      if (body.decision === 'approve') {
        if (rev.pendingStars != null) {
          rev.approvedStars = rev.pendingStars;
          rev.approvedText = rev.pendingText;
          if (rev.pendingPhotoUrl) rev.approvedPhotoUrl = rev.pendingPhotoUrl;
          rev.pendingStars = null;
          rev.pendingText = null;
          rev.pendingPhotoUrl = null;
        }
        rev.moderationStatus = 'approved';
      } else {
        rev.moderationStatus = body.decision === 'remove' ? 'removed' : 'hidden';
      }
      rev.moderationReason = body.reason || 'Moderated offline';
      rev.updatedAt = new Date().toISOString();
      logAction('karan@savofood.in', `REVIEW_${String(body.decision).toUpperCase()}`, 'review', rid, rev.moderationReason);
    }
    return { review: rev };
  }
  if (method === 'POST' && path.startsWith('/admin/moderation/reports/') && path.endsWith('/resolve')) {
    const repId = path.split('/')[4];
    const rep = s.abuseReports.find((r) => r.id === repId);
    if (rep) rep.status = 'resolved';
    return { report: rep };
  }

  // --- USERS & USER DETAIL ---
  if (method === 'GET' && path === '/admin/users') {
    const q = (qp.get('q') || '').toLowerCase();
    const tier = qp.get('tier') || 'all';
    const status = qp.get('status') || 'all';
    const paidIds = new Set(s.entitlements.filter((e) => e.status === 'active').map((e) => e.accountId));
    const list = s.accounts
      .filter((a) => a.role !== 'super_admin')
      .map((a) => ({
        ...a,
        effectiveTier: paidIds.has(a.id) ? 'premium' : 'free',
        reviewCount: s.reviews.filter((r) => r.accountId === a.id).length,
        bookmarkCount: s.bookmarks.filter((b) => b.accountId === a.id).length,
        totalSpentInr: s.providerEvents.filter((ev) => ev.accountId === a.id).reduce((sum, ev) => sum + ev.amountInr, 0),
        isNew7d: now - new Date(a.createdAt).getTime() <= 7 * day
      }));

    return {
      summary: {
        total: list.filter((u) => u.status !== 'deleted').length,
        active: list.filter((u) => u.status === 'active').length,
        suspended: list.filter((u) => u.status === 'suspended').length,
        premium: list.filter((u) => u.effectiveTier === 'premium').length,
        free: list.filter((u) => u.effectiveTier === 'free').length,
        new7d: list.filter((u) => u.isNew7d).length
      },
      users: list
        .filter((u) => !q || `${u.displayName} ${u.email} ${u.phone}`.toLowerCase().includes(q))
        .filter((u) => tier === 'all' || u.effectiveTier === tier)
        .filter((u) => (status === 'all' ? true : status === 'new7d' ? u.isNew7d : u.status === status))
    };
  }

  if (method === 'GET' && path.startsWith('/admin/users/')) {
    const id = path.split('/').pop()!;
    const acc = s.accounts.find((a) => a.id === id);
    if (!acc) return { user: s.accounts[2], entitlements: [], payments: [], totalSpentInr: 0, reviews: [], bookmarks: [], aiUsage: { requestCount: 0, totalCostInr: 0 }, recentLogs: [] };
    const ents = s.entitlements.filter((e) => e.accountId === id).map((e) => ({ ...e, planName: s.plans.find((p) => p.id === e.planId)?.name || 'Complimentary VIP Pass' }));
    const payments = s.providerEvents.filter((ev) => ev.accountId === id);
    const totalSpentInr = payments.reduce((sum, ev) => sum + ev.amountInr, 0);
    const reviews = s.reviews.filter((r) => r.accountId === id).map((r) => {
      const v = s.venues.find((x) => x.id === r.venueId);
      return { ...r, venueName: v?.name || r.venueId, venueLocality: v?.locality || '' };
    });
    const bookmarks = s.bookmarks.filter((b) => b.accountId === id).map((b) => {
      const v = s.venues.find((x) => x.id === b.venueId);
      return { ...b, venueName: v?.name || b.venueId, locality: v?.locality || '', cityId: v?.cityId || '', karanScore: v?.karanScore };
    });
    const consent = s.aiConsents.find((c) => c.accountId === id);
    return {
      user: {
        ...acc,
        effectiveTier: ents.some((e) => e.status === 'active') ? 'premium' : 'free',
        aiConsentGranted: Boolean(consent?.granted),
        isNew7d: now - new Date(acc.createdAt).getTime() <= 7 * day
      },
      entitlements: ents,
      payments,
      totalSpentInr,
      reviews,
      bookmarks,
      aiUsage: { requestCount: acc.role === 'premium' ? randInt(3, 12) : 0, totalCostInr: acc.role === 'premium' ? 1.45 : 0 },
      recentLogs: s.auditLogs.filter((l) => l.targetId === id)
    };
  }

  if (method === 'PATCH' && path.startsWith('/admin/users/')) {
    const id = path.split('/').pop()!;
    const acc = s.accounts.find((a) => a.id === id);
    if (acc) Object.assign(acc, body);
    logAction('karan@savofood.in', 'USER_PROFILE_UPDATE', 'account', id, 'Updated user profile');
    return { user: acc };
  }

  if (method === 'POST' && path.startsWith('/admin/users/') && path.endsWith('/status')) {
    const id = path.split('/')[3];
    const acc = s.accounts.find((a) => a.id === id);
    if (acc) {
      acc.status = body.status;
      acc.suspensionReason = body.status === 'suspended' ? body.reason : null;
      logAction('karan@savofood.in', body.status === 'suspended' ? 'USER_SUSPEND' : 'USER_REINSTATE', 'account', id, body.reason || '');
    }
    return { user: acc };
  }

  if (method === 'POST' && path.startsWith('/admin/users/') && path.endsWith('/actions')) {
    const id = path.split('/')[3];
    const acc = s.accounts.find((a) => a.id === id);
    if (body.action === 'grant_complimentary' && acc) {
      s.entitlements.unshift({ id: `ent-${Date.now()}`, accountId: id, planId: null, provider: 'complimentary', status: 'active', isComplimentary: true, autoRenew: false, paidStartAt: new Date(now).toISOString(), paidEndAt: new Date(now + Number(body.days || 30) * day).toISOString() });
      acc.role = 'premium';
      logAction('karan@savofood.in', 'USER_GRANT_COMPLIMENTARY', 'account', id, body.reason || 'VIP grant');
      return { ok: true, message: `Granted ${body.days || 30}-day complimentary VIP pass.` };
    }
    if (body.action === 'toggle_ai_consent') {
      let c = s.aiConsents.find((x) => x.accountId === id);
      if (!c) { c = { accountId: id, granted: true }; s.aiConsents.push(c); }
      else c.granted = !c.granted;
      return { ok: true, message: `AI consent ${c.granted ? 'enabled' : 'withdrawn'}.` };
    }
    if (body.action === 'revoke_sessions') {
      logAction('karan@savofood.in', 'USER_SESSIONS_REVOKED', 'account', id, 'Sessions reset');
      return { ok: true, message: 'Active sessions revoked.' };
    }
    if (body.action === 'moderate_review') {
      const rev = s.reviews.find((r) => r.id === body.reviewId);
      if (rev) rev.moderationStatus = body.decision === 'approve' ? 'approved' : 'hidden';
      return { ok: true, message: 'Review status updated.' };
    }
    if (body.action === 'delete_account' && acc) {
      acc.status = 'deleted';
      return { ok: true, message: 'Account marked deleted.' };
    }
    return { ok: true };
  }

  // --- WEBSITE / SUBSCRIPTIONS / AI / BRANDING / AUDIT ---
  if (method === 'GET' && path === '/admin/website') {
    return {
      website: s.websiteConfig,
      publicPages: [
        { code: 'WEB-01', name: 'Home / Landing Page', path: '/' },
        { code: 'WEB-02', name: 'Privacy Policy', path: '/privacy' },
        { code: 'WEB-03', name: 'Terms & Conditions', path: '/terms' },
        { code: 'WEB-04', name: 'Refund & Cancellation Policy', path: '/refund' },
        { code: 'WEB-05', name: 'Contact / Support', path: '/support' },
        { code: 'WEB-06', name: 'Delete Account (Standalone Web)', path: '/delete-account' }
      ]
    };
  }
  if (method === 'PUT' && path === '/admin/website') {
    Object.assign(s.websiteConfig, body);
    return { website: s.websiteConfig };
  }

  if (method === 'GET' && path === '/admin/subscriptions') {
    const ents = s.entitlements.map((e) => {
      const acc = s.accounts.find((a) => a.id === e.accountId);
      const plan = s.plans.find((p) => p.id === e.planId);
      return { ...e, memberName: acc?.displayName || 'Member', memberEmail: acc?.email || '', memberAvatarUrl: acc?.avatarUrl || null, planName: plan?.name || 'Complimentary VIP Pass' };
    });
    const evs = s.providerEvents.map((ev) => {
      const acc = s.accounts.find((a) => a.id === ev.accountId);
      const plan = s.plans.find((p) => p.id === ev.planId);
      return { ...ev, memberName: acc?.displayName || 'Member', memberEmail: acc?.email || '', planName: plan?.name || 'Palate Premium' };
    });
    const activePaid = ents.filter((e) => !e.isComplimentary && e.status === 'active');
    return {
      entitlements: ents,
      providerEvents: evs,
      plans: s.plans.map((p) => ({ ...p, activeSubscribers: activePaid.filter((e) => e.planId === p.id).length })),
      eligibleMembers: s.accounts.filter((a) => a.role !== 'super_admin' && a.status === 'active'),
      summary: {
        activePaid: activePaid.length,
        complimentaryCount: ents.filter((e) => e.isComplimentary && e.status === 'active').length,
        grossEarningsInr: evs.reduce((sum, ev) => sum + ev.amountInr, 0),
        mrrInr: Number(activePaid.reduce((sum, e) => { const p = s.plans.find((x) => x.id === e.planId); return sum + (p ? (p.interval === 'annual' ? p.priceInr / 12 : p.priceInr) : 0); }, 0).toFixed(2)),
        autoRenewCount: activePaid.filter((e) => e.autoRenew !== false).length
      }
    };
  }
  if (method === 'POST' && path === '/admin/subscriptions/complimentary') {
    s.entitlements.unshift({ id: `ent-${Date.now()}`, accountId: body.accountId, planId: null, provider: 'complimentary', status: 'active', isComplimentary: true, autoRenew: false, paidStartAt: new Date(now).toISOString(), paidEndAt: new Date(now + Number(body.days || 30) * day).toISOString() });
    return { ok: true };
  }
  if (method === 'POST' && path.startsWith('/admin/subscriptions/') && path.endsWith('/refresh')) {
    return { ok: true };
  }
  if (method === 'POST' && path.startsWith('/admin/subscriptions/') && path.endsWith('/revoke')) {
    const id = path.split('/')[3];
    const ent = s.entitlements.find((e) => e.id === id);
    if (ent) { ent.status = ent.isComplimentary ? 'revoked' : 'cancelled'; ent.autoRenew = false; }
    return { entitlement: ent };
  }
  if (method === 'PATCH' && path.startsWith('/admin/subscriptions/plans/')) {
    const id = path.split('/').pop()!;
    const p = s.plans.find((x) => x.id === id);
    if (p && body.priceInr) p.priceInr = Number(body.priceInr);
    return { plan: p };
  }

  if (method === 'GET' && path === '/admin/ai') {
    return {
      config: s.aiConfig,
      summary: {
        currency: s.aiConfig.currency,
        monthlyAppUsed: s.aiSpend,
        monthlyHardBudget: s.aiConfig.monthlyHardBudget,
        monthlyRemainingBudget: Number((s.aiConfig.monthlyHardBudget - s.aiSpend).toFixed(2))
      }
    };
  }
  if (method === 'PUT' && path === '/admin/ai/config') {
    Object.assign(s.aiConfig, body);
    return { config: s.aiConfig };
  }

  if (method === 'GET' && path === '/admin/branding-policies') {
    return { branding: s.brandingConfig, policies: s.policyVersions };
  }
  if (method === 'PUT' && path === '/admin/branding') {
    Object.assign(s.brandingConfig, body);
    return { branding: s.brandingConfig };
  }

  if (method === 'GET' && path === '/admin/deletions') {
    return { deletionRequests: s.deletionRequests };
  }

  if (method === 'GET' && path === '/admin/audit-logs') {
    return { logs: s.auditLogs };
  }

  return {};
}
