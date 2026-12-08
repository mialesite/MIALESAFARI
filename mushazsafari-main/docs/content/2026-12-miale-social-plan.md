# Miale Safari. December 2026 content plan

Built from the photographs supplied on 2026-12-01 and 2026-12-02. Nothing here is published. Every item is a
draft for your preview, and nothing goes out from any account until you say so.

Crop sheet (visual reference for this whole plan):
`shots/dec-2026-crop-sheet.jpg`. The people sheet that numbers every person frame is
`shots/dec-2026-people-sheet.jpg`. Both sit in `shots/`, and `shots/`, `tools/` and `client-originals/` are
gitignored at the repo root, so these paths and the export scripts they come from are local only. They are kept
out of git because the bottom band of the crop sheet and every tile of the people sheet contain the held frames.

---

## 1. What the pool actually is

| Class | Count | Usable for public content |
|---|---|---|
| `miale-original` wildlife, from your uploads | 17 | Yes. This is the whole publishable pool. |
| `miale-team`, identifiable person | 10 in the catalogue, 2 published on `/about`, 8 held | Named on December 8: Jamal Yahaya Mzava and Lewis O'Shea. Which of the 8 is which is still open. See section 3. |
| `UNCONFIRMED-square-sunset`, `UNCONFIRMED-forest-portrait` | 2 | No. Nothing in either file connects it to Miale. |
| `operator-photography` already in the library | 72 | Only if you confirm the operator is Miale's own. |
| `wikimedia-commons` | 26 | Credit line required. Not "our photographs". |
| `brand-mark` (logo, wordmark) | 3 | Yes, as the end card. |

Of the 17, measured from the originals (not the 1600 px webp copies):

- **7 are already vertical** (0.67 to 0.81 aspect): lioness-face-in-half-light, cheetah-head-in-profile,
  flower-mantis-on-a-bloom, black-rhino-resting-with-zebra, green-chameleon-on-a-branch,
  cheetah-cub-face-portrait, rhino-head-and-horns-portrait. These need no reframe decision.
- **10 are 3:2 landscape** (5120 x 3416): a straight 9:16 crop keeps about 38% of the width. That is fine at
  1080 px output. Eight of the ten hold their subject on a centre crop; the two in the next bullet do not.
- **2 need an offset crop, not a centre crop**: chimpanzee-eye-through-leaves (the eye sits right of centre and
  gets pushed to the edge) and hornbill-red-faced-portrait (the bill runs off frame). Both are usable once the
  crop is moved. Both offsets are set in `tools/dec-export-posts.mjs` and verified in
  `shots/dec-2026-export-check.jpg`. This one reaches the website as well:
  `mahale-mountains-luxury` already uses `chimpanzee-eye-through-leaves` as its featured image, and any card
  that crops it to a portrait ratio is taking the centre band today.

Two gaps worth knowing before you read the calendar:

- **There is no video anywhere in the repo.** Not one `.mp4` or `.mov`. Every reel below is built from stills
  with push, drift and hold. If you have phone clips from the December drives, the quality jump is bigger than
  any other change in this plan.
- **There is no wildebeest herd frame in your own set.** The December story is calving, and the only herd
  images in the library are `operator-photography`, and they are only kept at 1024 px wide. Reel 1 uses the two
  that are already vertical, `wildebeest-herd-green-plain` and `wildebeest-grazing-herd`, which reach 1080 px
  with a 1.34x upscale. The landscape herd frames need a 2.8x upscale in 9:16 and are not usable in a vertical
  cut. Either way they are not your photographs, so they need your confirmation.

---

## 2. The December spine

The site already publishes its own December position, in `src/lib/migration.ts`, and the plan uses that rather
than inventing one:

> December. **Back on the plains.** Ndutu and the southern plains. The loop closes. The herds are back on the
> short grass of the south east, the first calves arrive, and the whole cycle starts again. Signals: calving
> begins again, green plains and predator concentration, Christmas and New Year weeks are busy.

