/**
 * The short display strings that live outside the numbered dictionary: nav
 * items, filter chips, and the framing lines for the signature routes. They are
 * listed here once so every locale module is checked against the same set, and
 * so a value stored in Firestore can stay English while the label beside it
 * changes.
 */

/** Circuit names as the CMS stores them. */
export const CIRCUIT_VALUES = [
  "All",
  "Northern Circuit",
  "Southern Circuit",
  "Western Frontiers",
  "Zanzibar & Islands",
  "The Peaks",
];

/** Tour categories as the CMS stores them. */
export const CATEGORY_VALUES = [
  "All",
  "Migration",
  "Luxury",
  "Classic",
  "Mountain",
  "Zanzibar",
  "Family",
  "Bespoke",
];

/** Navbar and menu text, keyed by the exact English so the route data stays untouched. */
export const NAV_VALUES = [
  "Destinations",
  "Expeditions",
  "Parks",
  "The Base",
  "Contact",
  "Privacy",
  "Terms",
  "All destinations",
  "All expeditions",
  "About the desk",
  "By circuit",
  "Also worth knowing",
  "By style",
  "Good to know",
  "The company",
  "Fine print",
  "Coast · Mafia",
  "National parks",
  "The parks map",
  "Send the dates",
  "Park by park",
  "Ground, to scale",
  "Start a route",
  "Great Migration",
  "Built from scratch",
  "Herds and crossings",
  "Camp to camp",
  "The climb",
  "Beach at the end",
  "Your dates, your route",
  "Migration months",
  "When the herds move",
  "About Miale",
  "Where we plan from",
  "Talk to a planner",
  "Plan Your Safari",
  "Find Your Wild",
  "Loading...",
];

/** Route slug -> the English framing of what you do on it. */
export const EXPERIENCE_VALUES: Record<string, string> = {
  "serengeti-migration-journey": "Following the Great Migration",
  "central-serengeti-deep-dive": "Big Cat Tracking",
  "ndutu-calving-season": "Calving Season on the Plains",
  "kilimanjaro-lemosho-route": "Summiting Kilimanjaro",
  "tarangire-elephant-heritage": "Elephants and Ancient Baobabs",
  "zanzibar-stone-town-beach": "Stone Town and a Beach Finish",
  "nyerere-river-boat-safari": "Boat Safari on the Rufiji",
  "ruaha-wilderness-expedition": "Wild Dogs in Remote Ruaha",
  "mikumi-savanna-escape": "A Short Savanna Break",
  "gombe-chimpanzee-trek": "Chimps by Lake Tanganyika",
  "mahale-mountains-luxury": "Chimp Trekking in the Mountains",
};

/** Every display value a locale label map is expected to cover. */
export const VALUE_KEYS = [
  ...new Set([...CIRCUIT_VALUES, ...CATEGORY_VALUES, ...NAV_VALUES]),
];
