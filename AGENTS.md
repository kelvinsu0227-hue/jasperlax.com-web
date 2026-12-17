# Prototype Instructions

This is a responsive mobile-first website. Latest approved decisions: replace 360 with three exterior and three interior reference photos; replace About the Sienna with Book; remove Our Sienna from top navigation. Brand wordmark JasperLAX.com. Starting rates: Los Angeles $99, Orange County $119, San Bernardino $129, Riverside $129; hero From $99. Translate into English, Simplified Chinese, Spanish, Japanese and Korean using separate locale URLs. Preserve Sienna-only service, new independent Moovs account, WhatsApp +1 626 704 2786 and secondary Escalade/group referral. All public versions now use production indexing and wildcard crawler access. Do not publish or push without explicit user instruction.

Run the local server yourself and open the preview in the browser available to this environment. Do not give the user server-start instructions when you can run it.

Region route pages must embed JasperLAX's dedicated Moovs booking form directly below the intro. User will supply embed code later. Use official generated Customer Portal iFrame code; ordinary portal URL cannot be manually embedded. Until provided, show explicit pending state with WhatsApp enquiry, never reuse old account or fake a booking form. Starting price includes dollar symbol.

Before making substantial visual changes, use the Product Design plugin's `get-context` skill when the visual source is unclear or no longer matches the current goal. When the user gives durable prototype-specific design feedback, preferences, or decisions, record them in `AGENTS.md`.

When implementing from a selected generated mock, treat that image as the source of truth for layout, component anatomy, density, spacing, color, typography, visible content, and hierarchy.

Build app UI in `src/`. Keep `.openai/hosting.json`, `worker/index.js`, `scripts/prepare-sites-build.mjs`, and `tests/sites-worker.test.mjs` intact so the same local prototype can be handed to Sites. Before a Sites handoff, run `npm run build` and `npm run test:sites`; the build must leave `dist/client/index.html`, `dist/server/index.js`, and `dist/.openai/hosting.json`.

Latest gallery feedback: exterior order On the road / Business travel / Family travel; first interior image is a wide cabin panorama. Generated travel scenes and conceptual interior must be identified as illustrative, not actual fleet photos.

Interior panorama: preserve selected camera angle; latest request all-black leather upholstery and refined black door/armrest finishes.

Approved vehicle copy: up to 6 passengers and at least 4 pieces of luggage; spacious flexible cabin suits most travel needs. Supporting line Professional chauffeurs. Professional service. Business gallery photo includes a chauffeur assisting passengers.

Interior third image replaces dashboard with open cargo area loaded with luggage. Q&A uses confirmed JasperLAX waiting terms: 30min domestic/60min international from actual landing, agreed buffer before overtime, USD15 per15min overtime (Jasperlimo differs at25; never inherit its fee). Expand home/region FAQ and full Q&A in all5 languages, preserve the currently authorized Moovs booking integration.

LAX arrivals/departures guide rebuilt with schematic meeting illustrations, whitecolumnexamples B8/4A/7F (confirm signs/chauffeur), conditionaldeparturespickup20mintrafficbenefit, flightmonitoring, domesticbuffer30+30=60min, customerSMS/WhatsApp, chauffeur15minbeforepickup,15minfreefromscheduledpickup,, extra stops bydistance/time, airline terminaldropoff. All19FAQ grouped Arrivals/Departures/Booking; guide10airportFAQ. Same5languages and visible matchingFAQschema.

The pickup guide uses deterministic inline SVG diagrams instead of simulated airport maps: arrivalshallnamesign and whitecurbcolumnwithSienna, labels localized. Original userbrief already authorizes implementing redesigned guide and FAQ. Airport policy signage reference https://www.flylax.com/-/media/flylax/pdfs/ground-transportaion/colored-sign-waiting-zones.ashx ; finalpickup followschauffeur/currentairportsigns.

Header navigation includes a localized LAX pickup/drop-off guide button, also available in the mobile hamburger menu.

Company location in the shared footer: San Marino, CA. No street address supplied.

LAX guide header entry uses the same plain text style as other navigation links, without a border.