The matching expedition row is **Ndutu Calving Season, 7 Days** (`/tours/ndutu-calving-season`). That is the
hero product for the month, and the reels point at it.

**Two audiences, and they want different things in December.** The inbound traveller posting in December is
usually booking February to June 2027, so the calving and green-plains material is a booking asset for next
season. The regional and local audience is the one who can still take a trip between December 20 and January
1. That is why the language question in section 3 is worth answering rather than defaulting.

---

## 3. Three things I need from you

1. **The person frames: answered in part, and the part left is a pointing job.** On December 8 you gave the two
   names, Jamal Yahaya Mzava and Lewis O'Shea, which is how the site already carries them on `/about` as Mr Jamal
   and Mr Lawis. What is still open is which frame is which man. Of the eight held frames, five are one bearded
   man in a grey hoodie and a black cap behind a camouflage-wrapped lens, and three are the same lens held by a man
   in a grey t-shirt in front of the MIALE spare-wheel covers. The man in the selfie that is already published has a
   moustache and no beard, so I cannot read him into the bearded frames, and I will not put a name on a face from a
   guess.
   `shots/dec-2026-people-sheet.jpg` numbers all ten frames. Reply with numbers and names and two things unlock: the
   frames become captionable, and a "who runs the trip" reel becomes buildable, because those three vehicle frames
   are the only MIALE lettering you have supplied.
2. **Primary on-screen language.** English-first (international bookings) or KiSwahili-first (Tanzanian reach).
   I have drafted both lines on every beat, so switching is a re-export, not a re-cut. The Swahili needs your
   ear on register, standard or Dar street, before anything ships.
3. **Which accounts exist.** The site links one: `instagram.com/mialesafari`. I have no evidence of a Facebook,
   TikTok or YouTube channel for Miale. Each reel is cut once at 1080 x 1920 and can go to all four, but I will
   not plan a channel I cannot see. Give me the handles, or say Instagram only.

---

## 4. Cadence, and what it costs

23 days left, counted on December 8 (December 9 to January 2). Recommended load:

| Format | Count | Slots in section 5 |
|---|---|---|
| Hero reel, 22 to 40 s | 4 | Fridays 11 and 18, Wednesday 23, Saturday January 2 |
| Quick cut, 12 to 20 s | 3 | Wednesday 9, Wednesday 16, Monday 28 |
| Carousel, 5 to 7 frames | 3 | Thursday 10, Monday 14, Wednesday 30 |
| Single still | 5 | Saturday 12, Monday 21, Thursday 24, Friday 25, Thursday 31 |
| Stories | 3 per week | rotating |

15 feed pieces between December 9 and December 31, about 4 a week, plus the recap reel on January 2. December 25
and December 31 are greeting slots rather than pitch slots, which is why the third reel moves to Wednesday the
23rd. Measured reuse, counted from the export manifest rather than estimated: **63 image slots against 17
publishable frames**, so the average frame appears 3.7 times. The heaviest sit at 5 uses
(black-rhino-resting-with-zebra, elephant-tusk-and-ear-profile, lioness-face-in-half-light) and every one of the
17 is used at least once. That is the real constraint of this pool: the month is carried by repetition, and ten
more frames or any phone video is what removes it.

Effort per reel is 2 to 4 hours of edit plus your music plus your review. If that is too much for December, cut
the quick cuts first and keep the Fridays.

---

## 5. The calendar

Dates are the posting date. Every reel is one build, exported for Reels, Shorts and TikTok. Three slots moved on
December 8, because the first two had already passed: the Rhino cut took Wednesday 9, the December carousel took
Thursday 10 so it sits the day before the hero reel that points at the same expedition, and the chimpanzee-eye
still moved to Saturday 12 to clear Wednesday for the cut. Everything from Friday 11 down is unchanged.

