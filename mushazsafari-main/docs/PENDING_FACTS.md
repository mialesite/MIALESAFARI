# Facts still needed from Miale

Nothing in this list has been invented. Each entry is either a field the site cannot fill
itself, or a number that is currently a placeholder in the code and must be replaced with the
real value before it is shown to a customer.

## Business and legal identity

- [ ] Registered company name exactly as it appears on the certificate of registration
- [ ] Business / TRA licence number
- [ ] TATO (Tanzania Association of Tour Operators) membership number, and whether to name it
- [ ] TTB (Tanzania Tourist Board) licence number
- [ ] Year the business started operating. Nothing on the site claims a company age now: the
      homepage's "15+ Years of experience" was removed on 2026-12-03 and the fifteen years that is
      confirmed is Mr Jamal's guiding experience, published against his name on `/about`. Supply the
      real starting year and a company figure can go back.
- [ ] Physical office wording: currently "Sombetini JR, Arusha" in the contact section and map pin
- [ ] Which email aliases are real and monitored (`info@mialesafari.com` is used everywhere;
      `reservations@` / `accounts@` are not asserted anywhere yet)
- [ ] Confirm both phone lines: `+255 769 333 331` and `+44 7769 202031`, and which one is WhatsApp

## Prices

No price shows anywhere on the public site until the desk enters one. What the 2026-11-22 pass
removed, and what replaced it:

- [ ] The 11 "from" prices in `src/lib/tours.ts` ($480 to $6,500) were invented and are deleted.
      Cards and detail pages now read **"Priced to order"** through `priceLabel()` in that file; a
      number reappears as soon as `priceFrom` or `priceUSD` is filled in Admin → Expeditions.
- [ ] Itineraries already synced to Firestore from the old static list still carry those invented
      `priceFrom` values, so those rows will display a price. Clear the field on each row, or re-sync
      once the figures are real.
- [ ] The booking dialog quoted **$500 per person per day** as "Guide Value: From $X" and wrote
      `estimatedPrice` into every `bookings` document. Both are gone: the step now reads
      "N travellers · D days" and stores `tripDays`. The enquiry email prints the visitor's own
      target budget, or "Not stated".
- [ ] Kilimanjaro climb prices per route and per date, if routes go live
- [ ] Single-supplement, park fees, and whether domestic flights are quoted inclusive
- [ ] Currency policy: the switcher offers TZS and USD; which one is the booking currency

## Destination rows in Firestore