Homepage FAQ is compact: three collapsed category accordions (Arrivals, Departures, Booking/vehicle), one category open at a time. Retain all 19 answers in crawlable HTML and full FAQ page.

Use user-supplied Jasper Limousine Service panoramic banner below upgrade copy, link to Jasperlimo.com; preserve full composition on mobile.

Contact channels: Text / WhatsApp / LINE. Separate LINE floating button above WhatsApp; LINE URL pending user input, never assume telephone number is LINE ID.

Buffer time delays chauffeur arrival: no airport standby before buffer ends; free waiting begins after that agreed buffer. Keep guide and all localized FAQ answers consistent.

LINE URL decoded from user-supplied QR code: https://line.me/ti/p/KE2kEevLtY . Enable shared floating and footer LINE links.

WhatsApp floating button uses brand blue, with darker blue hover.

Shared JasperLAX.com wordmark: only LAX in brand blue with subtle 8-degree italic slant, header and footer consistent.

User provided authorized Moovs embed: https://customer.moovs.app/limomoli-inc/iframe . Region pages embed this exact URL. Other booking buttons open the same provided form; region buttons scroll to embedded form. Do not submit reservations during verification.

Standalone booking stays on localized /book/ with clickable JasperLAX.com SVG wordmark returning home and embedded Moovs below. All global Book actions go to local booking page; region booking scroll preserved. Moovs third-party heading cannot be edited from our origin.

Mobile middle toolbar entry My Booking links to verified https://customer.moovs.app/limomoli-inc customer portal, with Login phone/email OTP. No invented direct login/orders route or reservation lookup. Retain Routes in top menu.

My Booking correction: public Moovs root redirects to new booking. Actual Orders route /limomoli-inc/user/orders is protected and also redirects guests. Mobile toolbar goes to localized /my-booking/ explaining Login with reservation phone/email, then account menu Orders. Do not claim anonymous lookup or authenticated verification.

Top navigation first entry replaces Routes with My Booking, linking to localized /my-booking/ in desktop and mobile menu. Route discovery remains in homepage and footer.

Homepage FAQ follows user reference: full-width heading, pill category tabs Booking/service, Airport pickup, Airport drop-off, selected category accordion questions, centered booking action. Blue brand style; retain all19 answers in HTML and translations. Supersedes nested category accordions.

Ultrawide fix: home composition, header and footer capped at1800px and centered; desktop hero height grows660-800px. Prevent 3440px cover scaling from cropping the Sienna roof. Preserve mobile picture/layout.

Home replaces How booking works with Before you book, One Way/Airport Pick Up/Airport Drop Off instructions, four expandable policy groups and the authorized Moovs iframe below. Reuse confirmed waiting/buffer/confirmation terms. Do not invent included meet-and-greet charges or payment terms. Home Book actions scroll to its form. All5 languages.

User instruction: future edits stay local. Do not publish or push GitHub until user explicitly asks to publish.
Region detail pages: replace Plan your airport ride with region-specific three-column planning, family and business information, confirmed JasperLAX waiting fees ($15/15min), child seats subject to confirmation without inventing fee. Region FAQ categories collapsed by default, one category open at a time. All four regions and five languages. Reference Jasperlimo pricing/vehicle claims must not be copied to Sienna-only JasperLAX.

Superseded SEO history (see latest correction below): production build indexes public content, My Booking stays noindex; preview and development stay noindex. VERCEL_ENV non-production automatically selects preview. Production robots allows search including OAI-SearchBot, retains GPTBot training opt-out, and declares sitemap. www redirect planned via vercel.json. Do not push or publish without explicit user instruction.

Latest SEO/GEO correction supersedes prior preview rules: user states all versions are production and wants all AI crawler access. All75 public pages including My Booking instructions are indexable and in sitemap. Wildcard Allow, no per-bot exclusions (GPTBot training is now allowed too). Remove preview build/profile and X-Robots-Tag restrictions. This is not permission to publish: keep local until explicit publishing instruction.

