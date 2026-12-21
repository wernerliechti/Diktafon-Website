// Links and facts used across the site. Change them here, not in the pages.

export const SITE_URL = 'https://www.diktafon.ch';
export const APP_URL = 'https://app.diktafon.ch';
export const PLAY_URL = 'https://play.google.com/store/apps/details?id=com.saynode.dictaphone_app';
// Links from the site carry a campaign, so the Play Console shows installs
// that came from the website (Acquisition reports, "utm_source").
export const PLAY_LINK = `${PLAY_URL}&referrer=${encodeURIComponent('utm_source=diktafon.ch&utm_medium=website')}`;
// No country path (/us/), so Apple picks the visitor's own store.
export const APPSTORE_URL = 'https://apps.apple.com/app/id6825006722';
export const APPSTORE_ID = '6825006722';

// Sign-up in the web app with a plan, for the pricing buttons on desktop.
// The route does not exist in the web app yet (see the dictaphone repo).
export type Plan = 'pro' | 'unlimited';
export type Billing = 'monthly' | 'yearly';
export const signupUrl = (plan: Plan, billing: Billing) => `${APP_URL}/signup?plan=${plan}&billing=${billing}`;

// Prices in CHF, as in the pricing table of the project brief.
export const PRICES = {
  pro: { monthly: 3, yearly: 30 },
  unlimited: { monthly: 7, yearly: 70 },
} as const;

// Provider, for the imprint, privacy policy and terms.
export const COMPANY = {
  name: 'Wirre Teilchen GmbH',
  street: 'Tiergarten 1',
  postalCode: '3400',
  city: 'Burgdorf',
  country: 'Switzerland',
  countryCode: 'CH',
  uid: 'CHE-473.363.245',
  email: 'info@diktafon.ch',
} as const;

// Section anchors, as specified in website-buttons.md.
export const ANCHORS = {
  howItWorks: 'how-it-works',
  features: 'features',
  desktop: 'desktop',
  who: 'who',
  pricing: 'pricing',
  faq: 'faq',
  getStarted: 'get-started',
} as const;

export const NAV = [
  { label: 'Features', anchor: ANCHORS.features },
  { label: 'Desktop', anchor: ANCHORS.desktop },
  { label: "Who it's for", anchor: ANCHORS.who },
  { label: 'Pricing', anchor: ANCHORS.pricing },
  { label: 'FAQ', anchor: ANCHORS.faq },
] as const;
