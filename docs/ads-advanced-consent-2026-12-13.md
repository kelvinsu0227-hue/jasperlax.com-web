# Google Ads advanced consent mode — local implementation

2026-12-13. Base Web 1.4.43. Release Web 1.4.44 explicitly authorized by owner on 2026-12-13; production verification pending deployment.

## Scope
Only src/analytics.mjs runtime changes. Banner, all page content/layout/buttons, phone number, WhatsApp drafts, booking routing and contact matching unchanged. Three supplied conversion labels unchanged. No additional third-party loader. Local and Sites hosts remain isolated from production measurement.

On production, default denied precedes both GA4 and Ads configs, followed by the existing single AW tag loader. Valid saved consent is applied before config. Ads conversions dispatch for WhatsApp, phone and new-booking entry clicks for every consent state, with beacon and no value/currency/dedup. GA4 custom interaction events retain their analytics-consent gate. Initial page_view uses Google consent mode. Revocation updates consent and retains existing tracking-cookie cleanup without ga-disable blocking cookieless measurement.

## Executed validation
- node --test tests/*.test.mjs: 38 passed, zero failures. Covers fresh/expired/inaccessible storage, consent transition and saved preferences, all three labels in four consent states, single loader/config, beacon, no monetary fields/PII, non-production isolation and booking exclusions.
- npm run build: passed, 198 prerendered pages and crawlable HTML/canonical/price/WhatsApp checks. Existing large-bundle and unused MapPin warnings remain.
- Chrome local preview: home, /routes/los-angeles-lax/, /zh/ at 390x844. Original consent buttons visible; Analytics only and Allow analytics & ads close banner and persist across local page navigation. No WhatsApp links were clicked during this revision's tests.
- Screenshots: ../../ads-consent-verification-2026-12-13/local-mobile-home.jpg, local-mobile-la-route.jpg, local-mobile-zh.jpg. These are UI evidence, NOT Network evidence.

## Unverified
Fresh incognito production request endpoint, gcs=G100/G101/G111 and absence of _gcl_* cookies: UNVERIFIED. This change has not been published and localhost deliberately does not load production Google tags. Unit event-queue tests do not prove Google network delivery or browser cookie behavior. The requested live three-state/three-page/mobile Network matrix remains pending release.

No new Google Ads account actions or scheduled checks after the revised brief. Claude handles Ads backend validation 24–48 hours after release. Signals do not guarantee attributed conversions or model eligibility; clicks are not completed inquiries/orders.

## References
https://developers.google.com/tag-platform/security/guides/consent
https://developers.google.com/tag-platform/security/concepts/consent-mode

## Next step
Owner has now explicitly authorized release. Publish to original JasperLAX.com, then perform a limited, announced live Network/Cookie check without sending WhatsApp messages or creating bookings.