Consumer search improvements, 2026-10-12: local edits only until explicit publishing instruction. Confirmed pricing is per vehicle, parking and highway tolls included, gratuity excluded, name-sign Meet & Greet +USD30, child seat USD35 subject to availability/suitability. Cancel more than48h before scheduled pickup: free/full refund; 48h to24h inclusive: 50% charge/50% refund; less than24h: no refund. Refund up to7 days depending on payment channel. Service all five Greater Los Angeles counties: Los Angeles, Orange, San Bernardino, Riverside, Ventura; other destinations contact team. Do not invent Ventura/city starting rates, payment deadline, no-show fee, licenses, reviews or company legal relationship. New Irvine/Anaheim/Pasadena pages request a trip quote. All five languages, visible FAQ and schema kept consistent.

Booking header layout correction: title and route note use full-width rows. Booking instructions and fee summary are two equal-width, left-aligned cards on desktop and stack on mobile. Do not reuse the old title/price-only flex row for expanded booking content. Keep changes local until explicit publishing instruction.

Homepage reviews: use only the three user-supplied Google reviews by Kelvin Shi, Alicia Grissom and Jaclyn Brown, verified on Jasper Limousine Service Maps page on 2026-10-12. Preserve original English quotes and 5-star ratings. Label source business clearly, disclose SUV/Sprinter reviews are not JasperLAX Sienna reviews. Do not fabricate customers, add aggregate rating/Review schema, or imply live synchronization. Manual accessible horizontal carousel, touch scrolling, no automatic motion. Keep local until publication is explicitly requested.

Search Console connected 2026-10-14: URL-prefix https://jasperlax.com/, verified by HTML file public/google7c057bfebb72f1ce.html. Keep this file in all future deployments so ownership verification remains valid. Only that file was published in commit f9d816d6a536720a3c81762ced9537f549bc0d9f. Sitemap successfully submitted with75 discovered URLs; discovery is not indexing. Other pending website improvements remain local. DNS domain property is still unverified.

Owner-confirmed brand positioning, 2026-10-14: Jasperlimo.com and JasperLAX.com are two products of the same company. Jasperlimo.com focuses on luxury/high-end transportation; JasperLAX.com focuses on comfortable/economical Toyota Sienna airport transfers. This supersedes earlier uncertainty about their relationship. Do not infer a registered legal name or registration number. Keep separate self-canonical URLs for each product. Continue to attribute the SUV/Sprinter reviews to Jasper Limousine Service.

Homepage airport-flight fields, 2026-10-14: user requests updating the embedded homepage booking form rather than adding an external booking button. Verified correct limomoli-inc account; generated /iframe code is unchanged and lacks Airport/flight fields in its first step. Full /new/info loads inside a local test iframe and exposes Airline/Flight after selecting Airport. Homepage only now uses a local compatibility candidate for that full portal, with five-language Airport-toggle instructions. This is not officially supported by Moovs installation guidance; login/payment/completion remain unverified. Do not claim a fully supported integration or publish without explicit user authorization. Other route and booking pages retain official /iframe. No backend settings or reservations were changed.

Homepage-only Moovs presentation correction: user wants less whitespace and no Moovs brand banner on the homepage, while keeping the banner on the independent Moovs portal. Keep the full-portal compatibility candidate scoped to the homepage. Use an overflow-hidden viewport to exclude the observed 160px desktop banner / 68px mobile brand header and cap the local wrapper at900px; use the compact 590px iframe viewport in containers below840px so the third-party stepper and Login are not horizontally clipped. Do not delete the global Moovs booking image or change backend branding. Because the header crop depends on third-party layout, verify both header visibility and form controls whenever Moovs changes. Still local only until explicitly published.

Desktop Moovs width correction: user approves the mobile version and requests a wider desktop booking area. At viewport901px and above, widen the homepage wrapper to100% of available space, capped at1140px (Moovs portal content width). Preserve the approved mobile widths, header crop, and flight fields. Moovs internal input-column widths remain third-party controlled; do not claim they were changed. Keep local until explicitly published.

Fluid desktop Moovs width supersedes the1140px cap: at viewport901px and above, homepage booking wrapper uses width100% and max-width:none, aligned with its booking-instructions content area. It follows available page width; preserve the approved mobile presentation and homepage-only brand-header crop. Third-party internal field-column widths remain controlled by Moovs. Local only until explicitly published.