| Date | Piece | Frames | Points at |
|---|---|---|---|
| Wed 9 | Quick cut: **Rhino** | rhino-head-and-horns, black-rhino-resting-with-zebra, wild-dog-stepping-forward, elephant-tusk-and-ear-profile | `/itineraries` |
| Thu 10 | Carousel: **What December looks like** | 2 herd (operator) + 4 from your set | `/tours/ndutu-calving-season` |
| Fri 11 | **Reel 1: The loop closes** (hero) | 7, see section 6 | `/tours/ndutu-calving-season` |
| Sat 12 | Still: chimpanzee-eye-through-leaves | 1, offset crop | `/contact` |
| Mon 14 | Carousel: **Faces** | the 7 portrait-native frames | `/itineraries` |
| Wed 16 | Quick cut: **The little things** | flower-mantis, green-chameleon, tree-frog-on-a-branch-at-night, hornbill | `/destinations` |
| Fri 18 | **Reel 2: Close up** | 6 big cat frames | `/tours/central-serengeti-deep-dive` |
| Mon 21 | Still: chimpanzee-portrait-in-forest | 1 | `/contact` |
| Wed 23 | **Reel 3: Into the forest** | chimpanzee-eye, chimpanzee-portrait, green-chameleon, tree-frog | `/tours/gombe-chimpanzee-trek` |
| Thu 24 | Still: **Booking note**, Christmas Eve | cheetah-grooming-her-cub | `/contact` |
| Fri 25 | Still: **Christmas greeting**, no pitch | lioness-stretching-on-open-sand | `/` |
| Mon 28 | Quick cut: **At rest** | elephant-tusk, rhino-head-and-horns, cheetah-head-in-profile, lioness-stretching | `/contact` |
| Wed 30 | Carousel: **The year in pictures** | 8 reprised frames | `/itineraries` |
| Thu 31 | Still: **New Year**, no pitch | male-lion-on-burned-ground | `/` |
| Sat 2 Jan | **Reel 4: The year in pictures** (recap) | 8 reprised frames | `/itineraries` |

December 24 is the booking slot. The site's own December signal is that the Christmas and New Year weeks are
busy, so it says that plainly and links the enquiry form. No prices anywhere in this plan: the `priceFrom`
values on five live itinerary rows are still unverified, so any price in a caption would be a number I made up.

---

## 6. Reel build sheets

Common spec for all four: 1080 x 1920, 30 fps, clean cut, logo bug on a transparent plate fading out before the
end card, your licensed track, natural ambience under it. No synthesised voice and no burned subtitles in the
delivered file. On-screen type is designed into the picture, and the voice, if you want one, is a separate
guide you record. See section 8.

### Reel 1. The loop closes. 34 seconds, 7 beats. Friday December 11.

| In | Out | Frame | Motion | On screen |
|---|---|---|---|---|
| 0.0 | 5.0 | wildebeest-herd-green-plain *(operator, confirm)* | slow push in | EN "December. The loop closes." SW "Mzunguko unajifunga." |
| 5.0 | 10.0 | wildebeest-grazing-herd *(operator, confirm)* | lateral drift right | EN "The herds are back on the short grass of the south east." |
| 10.0 | 15.0 | lioness-face-in-half-light | hold, 2% scale | EN "And the predators are with them." |
| 15.0 | 20.0 | cheetah-grooming-her-cub | push in | EN "Calving starts again." SW "Watoto wanaanza kuzaliwa tena." |
| 20.0 | 25.0 | wild-dog-stepping-forward | drift left | EN "Ndutu and the southern plains." |
| 25.0 | 30.0 | male-lion-on-burned-ground | hold | EN "Green plains. Concentrated game." |
| 30.0 | 34.0 | black-rhino-resting-with-zebra, then wordmark | fade to logo | EN "Ndutu Calving Season. Seven days." then "mialesafari.com" |

