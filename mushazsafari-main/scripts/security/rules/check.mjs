// Behavioural check of firestore.rules against the emulator.
// Run through: npx firebase-tools emulators:exec --only firestore "node check.mjs"
import { initializeTestEnvironment, assertSucceeds, assertFails } from "@firebase/rules-unit-testing";
import { resolve } from "node:path";
import {
  doc, getDoc, getDocs, setDoc, updateDoc, deleteDoc, addDoc, collection, query, where, serverTimestamp,
} from "firebase/firestore";

// The rules file is copied next to firebase.json before each run: firebase-tools
// resolves a rules path against the config directory, so an absolute path here
// would be joined instead of honoured, the emulator would silently fall back to
// allowing everything, and every "deny" assertion below would pass for the wrong
// reason.
const RULES = resolve("./firestore.rules");
const PORT = 8986;

const testEnv = await initializeTestEnvironment({
  projectId: "demo-miale-rules",
  firestore: { rulesPath: RULES, host: "127.0.0.1", port: PORT },
});

// ---------------------------------------------------------------- seed
const booking = (over = {}) => ({
  fullName: "Test Visitor", email: "visitor@example.com", startDate: "2026-08-01", endDate: "2026-08-05",
  adults: "2", children: "0", nationality: "Tanzania", tier: "luxury", budget: "4000",
  requests: "Short note", tripDays: 4, createdAt: serverTimestamp(), ...over,
});
const message = (over = {}) => ({
  fullName: "Test Visitor", email: "visitor@example.com", phone: "+255700000000",
  travelWindow: "August", partySize: "2", message: "Short enquiry", createdAt: serverTimestamp(), ...over,
});

await testEnv.withSecurityRulesDisabled(async (ctx) => {
  const db = ctx.firestore();
  await setDoc(doc(db, "itineraries", "active-one"), { status: "active", title: "Ngorongoro" });
  await setDoc(doc(db, "itineraries", "draft-one"), { status: "draft", title: "Unpublished" });
  await setDoc(doc(db, "itineraries", "published-one"), { status: "published", title: "Retired listing" });
  await setDoc(doc(db, "destinations", "active-dest"), { status: "active", name: "Serengeti" });
  await setDoc(doc(db, "hero_slides", "slide-1"), { title: "Hero" });
  await setDoc(doc(db, "media", "media-1"), { url: "https://example.com/a.jpg" });
  await setDoc(doc(db, "categories", "cat-1"), { name: "Nature" });
  await setDoc(doc(db, "bookings", "existing"), { email: "visitor@example.com" });
  await setDoc(doc(db, "system", "config"), { companySignature: "MIALE" });
  await setDoc(doc(db, "coupons", "c1"), { code: "SAVE" });
  await setDoc(doc(db, "products", "p1"), { status: "active", price: 250 });
});

// ------------------------------------------------------------- contexts
const anon = testEnv.unauthenticatedContext().firestore();

// Canary: with no rules loaded the emulator allows everything, which would turn
// every deny assertion below into a pass. Refuse to report a green suite in that
// state.
try {
  await assertFails(getDoc(doc(anon, "itineraries", "draft-one")));
} catch {
  console.log("ABORT: the emulator served a document that the rules deny, so the rules file was not loaded. Nothing below this line is evidence.");
  process.exit(2);
}

const asEmail = (email, verified = true) => {
  const claims = verified === null ? { email } : { email, email_verified: verified };
  return testEnv.authenticatedContext(`uid-${Math.random().toString(36).slice(2)}`, claims).firestore();
};
const staff = asEmail("info@mialesafari.com");
const staffUpper = asEmail("INFO@MIALESAFARI.COM");
const staffPlural = asEmail("bookings@mialesafaris.com");

const results = [];
async function check(label, expect, fn) {
  try {
    await (expect === "allow" ? assertSucceeds(fn()) : assertFails(fn()));
    results.push([true, label, expect]);
  } catch (error) {
    results.push([false, `${label} — ${String(error.message).split("\n")[0].slice(0, 90)}`, expect]);
  }
}

// ============================================ PUBLIC READS, AND WHERE THEY STOP
await check("anon reads active itinerary", "allow", () => getDoc(doc(anon, "itineraries", "active-one")));
await check("anon reads draft itinerary", "deny", () => getDoc(doc(anon, "itineraries", "draft-one")));
await check("anon reads published-but-not-active itinerary", "deny", () => getDoc(doc(anon, "itineraries", "published-one")));
await check("anon queries active itineraries", "allow", () => getDocs(query(collection(anon, "itineraries"), where("status", "==", "active"))));
await check("anon lists itineraries without filtering", "deny", () => getDocs(collection(anon, "itineraries")));
await check("anon reads active destination", "allow", () => getDoc(doc(anon, "destinations", "active-dest")));
// These three used to be open. Nothing on a public page reads them, so they are staff-only now,
// and the admin console has to still see them, which is what the staff rows below prove.
await check("anon reads hero slides", "deny", () => getDocs(collection(anon, "hero_slides")));
await check("anon reads media", "deny", () => getDoc(doc(anon, "media", "media-1")));
await check("anon reads categories", "deny", () => getDoc(doc(anon, "categories", "cat-1")));
await check("anon reads products", "deny", () => getDocs(collection(anon, "products")));