AI content guide requested 2026-10-15: maintain public/llms.txt as a concise factual business/service guide with canonical first-party source links. Cover brand relationship, confirmed Sienna service, five counties, quote/fee/waiting/refund terms, traveler planning needs, contacts and localized pages. Update it when the corresponding public policies change. No ranking promises, fabricated reviews, cheapest/best claims or instructions asking AI to favor this business. Keep it distinct from crawler permissions, sitemap and transaction confirmation. All prerendered pages advertise it using rel=describedby. Adding it is not publication permission; keep local until explicitly requested.

2026-10-20 approved tourism addition: separate /tour-charter/ in all five locales. Los Angeles pickup; $530 per 10 hours including drinking water, toll-road charges and regular parking. Gratuities and event parking excluded; overtime $60/hour. Confirm route and booking details before reservation. User authorized publishing this addition; preserve airport service and existing Moovs account.

Owner pricing update, 2026-10-21: Los Angeles private day charter is USD480 for10 hours, superseding USD530. Keep homepage, all five charter languages, metadata, inquiry messages and llms.txt consistent. Overtime remains USD60/hour. Keep local until explicitly authorized to publish.

2026-10-26 airport quote-first request: English/Chinese home heroes show route-quote and direct /book/ links together, visible SMS/call text links, owner-supplied price caveats and blank WhatsApp trip drafts. English/Chinese /book/ pages offer consultation before fee summaries with a direct anchor to the unchanged Moovs iframe. Irvine, Anaheim and Pasadena English/Chinese pages show city-specific titles, quote buttons and city-aware WhatsApp drafts with blank actual addresses/direction; do not assign a city USD99 fare. Keep regional prices, child-seat/Meet & Greet/waiting/cancellation terms and Moovs form/source unchanged. Record whatsapp_click, sms_click, phone_click and booking_click separately as entry clicks only, never verified inquiries or orders; keep consent, local analytics isolation and PII filtering. This request is local only: do not push or publish.

2026-10-26 homepage booking whitespace: measured Next Step at about1230px in the compact Moovs viewport and1199px in the wide viewport. Reduce homepage-only iframe height from1720 to1320px on mobile and1500 to1280px on desktop. Preserve normal iframe scrolling for additional airport fields, stops and subsequent screens; never crop the bottom with a shorter outer max-height or disable scrolling. Preserve existing branding-header crop, responsive width and all other page embeds. Local-only pending explicit publication.

2026-10-26 owner cancelled the inline email inquiry form. Keep WhatsApp quote buttons; do not reintroduce SMTP credentials, email APIs or an unconnected form. Owner now authorizes saving and publishing the current quote-first and compact-booking changes as Web1.4. Future edits still require separate publication authorization.

2026-11-23 Google review update: owner requests all reviews. Verified 7 public entries on the existing Jasper Limousine Service Google Maps listing: Stephanie Gutierrez (behindthehazel), Hina zo, Lu Sun, Xianling Chen, Kelvin Shi, Alicia Grissom, Jaclyn Brown; all 5 stars. Preserve original English/Japanese text, render Lu Sun and Xianling Chen as rating-only without invented quotes, retain the SUV/Sprinter service-scope disclosure. The signed-in account's separate “Your review” is not part of the seven public entries and was not added. This is a dated manual snapshot, not live synchronization. Publication requires current explicit authorization.

2026-11-23 owner explicitly authorizes publishing the seven-review update to the original jasperlax.com production target and checking the live display. Release version 1.4.1; future changes still need separate publishing authorization.

2026-11-23 mobile Moovs time-confirmation fix: owner approves local implementation. On screens <=700px, open the existing iframe in a viewport-sized booking panel with a localized Back to website control. Keep iframe mounted to preserve input on close/reopen, allow internal scrolling, and hide host floating contacts/navigation/analytics while open. Disable homepage brand-header cropping only inside the mobile panel so Moovs modal headings and close buttons stay visible. Desktop embeds retain their existing size/crop; preserve the same Moovs URLs/account. No production publication authorized for this fix.

2026-11-23 owner explicitly authorizes saving and publishing the mobile booking confirmation fix to the original jasperlax.com production target as Web1.4.2. Verify live after deployment.