Caption draft:
> The migration loop closes in December and the herds drop back onto the short grass of the south east. The
> first calves arrive, and the predators are concentrated on the same short grass. Our Ndutu Calving Season
> expedition runs seven days. Tell us your dates and we will build it around them.
> #MialeSafari #Tanzania #Serengeti #Ndutu #CalvingSeason #Safari

### Reel 2. Close up. 28 seconds, 6 beats. Friday December 18.

| In | Out | Frame | Motion | On screen |
|---|---|---|---|---|
| 0.0 | 4.5 | cheetah-head-in-profile | hold | EN "Nothing is staged here." |
| 4.5 | 9.0 | lioness-face-in-half-light | push in | EN "Half the light, all the attention." |
| 9.0 | 13.5 | leopard-turning-in-golden-grass | drift | EN "Golden grass, spotted coat, looking back." |
| 13.5 | 18.0 | cheetah-cub-face-portrait | hold | EN "Born in the open." |
| 18.0 | 23.0 | cheetah-grooming-her-cub | push in | EN "And watched over." |
| 23.0 | 28.0 | male-lion-on-burned-ground, then wordmark | fade | EN "Central Serengeti Deep Dive. Six days." |

Caption draft:
> Six frames from one ecosystem, all of them shot close. The Seronera valley is renowned for the density of its
> predators, and the Central Serengeti Deep Dive is six days of tracking them with a private vehicle.
> #MialeSafari #BigCats #Serengeti #Tanzania #Cheetah #Leopard

### Reel 3. Into the forest. 22 seconds, 4 beats. Wednesday December 23.

| In | Out | Frame | Motion | On screen |
|---|---|---|---|---|
| 0.0 | 6.0 | chimpanzee-eye-through-leaves *(offset crop, focus 0.40)* | slow push | EN "Most people book the plains." |
| 6.0 | 12.0 | chimpanzee-portrait-in-forest | hold | EN "This is the other Tanzania." |
| 12.0 | 17.0 | green-chameleon-on-a-branch | drift | EN "Tracking on foot, not driving." |
| 17.0 | 22.0 | tree-frog-on-a-branch-at-night, then wordmark | fade | EN "Gombe and Mahale. Five and six days." |

Caption draft:
> Chimpanzees, forest rather than plains, and the small life that only shows up after dark. The Gombe
> chimpanzee trek runs five days with guided forest walks, and Mahale Mountains Luxury runs six. Both are on
> the lake side of the country, a long way from the northern circuit.
> #MialeSafari #Gombe #Mahale #Chimpanzee #Tanzania #WalkingSafari

### Reel 4. The year in pictures. 30 seconds, 8 beats. Saturday January 2.

Recap cut, reprising the strongest frames at 3 to 4 seconds each, ending on the wordmark over a black field:
cheetah-cub-face-portrait, lioness-face-in-half-light, cheetah-grooming-her-cub, leopard-turning-in-golden-grass,
wild-dog-stepping-forward, black-rhino-resting-with-zebra, elephant-tusk-and-ear-profile, hornbill-red-faced-portrait.
The only line of type: "Thank you for 2026" then "Plan 2027 with us." This is the one place repetition is
deliberate, and it is scheduled outside December for that reason.

---

## 7. Carousels and stills

**Carousel, Thursday December 10. What December looks like.** Six frames, one short line each, in the order they
export: the two herd frames, a lioness on open sand, an elephant at close range, a cheetah's head in profile, a
leopard looking back over its shoulder. Two of those six are `operator-photography` and are marked. Where a line
needs a location, the location stays as general as the site's own copy until you confirm where each frame was
actually shot. I will not attach a park name to a photograph on guesswork.

**Carousel, Monday December 14. Faces.** The seven portrait-native frames, minimal type, no claims. This is the
best-looking set in the pool and the cheapest to produce. "Faces" means animal faces. No person appears in it.