// ============================================ PUBLIC WRITE BOUNDS
await check("anon creates a well-formed booking", "allow", () => addDoc(collection(anon, "bookings"), booking()));
await check("anon creates a well-formed message", "allow", () => addDoc(collection(anon, "messages"), message()));
await check("anon creates a newsletter entry", "allow", () => addDoc(collection(anon, "newsletter"), { email: "a@b.example", createdAt: serverTimestamp() }));
await check("anon booking with 6k-char note", "deny", () => addDoc(collection(anon, "bookings"), booking({ requests: "x".repeat(6000) })));
await check("anon booking with 25 keys", "deny", () => addDoc(collection(anon, "bookings"), booking(Object.fromEntries(Array.from({ length: 13 }, (_, i) => [`extra${i}`, "y"])) )));
await check("anon booking with nested map", "deny", () => addDoc(collection(anon, "bookings"), booking({ payload: { deep: "value" } })));
await check("anon booking with list value", "deny", () => addDoc(collection(anon, "bookings"), booking({ tags: ["a", "b"] })));
await check("anon booking claiming role", "deny", () => addDoc(collection(anon, "bookings"), booking({ role: "admin" })));
await check("anon booking planting SMTP creds", "deny", () => addDoc(collection(anon, "bookings"), booking({ smtp_pass: "stolen" })));
await check("anon booking with future createdAt", "deny", () => addDoc(collection(anon, "bookings"), booking({ createdAt: { seconds: 2000000000, nanoseconds: 0 } })));
await check("anon newsletter with 400-char email", "deny", () => addDoc(collection(anon, "newsletter"), { email: "a".repeat(400), createdAt: serverTimestamp() }));
await check("anon empty submission", "deny", () => addDoc(collection(anon, "bookings"), {}));
await check("anon overwrites existing booking", "deny", () => setDoc(doc(anon, "bookings", "existing"), { email: "hijack@example.com" }));
await check("anon updates existing booking", "deny", () => updateDoc(doc(anon, "bookings", "existing"), { email: "hijack@example.com" }));
await check("anon deletes existing booking", "deny", () => deleteDoc(doc(anon, "bookings", "existing")));

// ============================================ PUBLIC READS OF PRIVATE DATA
await check("anon lists bookings", "deny", () => getDocs(collection(anon, "bookings")));
await check("anon reads one booking", "deny", () => getDoc(doc(anon, "bookings", "existing")));
await check("anon reads system/config", "deny", () => getDoc(doc(anon, "system", "config")));
await check("anon writes system/config", "deny", () => setDoc(doc(anon, "system", "config"), { companySignature: "PWNED" }));
await check("anon reads coupons", "deny", () => getDocs(collection(anon, "coupons")));
await check("anon writes a new collection", "deny", () => setDoc(doc(anon, "internal_audit", "x"), { a: 1 }));
await check("anon writes draft itinerary", "deny", () => setDoc(doc(anon, "itineraries", "draft-one"), { title: "changed" }));

// ============================================ IDENTITY BYPASS ATTEMPTS
await check("domain suffix bypass (.evil)", "deny", () => getDocs(collection(asEmail("a@mialesafari.com.attacker.net"), "bookings")));
await check("lookalike domain bypass", "deny", () => getDocs(collection(asEmail("a@mialesafarisucks.com"), "bookings")));
await check("unescaped-dot bypass", "deny", () => getDocs(collection(asEmail("a@mialesafariXcom"), "bookings")));
await check("subdomain bypass", "deny", () => getDocs(collection(asEmail("a@cdn.mialesafari.com"), "bookings")));
await check("UNVERIFIED staff-domain account", "deny", () => getDocs(collection(asEmail("self-registered@mialesafari.com", false), "bookings")));
await check("missing email_verified claim", "deny", () => getDocs(collection(asEmail("nobody@mialesafari.com", null), "bookings")));
await check("token with no email claim", "deny", () => getDocs(collection(testEnv.authenticatedContext("uid-no-email", { sub: "uid-no-email" }).firestore(), "bookings")));

// ============================================ STAFF PATHS
await check("staff reads bookings", "allow", () => getDocs(collection(staff, "bookings")));
await check("staff reads system/config", "allow", () => getDoc(doc(staff, "system", "config")));
await check("staff writes system/config", "allow", () => setDoc(doc(staff, "system", "config"), { companySignature: "MIALE" }));
await check("staff edits draft itinerary", "allow", () => setDoc(doc(staff, "itineraries", "draft-one"), { status: "active" }));
await check("staff deletes a message", "allow", () => deleteDoc(doc(staff, "messages", "existing")));
await check("staff writes a new collection", "allow", () => setDoc(doc(staff, "inventory_logs", "l1"), { at: "x" }));
await check("staff reads the media library", "allow", () => getDocs(collection(staff, "media")));
await check("staff reads hero slides", "allow", () => getDocs(collection(staff, "hero_slides")));
await check("staff reads the product table", "allow", () => getDocs(collection(staff, "products")));
await check("staff reads an unfiltered itinerary list", "allow", () => getDocs(collection(staff, "itineraries")));
await check("staff address in caps", "allow", () => getDocs(collection(staffUpper, "bookings")));
await check("second staff domain", "allow", () => getDocs(collection(staffPlural, "bookings")));

// ------------------------------------------------------------- report
const failed = results.filter(([ok]) => !ok);
const passed = results.length - failed.length;
console.log("\n=== FIRESTORE RULES ASSERTIONS ===");
for (const [ok, label, expect] of results) console.log(`${ok ? "PASS" : "FAIL"}  ${label.padEnd(46)} expected ${expect}`);
console.log(`\n${passed}/${results.length} assertions behaved as specified.`);
if (failed.length) {
  console.log("\nFAILURES:");
  for (const [, label] of failed) console.log(`  ${label}`);
}
await testEnv.cleanup();
process.exit(failed.length ? 1 : 0);