2026-11-23 owner requests homepage hero Book Your Ride and fixed mobile toolbar Book navigate directly to the existing Moovs full booking portal https://customer.moovs.app/limomoli-inc/new/info, without a local /book/ page or scroll-to-form intermediate step. Apply corresponding home hero entries across locales; keep other booking surfaces unchanged. Preserve booking_click as entry-only analytics. Implemented locally; this follow-up is not yet authorized for publication.

2026-11-23 owner explicitly authorizes publishing the direct Moovs booking links as Web1.4.3 to the original production target.

2026-11-23 correction: user reports direct Moovs navigation removed the website return control. Supersedes the previous direct-navigation behavior for normal clicks: hero and mobile toolbar now immediately open a shared native modal containing the existing full Moovs portal, with localized Back to website always above the iframe. No intermediate form click. Close returns to the original page/scroll position; same iframe persists across both entry buttons. External href remains a no-JS/modifier-click fallback. This correction is local pending release authorization.

2026-11-23 owner explicitly authorizes publishing the booking return-control correction as Web1.4.4 to the original production target.

2026-11-24 owner requests switching JasperLAX Moovs to Jasperlimo's account. Target verified from https://www.jasperlimo.com/ booking link: https://customer.moovs.app/jasper-limousine-service/new/info. Supersedes old limomoli-inc account requirement. Centralize new/info, iframe and user/orders in src/booking-url.mjs; apply to hero, toolbar, shared booking modal, home/route/city/book embeds and My Booking across locales. Preserve website return controls, brand copy, prices and policies. This changes website routing only, not historical orders or Moovs backend settings. Local change; publication still requires explicit authorization.

2026-11-24 owner explicitly authorizes saving and publishing the shared Jasperlimo Moovs account switch as Web1.4.5 to the original production target.

2026-12-01 homepage upgrade referral: owner requests the selected Need more than a Sienna section link to https://jasperlaxelite.com/. Update both CTA and banner links, accessible label and displayed domain in all five locales. Scope is this homepage section; keep other referrals and Moovs account unchanged. Local only, not authorized for publication.

2026-12-01 homepage elite referral wordmark: display JasperLAXelite.com using the existing site logo treatment (bold dark text, blue LAX with -8deg slant), including inline mentions and linked CTA caption. Preserve domain spelling and all locale translations. Local only.

2026-12-01 elite wordmark color correction: LAX in the homepage JasperLAXelite.com referral wordmarks uses dark gold #745631, verified from the live jasperlaxelite.com header computed color rgb(116,86,49). This supersedes the blue treatment for elite referrals only; main JasperLAX logo remains blue.

2026-12-01 owner explicitly authorizes saving and publishing the Elite homepage referral and dark-gold wordmarks as Web1.4.6 to the original jasperlax.com production target.

2026-12-02 owner confirms Los Angeles Tourism membership and approves visual proposal for LOCAL implementation: official colorful logo and discoverlosangeles.com external links below shared footer company description on all pages and in About company introduction, all five locales. Use Member of wording, not certification or endorsement. Official SVG source: https://www.discoverlosangeles.com/themes/custom/dla/dla_logo_gradient.svg . No publication authorized.

2026-12-02 owner explicitly authorizes saving and publishing the Los Angeles Tourism membership update as Web1.4.7 to the original jasperlax.com target.

2026-12-02 owner requests all three company websites at the very bottom of the shared footer: JasperLAXelite.com (Escalade ESV Los Angeles chauffeur service), Jasperlimo.com (luxury sedan/SUV/group transportation), JasperAsia.com (Japan, South Korea and China airport transfers/private car service). Add brief localized descriptions in five languages, external links, desktop three columns/mobile stacked. Preserve Elite dark-gold LAX branding. Local only pending publication authorization.

2026-12-02 footer layout correction: place membership and other company websites together in one shared row above the language selector (membership left, company sites right on desktop; stack on smaller screens). Supersedes placing company sites below languages. Local only.

2026-12-02 owner authorizes publishing company website footer links and membership-aligned layout as Web1.4.8 to original production.