- [ ] The `destinations` collection holds duplicate documents (Lake Manyara ×4, Serengeti ×3,
      Nyerere ×3, Tarangire ×2, Ngorongoro ×2, Mahale ×3). Root cause: the import button exists on
      three admin surfaces (Parks page, Destinations page, homepage Explorer) and each sync only
      checked "does a doc with this exact name exist" at the moment it ran, so repeats wrote copies.
      Every public listing now dedupes by name in code, so visitors see one row each, but the
      duplicate Firestore documents remain and should be deleted in Admin → Destinations (a
      production write, needing the owner's go-ahead).
- [ ] Several live destination rows carry puffery the desk did not write, e.g. Tarangire
      "The Land of Giants: Ancient Baobabs and massive elephant herds" and a Mahale claim of being
      "the world's premier destination for Chimpanzee trekking". These came in with the synced rows
      and can only be corrected by editing the Firestore documents.

## Itinerary content

- [ ] Real tour names, durations and route steps for each package the site sells
- [ ] What is actually included and excluded per package
- [ ] Group departures, if any (the site does not currently claim any)

## People

- [x] Mr Jamal, named on 2026-12-02: fifteen years of guiding experience, and a wildlife
      photographer. He is the face in the foreground of `selfie-in-the-safari-vehicle`; the
      second face, in the doorway behind him, is Mr Lewis. Nothing yet states which frames
      either of them shot.
- [x] Published on 2026-12-03: `/about` now carries a people block giving Jamal his name, his
      frame, the fifteen years and the two roles ("Guide · Wildlife photographer"). The other eight
      team frames remain off every page.
- [x] Mr Lewis joined that block on 2026-12-03 and the desk gave him his role on 2026-12-04: **the
      director of Miale Safaris**. The entry carries his name and that title, and nothing else.
- [x] **2026-12-14, the desk corrected three things at once.** His name is **Lewis with an E**, never
      "Lawis"; **both** men are directors; and Jamal's title is **Guide · Director · Photographer**.
      The site had spelled him Lawis in all seven locales since 3 December, so `en`, `sw`, `fr`, `zh`
      and `ar` now read Lewis, `ru` reads Льюис, `ja` reads ルイス, and `media.json` plus the docs and
      the campaign sheets follow. `/about` gained `ab.people.role3` so Jamal's three roles match his
      email signature. The translation keys, the `lawisImage` variable and the asset id
      `mr-lawis-outdoors` were left alone on purpose: renaming the file would break a live public URL
      for no visible gain.
- [ ] **Lewis's surname.** Nothing in the repo has ever carried it, so the email signature shows the
      placeholder "Mr Lewis" and no vCard is generated for him. One line in `email-signature/build.mjs`.
- [ ] Whether Льюис and ルイス are right. Both are the standard rendering of the English name Lewis,
      which assumes how he pronounces his own. A native check, or his own spelling, settles it.
- [x] He got a displayed image on 2026-12-04, first as a detail: the 200×267 doorway window cut out of the
      top-left of `selfie-in-the-safari-vehicle`, where he stands. Superseded the same day by his own frame.
- [x] Miale supplied a photograph of him on 2026-12-04, 1600×1067, registered as `mr-lawis-outdoors` and
      published in his tile. The doorway crop is gone: file, registry row, and the `derivedFrom` field it
      needed. The credits sentence now counts ten people frames, two of them published (Jamal's selfie and
      Lewis's portrait) and eight unused, and says the two batches cover only those eight.
- [ ] What the directorship covers at Miale is still unwritten, because it has not been said: whether he
      plans the routes, prices them, or answers the enquiries the site receives. `/about` currently tells a
      visitor "you get a name and a number before you fly" without saying whose number it is.
- [ ] Who took Mr Lewis's frame, and where. The site says neither, and his caption says only that it is his own
      frame. The background is evergreens and a mossy stone, which is not a landscape the site claims anywhere,
      so no location is implied.
- [ ] The other eight team frames show two further men, still unnamed: one in a grey hoodie
      with the cam-wrapped telephoto, one in a purple t-shirt against the MIALE wheel covers.
- [ ] Founder / lead guide names and the credentials that may be published
- [ ] Photographer credits for the operator archive images, if any are owed
- [ ] Named, verifiable reviews with the platform they came from (Google, TripAdvisor) and permission
      to reproduce them

## Fleet and transfers

- [ ] Vehicle count, make/model, year, roof type, and whether 4x4 may be claimed for every vehicle
- [ ] Which transfers are self-driven versus air charter
- [ ] Driver-guide ratio and any stated safety standard

## Accommodation and partners

- [ ] Camp and lodge partners that may be named, and the tier each belongs to
- [ ] Whether "luxury", "exclusive use" or "private guide" may be claimed as a standard

## Image library

- [ ] Written permission covering the 75 operator-archive frames now served from `public/images`
      (see `LICENSES.md`, section "Missing provenance")
- [ ] Original-resolution exports for the frames that are capped at 1024px wide, so full-bleed
      heroes are not upscaled
- [ ] A square version of the brand mark for the app icon and favicon (current icon is the
      wordmark cropped)
- [ ] Model releases for the 9 people frames. One of them, `selfie-in-the-safari-vehicle`, is now
      published on `/about`; the other eight are still unused.
- [ ] Hero dimming: the live Firestore slides store "Overlay Dimming" 0.6, which the public hero
      renders as `brightness(0.4)` and crushes the photograph. Lower it in Admin → Hero (values
      around 0.25–0.35 keep the headline legible) rather than editing the formula, because the
      stored number is operator content I have not written to

## About page (`/about`) — sign-off

The page is live and contains only facts already verifiable from this repository: the Arusha base,
the two published lines, `info@mialesafari.com`, the tagline, and the enquiry-led flow the site
actually implements. Three sentences go slightly beyond that and need the owner's yes or no.

- [ ] Coverage list: the page names the parks the desk plans across (Serengeti, Ngorongoro,
      Tarangire, Lake Manyara, Nyerere, Ruaha, Mikumi, Gombe, Mahale, Kilimanjaro, Meru, Zanzibar,
      Mafia). Confirm which of these Miale genuinely runs and cut the rest.
- [ ] "You get a name and a number before you fly" and "the person who plans the route is the
      person who answers when the weather changes" — true only if one planner owns an enquiry
      start to finish. Reword if the desk rotates.
- [ ] "Nothing is charged and nothing is confirmed until the plan has been agreed" — `/terms`
      section 2 confirms a booking only on a deposit plus an expedition voucher. Check that ordering
      against how bookings are actually taken.

Sections the two reference About pages carry, blocked on the lists above rather than on code:
founding year and ownership in the hero eyebrow and facts band, a fuller "Meet the guides" roster
(one profile, Mr Jamal, is live as of 2026-12-03; the other eight people frames are still unused),
camp and lodge partners, licence/TATO/TTB numbers, and a reviews strip. Supplying any one of them
unlocks that block.

Separately, `/terms` and `/privacy` referred to the company as **Mushaz Safari**. That name is gone
from every page, but the registered legal name is still needed before the two documents are
reviewed and dated.

## Decisions still open

- [ ] Whether to build the travel-information hub, journal and migration-calendar pages that
      visittanzania.africa runs, in the same pass as the content rebuild
- [ ] Native review of the six non-English locales. The language plan grew to seven: English,
      Swahili, French, Chinese, Arabic, Japanese and Russian, each on its own address
      (`/fr`, `/zh`, `/ar`, `/ja`, `/ru`) with hreflang and a sitemap row. The five added on
      2026-12-03 are machine drafts published as-is, and what they cover is the interface: navigation,
      filters, section headings, forms, legal text and the `/about` desk story. Park and expedition
      titles still render from Firestore in English, because those rows are the operator's content and
      no translated record exists to read. A native reader of each language should sign the copy before
      it counts as finished; until then `src/lib/i18n/<locale>.ts` is the only place it is written.
      Three Japanese line-break calls are waiting on that reader rather than on code, and all are left
      alone: at 390 the 18px contact lines break アルーシャ as アルー / シャ and タンザニア as
      タンザニ / ア, and since 2026-12-04 the new Mr Lewis line breaks のディレクターで / す。
      mid-copula. Japanese permits all three but a reader may prefer to avoid them, and the fix that
      would prevent it (`word-break: keep-all`) is the one already backed out of `src/app/globals.css`
      because it overflowed the layout. Headlines are handled: `text-wrap: pretty` and
      `line-break: strict` are set for `/ja` and `/zh` there, which removed the single-mora orphan
      line on the hero and every line that opened on ー, っ or 、.
- [ ] Newsletter capture: the live site footer is now `src/components/SiteFooter.tsx`, rendered from
      the root layout on every public page, and it has no email form. The old
      `src/components/Footer.tsx` still exists but nothing imports it; its handler works (writes the
      Firestore `newsletter` collection that `/admin/marketing` reads), but its Facebook and
      YouTube links point at `#`. Decide whether to port the capture into the live footer and
      whether the two dead socials have real handles, then delete the orphan

## Claims deleted in the 2026-11-22 polish pass

Each of these was an unverifiable statement or template filler in customer-facing copy. All of them
can come back the moment the real fact exists.

- [x] Homepage band "15+ years / 500+ private journeys": both figures are now gone from the
      homepage. The journeys number was deleted in the 2026-11-22 pass; `ed.fact1`, which still read
      **"15+ Years of experience"** on 2026-12-02, was replaced on 2026-12-03 with "Enquiry first /
      Nothing off a shelf". The company-age claim was unverifiable, and the only fifteen years
      confirmed belongs to Mr Jamal, who now carries it in his profile on `/about`. It returns to the
      homepage the moment the desk confirms the company's own starting year.
- [ ] Homepage trust band claimed an "Exclusive 4x4 fleet", "seamless bush flight transfers" and
      "Elite naturalists born and raised in the heart of Tanzania". Replaced with what the site
      actually does. The fleet list and guide credentials unlock the originals.
- [ ] Booking confirmation promised the itinerary "within 24 hours". No response-time promise is
      made anywhere now; confirm the turnaround the desk can keep and put it back deliberately.
- [ ] "We don't just book safaris; we engineer lifelong memories" and "The benchmark for luxury
      Tanzanian travel ... unparalleled wildlife encounters" rewritten.
- [ ] Destinations hero ("legendary landscapes ... spice-scented alleys ... the heart of the wild"),
      contact headline "Let's Craft Your Journey", "Elite Consultation" and "Bespoke Protection"
      rewritten in the desk's voice.

## Questions this pass raised

- [ ] Canonical domain: the SEO shell, app icons, `opengraph-image.jpg`, `sitemap.ts` and `robots.ts`
      all now publish `https://mialesafari.com`. The admin rules in `firestore.rules` also accept
      `@mialesafaris.com` (plural). Confirm which host the site is served from.
- [ ] Firestore `hero_slides` still stores a title and subtitle per slide, but the public hero now
      ignores them and shows the fixed lockup ("Tanzania, planned from Arusha."); only the slide
      name prints, as the small caption. Either trim those two fields from Admin → Hero or say so
      and the hero can read them again.
- [ ] `firestore.rules` declares the `itineraries` and `destinations` paths twice, and a later
      `match` block replaces an earlier one, so the public read is overridden by the admin block.
      Needs one merged rule deployed, not two sections.
- [ ] `/api/upload` is reachable and no page calls it.
- [ ] There is no branded 404: `/_not-found` is still the default Next page.
- [ ] `+44 7769 202031` is published as a second line in the footer, the contact section and the
      About page. Confirm it belongs to Miale; if it is a template leftover, cut all three.
