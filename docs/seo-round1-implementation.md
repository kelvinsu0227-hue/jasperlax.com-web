# SEO round 1 — Web 1.4.43

Owner-authorized implementation and production publication, 2026-12-11 America/Los_Angeles. Attached brief is copied to seo-round1-brief.md; later direct owner timing clarification takes precedence.

## Implemented
- Five-language home title/description and matching OG/Twitter metadata. Visible hero unchanged.
- Consent-gated interaction events now carry page_path (no query/fragment), site_language and allowlisted cta_location. No new monetary values, deduplication, consent defaults or booking destinations.
- Luggage capacity unified across legacy route, vehicle and family copy. llms.txt changed only in its luggage sentence.
- LAX guide: two short pickup answers, terminal table, ride-app/taxi/private-car differences, five visible FAQs with matching JSON-LD, guest pickup card, route links and actual review date. Existing waiting/buffer/Meet & Greet/departure sections retained.
- Rancho: residential pickup focus, owner-confirmed55–65miles, no invented minutes, private shuttle alternative and5route FAQs. ONTfrom$99 is qualified by exact addresses and quote. Existing English comparison guide adds table and compact metadata.
- Charter: existing inclusions/exclusions retained, new200mi/$2perexcessmi, bilingual drivers, unrestricted destinations and airport combinations. Time starts at the earlier of scheduled pickup and actual boarding, with10:00/10:30 and10:00/09:30examples, in all5languages.
- Existing footer provides localized charter links throughout; homepage already has a charter discovery link. No URL or sitemap additions/removals.

## External source review, 2026-12-11
- https://www.flylax.com/lax-airline-list — selected airline examples only; check-in can differ from arrivals. T5 airline/pickup cells left blank rather than guessing during construction.
- https://www.flylax.com/lax-traffic-and-ground-transportation — family pickup outer Arrivals curb, Cell Phone Lots, extra taxi stands. Page contains legacy notices; do not reproduce unrelated alert text.
- https://www.flylax.com/lax-it — free shuttle/walking and commercial/premium exceptions; exact premium product lists omitted because the page mixes old names.
- https://www.flylax.com/parking-at-lax — distinguish free Cell Phone waiting from garage charges.
- https://www.flylax.com/lax-americans-with-disability-act/ada-detail-page — accessible terminal facilities; published maps show elevator/escalator connections.
- https://www.flylax.com/flyaway-bus/fares-tickets and https://metrolinktrains.com/rider-info/general-info/flyaway/ — current dedicated pages both quote$15oneway. Older general LAX pages/search snippets quote$12.75; superseded figure deliberately not used.
- https://www.flylax.com/flyaway-bus/union-station and https://metrolinktrains.com/schedules/ — route connection. https://metrolinktrains.com/fare-change-2026 — fares changed; no verified Rancho-specific rail fare available, so link to current fare rather than invent one.

## Deliberately unpublished / verification limits
- Rancho travel minutes are unconfirmed and omitted.
- Charter examples include stops but no numerical map-mile estimates: no verified door-to-door map result was obtained. Actual route mileage must be confirmed before booking; no promise that an example fits200mi.
- GA4 DebugView, Lighthouse and Google Rich Results results are recorded in the sibling seo-round1-verification release folder. Code tests alone do not prove receipt by Google or rich-result eligibility.

## Measurement procedure (no automation created)
Every Monday record the previous complete Mon–Sun GSC week as preliminary; backfill it the following Monday. Use https://jasperlax.com/ URL-prefix property. Compare28days with explicit dates; nonbrand excludes queries containing jasper.
GA4 Organic Search booking_start and booking_click stay separate, never summed. They measure consented entry clicks, not orders. Track qualified inquiries manually (route+date). Ask how customers found us and retain customer-reported source separately from technical source; allow unknown. Suggested fields: date, channel, route, traveldate, self-reported source, technical source, booked, amount.
Baseline2026-11-11through12-08:53clicks/4572impressions; home25/938;LAXguide9/2039;zhcharter0/148.
