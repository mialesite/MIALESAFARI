// Read-only probe of what production Firestore actually exposes to a visitor who has not signed in.
//
//   node scripts/security/census.mjs
//
// Every call here is one any browser can make: the same REST endpoint the site's own SDK calls, with
// no credentials. Nothing is written and nothing is enumerated past the first page. The point is that
// it asks the live system rather than the file in the repository, because the two turned out to agree
// on neither of the two things that mattered: one collection the committed rules open was refused,
// and one the committed rules close was wide open.
//
// Output goes to docs/security/evidence/live-read-surface.txt, re-generated before each review.
const BASE =
  "https://firestore.googleapis.com/v1/projects/mushaz-3ef43/databases/(default)/documents";

// Collections the public pages of this site actually read, taken from the query calls in src/app:
// itineraries and destinations only. Everything else below is checked to see whether it is open
// anyway.
const NEEDED_PUBLICLY = new Set(["itineraries", "destinations"]);

async function probe(name) {
  const res = await fetch(`${BASE}/${name}?pageSize=100`);
  if (!res.ok) return { code: res.status };
  const json = await res.json().catch(() => ({}));
  return { code: res.status, docs: json.documents ?? [], more: Boolean(json.nextPageToken) };
}

const rows = [];
for (const name of [
  "itineraries", "destinations", "hero_slides", "media", "categories", "products",
  "bookings", "messages", "newsletter", "orders", "coupons", "flash_sales",
  "email_signatures", "inventory_logs", "users", "system", "activity_logs",
]) {
  const r = await probe(name);
  if (r.code !== 200) {
    rows.push({ name, verdict: `HTTP ${r.code}`, detail: r.code === 403 ? "refused" : "not found" });
    continue;
  }
  const counts = new Map();
  for (const d of r.docs) {
    const s = d.fields?.status?.stringValue ?? "(no status field)";
    counts.set(s, (counts.get(s) ?? 0) + 1);
  }
  const hidden = r.docs
    .filter((d) => {
      const s = d.fields?.status?.stringValue;
      return s !== undefined && s !== "active";
    })
    .map((d) => `${d.name.split("/").pop()}[${d.fields.status.stringValue}]`);
  rows.push({
    name,
    verdict: "OPEN",
    detail: `${r.docs.length} docs${r.more ? "+" : ""} ${[...counts].map(([k, v]) => `${k}:${v}`).join(" ")}`,
    hidden,
  });
}

console.log(`=== anonymous read surface of ${"mushaz-3ef43"} ===`);
console.log("probed", new Date().toISOString().slice(0, 16).replace("T", " "), "UTC, from a machine with no credentials\n");
console.log("collection         result   what an unsigned visitor sees");
let openUnneeded = 0;
let leakedHidden = [];
for (const row of rows) {
  const note = row.verdict === "OPEN" && !NEEDED_PUBLICLY.has(row.name) ? "  <-- nothing on a public page reads this" : "";
  console.log(`${row.name.padEnd(18)} ${row.verdict.padEnd(7)}  ${row.detail}${note}`);
  if (row.verdict === "OPEN" && !NEEDED_PUBLICLY.has(row.name)) openUnneeded += 1;
  if (row.hidden?.length) leakedHidden.push([row.name, row.hidden]);
}

console.log("\nrows with a non-active status that a stranger can still enumerate:");
for (const [name, ids] of leakedHidden) console.log(`  ${name}: ${ids.join(" ")}`);
if (!leakedHidden.length) console.log("  none");

console.log(`\n${openUnneeded} collection(s) are open to the public that no public page needs.`);
console.log("If the refusals above are all HTTP 403 and the only OPEN rows are itineraries, destinations,");
console.log("hero_slides, media and categories, the live rules match the file in the repository.");