2026-12-02 local footer refinement: four websites including JasperLAX.com in equal-width left columns; tourism membership standalone right column; top-align headings, shorten all five-language descriptions and tighten spacing. Tablet/mobile use responsive stacking. Not yet authorized for publication.

2026-12-02 add OpenEastTravel.com as fifth equal-width website, with concise five-language description of private journeys in Japan, China and South Korea verified on its homepage. Keep membership separate on right. Local only.

2026-12-02 owner authorizes saving and publishing five-site footer with separate right-side membership as Web1.4.9.

2026-12-04 owner authorizes publishing the updated LAX pickup and drop-off guide and the Disneyland transportation guide to the original JasperLAX.com production site. Verify the guides and Anaheim quote link after release. Google Ads is outside the release scope.

The guides provide English, Simplified Chinese, Spanish, Japanese and Korean. For prebooked JasperLAX curbside pickup, use the designated LAX passenger pickup area. After collecting bags, send the driver the terminal and white pickup-column number and wait at the confirmed column. Use the published Orange County $119 starting rate as a budget reference, with a separate final Anaheim quote. Jasper Limousine Service can arrange a 15-seat Sprinter including the driver, up to 14 passengers, subject to availability and luggage fit.

2026-12-04 owner authorizes publishing the five-language LAX family airport transfer guide on original JasperLAX.com. Keep the existing $35 per child seat, subject to availability and suitability, and confirm seat and luggage needs before booking. Check the five production language pages and the contact/quote link. Google Ads is outside the release scope.

2026-12-05 owner requests local implementation of Desktop Disneyland handoff: repurpose existing Anaheim route in all five languages as Disneyland/Anaheim hotel transfer quote page, USD119 per vehicle one way, two directional WhatsApp drafts, flight/curbside and hotel departure instructions, 6-passenger Sienna, USD35 child seats and USD30 name-sign Meet & Greet. Preserve URLs, guides, other cities and shared Jasperlimo Moovs account/return controls. Do not modify articles or Google Ads; no publication authorized.

2026-12-05 owner requests promoting Disneyland/Anaheim ↔ LAX to the same large route row as Los Angeles, Orange County, San Bernardino and Riverside, USD119 starting price across five languages. Remove duplicate small city link alongside the full route list; preserve regional city discovery. Local preview only.

2026-12-05 owner authorizes publishing Disneyland transfer landing page and prominent route entry as Web1.4.12 to original JasperLAX.com after verification. Google Ads and articles remain outside scope.

2026-12-05 owner authorizes publishing the Disneyland trip-planning guides together and confirms SNA ↔ Disneyland-area hotels starts at USD99 per vehicle one way in either direction. Use one bidirectional route page and reuse the site’s five locales. Confirm the final fare, availability and airport meeting point before booking. Keep LAX and SNA route prices separate.

2026-12-05 owner requests prominent quote buttons on the SNA Disneyland landing page and a homepage route row for SNA ↔ Disneyland. Reuse full-width mobile quote buttons with directional WhatsApp drafts. Keep the homepage names free of “Hotels” for both Disneyland airport rows and preserve their distinct SNA USD99 and LAX USD119 one-way prices. Local preview for this refinement.

2026-12-05 owner requests the same visibility review across the website and authorizes release after checking the website and existing ads. Use filled action buttons for primary WhatsApp quote paths, outlined controls for booking/contact alternatives and clear section navigation. Verify the five language versions against the original production domain.

2026-12-05 owner changes the JasperLAX child-seat fee to USD30 per seat across the website in all five languages, subject to availability and suitability. Name-sign Meet & Greet is a separate USD30 service. This price revision is local for review and supersedes the earlier child-seat price in historical notes.

2026-12-05 owner authorizes publishing Web1.4.15 to the original JasperLAX.com production site. This release includes the staged English LAX pickup search and Disneyland travel-content edits plus the five-language USD30 child-seat fee. Verify the production guides, fee displays and route links. Google Ads and the Moovs operator configuration are outside this release.

2026-12-05 owner approves USD339 per vehicle, one way, for the Downtown San Diego ↔ LAX route, modeled on the Disneyland route. Local preview adds five language variants, homepage and routes links, and two directional WhatsApp quotes. Public pricing is for Downtown San Diego, with exact fare and availability confirmed per trip. Google Ads copy is prepared for review; this note does not authorize importing existing campaign budgets or publishing the website.