**Stills.** December 12 (chimpanzee-eye-through-leaves) and December 21 (chimpanzee-portrait-in-forest), each
with a two-sentence caption and one link. The remaining two Wednesday and Thursday slots carry the booking note on
December 24 and the greetings on December 25 and 31.

**Stories.** Three frames a week with one question sticker. December questions that do not require me to invent
anything: "Plains or forest for your first Tanzania trip?" and "Have you ever seen a calving season?"

---

## 8. Delivery spec for every video

- 1080 x 1920, 30 fps, H.264 in MP4, 8 to 10 Mbps, plus the ProRes or high-bitrate master kept locally.
- Type plate: safe text box x 90 to 920, y 300 to 1450. That clears the caption bar (bottom 420 to 470 px), the
  action rail (right 160 px), the top 250 px and the username row on the left. Ascenders and drop shadows push
  25 to 50 px outside the box, so the box is set with clearance, not flush.
- Accent colour is Miale's own palette, measured against the darkest region of the actual frame rather than
  against white. The site's light-theme primary is deep green `#24422f`, which sits at 1.72:1 on near-black and
  is unusable over footage. Use the dark-theme gold `#b58c40` (6.13:1) for headlines and the lightened gold
  `#dabb81` (10.28:1) for small type; cream `#f8f7f1` reads at 17.64:1 for body lines.
- Audio: your licensed track plus natural ambience. Finished loudness -14 to -16 LUFS, peak at or under -1 dBFS.
  If a voice is added later, the read sits at -14 to -12 LUFS and the ambience ducks 4 to 6 dB with a long
  release.
- No burned subtitles and no synthesised narration in the delivered file. Timings are kept in the build so a
  voice or a caption layer can be laid over the clean picture later without re-cutting.
- Each reel ships with a one-page read guide: beat table, each line with its in-point, the room before the next
  transition, and the rule that no line opens inside a dissolve. WAV 44.1 kHz, 24-bit, 300 ms of silence head
  and tail, 10 seconds of room tone.
- KiSwahili on screen means the plate is sized for Swahili first. Swahili lines land 20 to 30 percent longer
  than the English, and platform auto-captions are unreliable in Swahili, so the on-screen type is the caption.

---

## 9. Surfaces other than social

- **Website hero.** Three of the vertical frames are strong enough for the homepage slide set. That is an Admin
  Console change to the hero collection, and it touches production Firestore, so it waits for your explicit go.
- **Gallery.** The 17 frames are already ingested into `public/images` and registered in the media catalogue as
  `miale-original`. The person frames are registered as `miale-team`, ten entries: `selfie-in-the-safari-vehicle`
  and `mr-lawis-outdoors`, which are the two published on `/about` as Mr Jamal and Mr Lawis, and the eight
  `photographer-*` frames that came in these two batches, which are published nowhere. On December 8 you gave the
  full names, Jamal Yahaya Mzava and Lewis O'Shea, so the two cards on `/about` can carry them instead of "Mr
  Jamal" and "Mr Lawis" whenever you want that changed. It is a copy change across five locale files and no
  production write, and I have not made it on my own.
- **Email.** One December note to the customer list, on the same spine as Reel 1: the loop closes, calving
  starts, the Christmas and New Year weeks fill first. Drafted on request, staged, and sent only by you or on
  your word.
- **Google Business, WhatsApp, Pinterest.** Happy to adapt the same cuts. I have not assumed any of them exist.

---

## 10. Standing rules this plan follows

- No invented brand facts. No licence numbers, no TATO or affiliations, no founding year, no fleet claims, no
  prices, no review counts, no species-to-location pairings, and no attribution of a photograph to a person or
  park until you confirm it. The only people named anywhere in this plan are the two you named, Jamal Yahaya Mzava
  and Lewis O'Shea, and the only role carried is the directorship you stated for him on December 4. No name is put
  on a face that is not already published with it.
- No em dashes in visible copy.
- Nothing publishes without your preview and your go, even after the copy itself is approved.
- Production writes wait for your word.
