# Image licences

Every photograph served by this site ships from `public/images`. 128 files, 18.5 MB total. `src/lib/media.json` is the machine-readable registry the site renders from, and `/credits` shows the same record.

Regenerate this file with `node tools/build-licenses.cjs`.

The encoder that produced the operator archive is not in the repository, so re-encoding those files means
re-adding the originals. The December 2026 batch is reproducible: `node tools/ingest-supplied-2026-12.mjs` reads the
gitignored `client-originals/2026-12-01/` folder and rewrites those 19 WebP files plus their registry entries.

## Wikimedia Commons

Used as filler where the operator archive has no coverage. Each row is the Commons file, its author and its licence; the local copy is resized and stripped of metadata but not otherwise altered.

| Local file | Commons file | Author | Licence |
| --- | --- | --- | --- |
| `/images/afcon-arusha-city.webp` | [File:Arusha_City_view.jpg](https://commons.wikimedia.org/wiki/Arusha_City_view.jpg) | Halidtz | CC BY-SA 4.0 |
| `/images/afcon-arusha-stadium.webp` | [File:Samia_Suluhu_Hassan_Stadium.jpg](https://commons.wikimedia.org/wiki/Samia_Suluhu_Hassan_Stadium.jpg) | Ymax2016 | CC0 |
| `/images/afcon-dar-city.webp` | [File:Dar_es_Salaam_before_dusk.jpg](https://commons.wikimedia.org/wiki/Dar_es_Salaam_before_dusk.jpg) | Muhammad Mahdi Karim | GFDL 1.2 |
| `/images/afcon-mkapa-stadium.webp` | [File:UwanjaWaTaifaTanzania.jpg](https://commons.wikimedia.org/wiki/UwanjaWaTaifaTanzania.jpg) | Mxcarter | CC BY-SA 4.0 |
| `/images/amboni-caves-chamber.webp` | [File:Amboni_Caves,_Tanga_3.jpg](https://commons.wikimedia.org/wiki/Amboni_Caves%2C_Tanga_3.jpg) | Veronika Berdnikova | CC BY-SA 4.0 |
| `/images/gombe-chimpanzee.webp` | [File:Chimpanzee_Gombe_Tanzania.jpg](https://commons.wikimedia.org/wiki/Chimpanzee_Gombe_Tanzania.jpg) | AmyAbroad | CC BY-SA 4.0 |
| `/images/kilimanjaro-summit-clear.webp` | [File:Mountain_at_the_border_of_Kenya_and_Tanzania-_Mount_Kilimanjaro_08.jpg](https://commons.wikimedia.org/wiki/Mountain_at_the_border_of_Kenya_and_Tanzania-_Mount_Kilimanjaro_08.jpg) | RVBS | CC BY-SA 4.0 |
| `/images/kitulo-plateau-flowers.webp` | [File:Kitulo_National_Park.jpg](https://commons.wikimedia.org/wiki/Kitulo_National_Park.jpg) | Daniel Msirikale | CC BY-SA 4.0 |
| `/images/lake-natron-flamingos.webp` | [File:Flamingos_at_Lake_Natron,_Tanzania.jpg](https://commons.wikimedia.org/wiki/Flamingos_at_Lake_Natron%2C_Tanzania.jpg) | Christoph Strässler | CC BY-SA 2.0 |
| `/images/lake-victoria-sunset.webp` | [File:Lake_Victoria_2005_Sunset2.jpg](https://commons.wikimedia.org/wiki/Lake_Victoria_2005_Sunset2.jpg) | Robin Hutton | CC BY 2.0 |
| `/images/maasai-enkaji-house.webp` | [File:Maasai_People_Hut_(_Enkaji_).jpg](https://commons.wikimedia.org/wiki/Maasai_People_Hut_(_Enkaji_).jpg) | Samuel Kiongo | CC BY-SA 3.0 |
| `/images/maasai-manyatta-aerial.webp` | [File:Traditional_Maasai_village_in_the_Ngorongoro_Conservation_Area.jpg](https://commons.wikimedia.org/wiki/Traditional_Maasai_village_in_the_Ngorongoro_Conservation_Area.jpg) | Arnold Tibaijuka | CC BY-SA 4.0 |
| `/images/mafia-island-lagoon.webp` | [File:Natural_Lagoon_on_Mafia_Island_-_Marine_Park.jpg](https://commons.wikimedia.org/wiki/Natural_Lagoon_on_Mafia_Island_-_Marine_Park.jpg) | KangaMafia | CC BY-SA 4.0 |
| `/images/mahale-chimpanzee.webp` | [File:Eastern_chimpanzee.jpg](https://commons.wikimedia.org/wiki/Eastern_chimpanzee.jpg) | Roland | CC BY 2.0 |
| `/images/manyara-lakeshore-wildlife.webp` | [File:Lakeshore_and_wildlife,_Lake_Manyara_National_Park_(2015).jpg](https://commons.wikimedia.org/wiki/Lakeshore_and_wildlife%2C_Lake_Manyara_National_Park_(2015).jpg) | John Mackenzie Burke | CC BY-SA 4.0 |
| `/images/mara-river-crossing.webp` | [File:Western_white-bearded_wildebeest_(Connochaetes_taurinus_mearnsi)_Mara_River_crossing_1a.jpg](https://commons.wikimedia.org/wiki/Western_white-bearded_wildebeest_(Connochaetes_taurinus_mearnsi)_Mara_River_crossing_1a.jpg) | Charles J. Sharp | CC BY-SA 4.0 |
| `/images/ngorongoro-crater-panorama.webp` | [File:Ngorongoro_Crater_Panorama.jpg](https://commons.wikimedia.org/wiki/Ngorongoro_Crater_Panorama.jpg) | Thomas Huston | CC BY-SA 3.0 |
| `/images/ngorongoro-crater-rim.webp` | [File:Ngorongoro_Crater_from_Serena_Lodge,_Tanzania.jpg](https://commons.wikimedia.org/wiki/Ngorongoro_Crater_from_Serena_Lodge%2C_Tanzania.jpg) | Charles J. Sharp | CC BY-SA 4.0 |
| `/images/nyerere-nile-crocodile.webp` | [File:Nyerere_National_Park_(162).jpg](https://commons.wikimedia.org/wiki/Nyerere_National_Park_(162).jpg) | Erasmus Kamugisha | CC BY-SA 4.0 |
| `/images/olduvai-gorge-rim.webp` | [File:Olduvai_Gorge_or_Oldupai_Gorge.jpg](https://commons.wikimedia.org/wiki/Olduvai_Gorge_or_Oldupai_Gorge.jpg) | Noel Feans | CC BY 2.0 |
| `/images/rift-valley-escarpment.webp` | [File:Lake_Manyara_National_Park_seen_from_Escarpment_Lodge_(1)_(28581222315).jpg](https://commons.wikimedia.org/wiki/Lake_Manyara_National_Park_seen_from_Escarpment_Lodge_(1)_(28581222315).jpg) | Richard Mortel | CC BY 2.0 |
| `/images/ruaha-open-savanna.webp` | [File:Ruaha_National_Park_landscape_(12)_(28745370620).jpg](https://commons.wikimedia.org/wiki/Ruaha_National_Park_landscape_(12)_(28745370620).jpg) | Richard Mortel | CC BY 2.0 |
| `/images/saadani-baobab.webp` | [File:A_baobab_Tree_beside_the_road_in_Saadani_National_Park.jpg](https://commons.wikimedia.org/wiki/A_baobab_Tree_beside_the_road_in_Saadani_National_Park.jpg) | Rasheedhrasheed | CC BY-SA 4.0 |
| `/images/tarangire-serval.webp` | [File:Serval_(Leptailurus_serval),_parque_nacional_de_Tarangire,_Tanzania,_2024-05-25,_DD_54.jpg](https://commons.wikimedia.org/wiki/Serval_(Leptailurus_serval)%2C_parque_nacional_de_Tarangire%2C_Tanzania%2C_2024-05-25%2C_DD_54.jpg) | Diego Delso | CC BY-SA 4.0 |
| `/images/udzungwa-montane-forest.webp` | [File:Udzungwa_Scarp_Forest_20251206_075944.jpg](https://commons.wikimedia.org/wiki/Udzungwa_Scarp_Forest_20251206_075944.jpg) | Josefito123 | CC BY 4.0 |
| `/images/udzungwa-sanje-mangabey.webp` | [File:Tanzania_-Sanje_Mangabey.jpg](https://commons.wikimedia.org/wiki/Tanzania_-Sanje_Mangabey.jpg) | Marc Veraart | CC BY 2.0 |

## Miale originals, supplied 1 December 2026

Nineteen frames handed over directly by the company, with the supply date recorded per file in `src/lib/media.json` as `provenance`. The 14 wildlife frames are published. The 5 frames showing the photographer are registered so the archive stays complete but are not rendered anywhere: the site does not publish identifiable people. Their EXIF was stripped by the transfer channel, so no camera or author metadata survived.

| Local file | Published | Dimensions | Weight |
| --- | --- | --- | --- |
| `/images/black-rhino-resting-with-zebra.webp` | yes | 1276x1600 | 312 KB |
| `/images/cheetah-cub-face-portrait.webp` | yes | 1252x1600 | 268 KB |
| `/images/cheetah-grooming-her-cub.webp` | yes | 1600x1068 | 231 KB |
| `/images/cheetah-head-in-profile.webp` | yes | 1181x1600 | 176 KB |
| `/images/chimpanzee-eye-through-leaves.webp` | yes | 1600x1067 | 78 KB |
| `/images/chimpanzee-portrait-in-forest.webp` | yes | 1600x1068 | 129 KB |
| `/images/elephant-tusk-and-ear-profile.webp` | yes | 1600x1068 | 137 KB |
| `/images/flower-mantis-on-a-bloom.webp` | yes | 1064x1600 | 63 KB |
| `/images/green-chameleon-on-a-branch.webp` | yes | 1301x1600 | 95 KB |
| `/images/hornbill-red-faced-portrait.webp` | yes | 1600x1067 | 55 KB |
| `/images/leopard-turning-in-golden-grass.webp` | yes | 1600x1068 | 99 KB |
| `/images/lioness-face-in-half-light.webp` | yes | 1213x1600 | 173 KB |
| `/images/lioness-stretching-on-open-sand.webp` | yes | 1600x1067 | 119 KB |
| `/images/male-lion-on-burned-ground.webp` | yes | 1600x1068 | 197 KB |
| `/images/photographer-against-a-hedge.webp` | no, shows a person | 960x1280 | 117 KB |
| `/images/photographer-aiming-at-sunset.webp` | no, shows a person | 1080x1080 | 146 KB |
| `/images/photographer-aiming-his-lens.webp` | no, shows a person | 960x1280 | 158 KB |
| `/images/photographer-at-the-miale-vehicle.webp` | no, shows a person | 1600x1200 | 117 KB |
| `/images/photographer-behind-the-miale-landcruiser.webp` | no, shows a person | 720x1600 | 90 KB |
| `/images/photographer-between-two-miale-vehicles.webp` | no, shows a person | 1600x1200 | 110 KB |
| `/images/photographer-checking-his-lens.webp` | no, shows a person | 960x1280 | 147 KB |
| `/images/photographer-with-mountains-behind.webp` | no, shows a person | 1254x1254 | 158 KB |
| `/images/rhino-head-and-horns-portrait.webp` | yes | 1173x1600 | 118 KB |
| `/images/selfie-in-the-safari-vehicle.webp` | no, shows a person | 808x1080 | 97 KB |
| `/images/selfie-in-the-safari-vehicle-lawis-detail.webp` | no, shows a person | 200x267 | 5 KB |
| `/images/tree-frog-on-a-branch-at-night.webp` | yes | 1600x1068 | 48 KB |
| `/images/wild-dog-stepping-forward.webp` | yes | 1600x1068 | 101 KB |

## Operator photography

Supplied by the tour operator for use on this site, and served from `public/images`. No per-file author, location or source agreement was passed with them; the table records only what the registry can prove. Credits will be filled in as the client confirms them.

| Local file | Dimensions | Weight |
| --- | --- | --- |
| `/images/acacia-and-safari-vehicle.webp` | 1024x683 | 91 KB |
| `/images/baby-elephant-feeding.webp` | 1024x1433 | 173 KB |
| `/images/buffalo-and-lioness-standoff.webp` | 1024x683 | 59 KB |
| `/images/buffalo-with-cattle-egret.webp` | 1024x683 | 109 KB |
| `/images/cape-buffalo-dry-grass.webp` | 1024x683 | 66 KB |
| `/images/cheetah-close-encounter.webp` | 1024x1434 | 162 KB |
| `/images/cheetah-in-tall-grass.webp` | 1024x683 | 70 KB |
| `/images/cheetah-stalking-golden-grass.webp` | 1024x1534 | 206 KB |
| `/images/cheetah-termite-mound.webp` | 1024x1433 | 86 KB |
| `/images/elephant-calf-between-adults.webp` | 1024x1534 | 206 KB |
| `/images/elephant-cow-and-calf.webp` | 1024x683 | 92 KB |
| `/images/elephant-family-crossing.webp` | 1024x683 | 96 KB |
| `/images/elephant-head-on-portrait.webp` | 1024x1534 | 162 KB |
| `/images/elephant-through-shrubs.webp` | 1024x1433 | 171 KB |
| `/images/elephants-head-on-bush.webp` | 1024x1433 | 232 KB |
| `/images/elephants-under-acacia-monochrome.webp` | 1024x731 | 34 KB |
| `/images/elephants-under-tree.webp` | 1024x683 | 161 KB |
| `/images/flamingo-in-flight.webp` | 1024x684 | 17 KB |
| `/images/flamingos-shallow-water.webp` | 1024x1434 | 101 KB |
| `/images/giraffe-above-shrubs.webp` | 1024x1534 | 117 KB |
| `/images/giraffe-profile-savanna.webp` | 1024x1534 | 174 KB |
| `/images/giraffes-at-dead-tree.webp` | 1024x683 | 63 KB |
| `/images/giraffes-in-mist.webp` | 1024x1534 | 86 KB |
| `/images/giraffes-necking.webp` | 1024x1534 | 54 KB |
| `/images/giraffes-open-grassland.webp` | 1024x683 | 49 KB |
| `/images/hippo-open-mouth.webp` | 1024x1534 | 153 KB |
| `/images/hippo-pool.webp` | 1024x683 | 82 KB |
| `/images/impala-on-track-edge.webp` | 1024x684 | 56 KB |
| `/images/impala-with-young.webp` | 1024x1534 | 158 KB |
| `/images/leopard-in-bush.webp` | 1024x683 | 144 KB |
| `/images/leopard-on-branch.webp` | 1024x732 | 185 KB |
| `/images/lilac-breasted-roller-branch.webp` | 1024x1434 | 62 KB |
| `/images/lion-cub-and-adult.webp` | 1024x683 | 160 KB |
| `/images/lion-cub-in-grass.webp` | 840x1259 | 192 KB |
| `/images/lion-cubs-on-track.webp` | 1024x683 | 97 KB |
| `/images/lion-pride-on-kopje.webp` | 1024x683 | 81 KB |
| `/images/lioness-and-cubs-golden-hour.webp` | 1024x683 | 112 KB |
| `/images/lioness-approaching-camera.webp` | 1024x1434 | 149 KB |
| `/images/lioness-between-tree-trunks.webp` | 1024x1434 | 169 KB |
| `/images/lioness-cubs-storm-sky.webp` | 1024x683 | 82 KB |
| `/images/lioness-nursing-cubs.webp` | 1024x683 | 122 KB |
| `/images/lioness-pride-close-up.webp` | 1024x1433 | 96 KB |
| `/images/lioness-shadowed-golden-light.webp` | 1024x683 | 172 KB |
| `/images/lionesses-golden-grass.webp` | 1024x684 | 82 KB |
| `/images/lionesses-in-green-grass.webp` | 1024x683 | 149 KB |
| `/images/lions-on-rocks-warm-light.webp` | 1024x683 | 92 KB |
| `/images/male-lion-green-grass.webp` | 1024x683 | 144 KB |
| `/images/male-lion-through-foliage.webp` | 1024x1534 | 243 KB |
| `/images/male-lion-yawning.webp` | 1024x1433 | 247 KB |
| `/images/ostriches-golden-grass.webp` | 1024x683 | 55 KB |
| `/images/sable-antelope-portrait.webp` | 1024x683 | 76 KB |
| `/images/sausage-tree-savanna.webp` | 1024x1534 | 307 KB |
| `/images/serengeti-balloons-sunrise.webp` | 1024x683 | 99 KB |
| `/images/single-acacia-green-plains.webp` | 1024x683 | 158 KB |
| `/images/tent-camp-detail.webp` | 1024x683 | 45 KB |
| `/images/tent-deck-bathtub-view.webp` | 1024x683 | 57 KB |
| `/images/tented-camp-aerial-sunset.webp` | 1024x768 | 86 KB |
| `/images/tented-suite-interior.webp` | 1024x683 | 67 KB |
| `/images/three-cheetahs-on-sands.webp` | 1024x683 | 89 KB |
| `/images/topi-red-coat.webp` | 1024x1434 | 203 KB |
| `/images/two-giraffes-blue-sky.webp` | 1024x1433 | 164 KB |
| `/images/two-male-lions.webp` | 1024x683 | 189 KB |
| `/images/umbrella-acacia-open-plain.webp` | 1024x683 | 27 KB |
| `/images/wildebeest-facing-camera.webp` | 1024x683 | 113 KB |
| `/images/wildebeest-grazing-herd.webp` | 1024x1434 | 175 KB |
| `/images/wildebeest-herd-green-plain.webp` | 1024x1433 | 150 KB |
| `/images/wildebeest-herd-with-hyena.webp` | 1024x683 | 116 KB |
| `/images/wildebeest-river-crossing.webp` | 1024x684 | 192 KB |
| `/images/wildebeest-striding.webp` | 1024x683 | 67 KB |
| `/images/wildebeest-with-bird-flock.webp` | 1024x732 | 36 KB |
| `/images/zebra-with-wildebeest.webp` | 1024x683 | 135 KB |
| `/images/zebras-at-waterhole.webp` | 1024x683 | 120 KB |

## Brand mark

- `/images/brand/miale-wordmark.webp` (577x96, 13 KB) — Miale wordmark, client supplied.
- `/images/brand/miale-wordmark-on-dark.webp` (577x96, 14 KB) — Miale wordmark, client supplied.
- `/images/brand/miale-wordmark.webp` (577x96, 13 KB) — Miale wordmark, client supplied.

## Typefaces

Cormorant Garamond and Plus Jakarta Sans are handled by `next/font`, which bundles them from the Google Fonts
registry and ships the licence inside the build. Cormorant is requested with its Cyrillic subset because it is the
one brand face that has Russian outlines; Plus Jakarta Sans publishes only latin, latin-ext, cyrillic-ext and
vietnamese, and cyrillic-ext begins at U+0460, so it contains no glyph in the range U+0400-045F that Russian is
written in. The three self-hosted faces below exist because of those gaps: two Arabic faces load on `/ar` only, and
Inter covers Cyrillic for `/ru` only.

All three are **modified versions**, subset locally to the ranges the dictionaries actually use, keeping every
GSUB/GPOS/GDEF table and the 400-700 weight axis, then recompressed to woff2. The Arabic upstream is the Noto
Project (copyright 2022 The Noto Project Authors, https://github.com/notofonts/arabic); Inter is the rsms project
(copyright 2020 The Inter Project Authors, https://github.com/rsms/inter). Both are SIL Open Font License 1.1, whose
text is kept verbatim beside each file. Subsetting is a permitted use of the OFL; the family names are unchanged,
which is how Google Fonts itself serves the same slices, but it is the one point a licensor might want confirmed.

| File | Weight | Licence shipped |
| --- | --- | --- |
| `/fonts/noto-naskh-arabic.woff2` | 43 KB | OFL.txt beside it |
| `/fonts/noto-sans-arabic.woff2` | 66 KB | OFL.txt beside it |
| `/fonts/inter-cyrillic.woff2` | 13 KB | MISSING |

## Missing provenance

75 files carry no per-file licence record in `src/lib/media.json`. The public `/credits` page lists the 26 Commons files properly and describes the rest as held in the Miale library rather than licensing them, which is accurate but thin. Before any of those frames are reused off this site, confirm the operator's written permission covers that use. The December 2026 batch above is the standard to hold them to: date, channel and a published or withheld decision per file.