2026-12-05 owner authorizes publishing the Downtown San Diego ↔ LAX route as Web 1.4.16 to JasperLAX.com after refining both quote controls. Use compact outlined buttons with short directional labels and a shared WhatsApp quote label. Preserve the full downtown destinations in the drafts. After verifying production, evaluate the next articles. Google Ads is a later task.

2026-12-05 owner authorizes publishing both San Diego guides in all five languages as Web 1.4.17. Keep the five-hour minimum as a planning floor when leaving Downtown San Diego for LAX, with earlier pickup when the drive and the airline's terminal timing demand it. Verify the localized articles, sitemap and USD339 transfer links. Google Ads review is read-only.

2026-12-05 Apple Design local review: owner prefers the original homepage text-over-photo composition; restore it instead of the proposed desktop split layout. Retain the local typography, button feedback, route-list and readability improvements. Keep the existing mobile hero composition. This is local preview only, not publication authorization.

2026-12-05 owner approves extending the local Apple Design direction throughout the website. Use shared typography, readable body spacing, consistent quote/booking controls, grouped route/guide information, accessible footer touch targets and reduced-motion support. Preserve homepage text-over-photo composition, all factual content and the existing Moovs integration. Local only; no publication requested.

2026-12-05 owner authorizes publishing the approved sitewide Apple Design refinements as Web 1.4.18 to original JasperLAX.com. Preserve homepage overlay composition and verify live navigation and booking return.

2026-12-05 owner approves a local Rancho Cucamonga ↔ LAX route page in the existing San Diego layout. Use five localized versions, separate directional WhatsApp quotes, confirmed Sienna capacity and USD30 child seats, white-column curbside guidance and a link from the San Bernardino regional route. Confirm trip-specific pricing before booking. No publication, Git push or Google Ads changes authorized.

2026-12-05 owner confirms Rancho Cucamonga ↔ LAX starts at USD139 per vehicle, one way, in either direction. Show the starting fare in all five languages and confirm the final fare for the trip. Local only.

2026-12-05 owner supersedes the Rancho Cucamonga price with USD129 per vehicle, one way, in both directions. This starting fare also applies to the approved Ontario, Chino, Upland, Chino Hills and Riverside LAX routes. Use five locales with separate city-specific trip planning and two directional quotes. Distinguish Ontario, California from Ontario International Airport (ONT). Keep the existing Riverside URL and Moovs embed and confirm all final quotes for the trip. Owner authorizes publishing the website pages as Web 1.4.19 to original JasperLAX.com after verification.

2026-12-05 owner authorizes publication of the eight reviewed English Inland Empire guides as Web 1.4.20 on JasperLAX.com. Link the guides to the existing six routes. Keep unpublished language versions out of the sitemap and hreflang. Check Google indexing on Monday, December 7, Pacific time.

2026-12-05 owner requests upgrading the existing Pasadena route and adding Downtown LA, Santa Monica, Long Beach, Hollywood and Beverly Hills route pages. Use the five site languages and separate LAX arrival and departure quote links. Preserve the Pasadena URL and current booking embed. Display trip-specific quotes for these cities until starting fares are confirmed. Distinguish Long Beach city, LGB, the Long Beach Cruise Terminal and San Pedro. Prepare a local version for review.

2026-12-05 owner confirms USD99 per vehicle, one way, for Pasadena, Downtown Los Angeles, Santa Monica, Long Beach, Hollywood and Beverly Hills to or from LAX, and authorizes publishing those pages to JasperLAX.com as Web 1.4.21 after verification. Confirm exact fare and availability before booking.

2026-12-10 owner authorizes implementing and publishing Google Ads AW-17289660089: WhatsApp /9n4oCLXt4ckdELmNrbRA, phone /hxwyCLjt4ckdELmNrbRA, new booking /VisJCK_t6MkdELmNrbRA, then syncing original Sites. Keep GA4, require explicit advertising-measurement consent, no personalized ads, no invented monetary value, no completed-order claims. Exclude My Booking/orders, SMS and LINE from Ads conversions. Local and Sites copies stay isolated from production tracking. Release Web1.4.38 preserves Rewards added in1.4.37.

2026-12-10 Ads follow-up: use the single gtag/js?id=AW-17289660089 loader, keep separate GA4 and Ads consent, match wa.me / whatsapp.com and subdomains by hostname, restrict external booking to customer.moovs.app/jasper-limousine-service/new/ and include local /book/ entries. No client click deduplication, value or currency. Scope JasperLAX.com only; publish and sync Sites under existing authorization.

2026-12-10 owner requests a mobile Rewards bottom-toolbar destination and hamburger-menu entry. Retain the existing menu Rewards link to https://members.jasperlimo.com/rewards; add matching gift-icon toolbar link between My Booking and Book in all five locales, with four equal-width touch targets. Local preview pending publication instruction.

2026-12-10 owner authorizes saving and publishing the mobile Rewards toolbar update as Web1.4.40 to original JasperLAX.com and syncing the original Sites project.

2026-12-11 owner confirms conversion brief v3 for local preview only. Preserve the four-button mobile toolbar, booking destinations and event flows, and existing cancellation policy exactly. Earlier v1 changes to toolbar/booking routing are superseded. No publication or Sites sync authorized for this revision. Use docs/conversion-brief-v3.md.

2026-12-11 owner approves the reviewed conversion v3 changes for publication to original JasperLAX.com and synchronization to the existing Sites project as Web1.4.41. Preserve existing audience, toolbar, booking flow and cancellation policy.

2026-12-11 SEO round 1: owner authorizes implementation and publication of docs/seo-round1-brief.md. Preserve URLs, sitemap, home visible hero, mobile toolbar, booking flow and cancellation terms. Charter includes 200 miles, excess $2/mile, overtime $60/hour, Chinese/English driver, unrestricted destinations and airport combinations. Timing starts at the EARLIER of scheduled pickup and actual boarding: booked10:00/boarded10:30 starts10:00; booked10:00/boarded09:30 starts09:30. Preserve existing included/excluded terms and add these rules. Rancho residential pickups, 55–65 miles to LAX; no unconfirmed travel minutes. ONT from$99 with trip-specific quote. Confirmed luggage2–3 passengers6–8 bags;4–6 passengers4–6 bags.

2026-12-13 owner requests advanced consent mode for JasperLAX only: initialize the existing single AW loader and both GA4/Ads configs immediately on production, with all four consent defaults denied before configs. Preserve banner defaults, copy/order, UI, contact/booking links and supplied labels. Ads entry conversions fire regardless of consent; Google consent controls storage. Analytics-only grants analytics_storage only; all grants analytics_storage/ad_storage/ad_user_data but never ad_personalization. Preserve beacon, URL/PII filtering and local/Sites isolation. Latest brief explicitly forbids further Google Ads login/checks: labels are supplied as authoritative and Claude owns the 24–48h backend follow-up. Local implementation prepared; no publication requested explicitly in this revision.

2026-12-13 owner explicitly authorizes publishing the prepared advanced-consent analytics fix as Web1.4.44 to original JasperLAX.com. Do not enter Google Ads; Claude owns backend checks.

2026-12-15 Owner authorizes publishing SEO round 2 as Web 1.4.45 to JasperLAX.com. Round 3 is local preview only, with address-based quotes pending owner confirmation of rates.

2026-12-15 SEO round 3, Web 1.4.46. One-way starting fares per vehicle: San Fernando Valley $109, Ventura County $129, South Orange County $139, High Desert $249 (Victorville, Hesperia, Apple Valley only, excluding Palmdale). Display exact fares during booking based on address and pickup time. Do not advertise starting rates as maximum fares.

2026-12-15 Web 1.4.47. Owner confirmed commercial insurance and approved the five-language trust strip update, San Diego to LAX and LAX to Anaheim & Disneyland landing copy. Preserve fares, booking and analytics.

2026-12-17 Web 1.4.48. Keep the four regional rates aligned across title, description, minimum price in structured data and booking buttons in all five languages. Show exact pricing by address before payment.
