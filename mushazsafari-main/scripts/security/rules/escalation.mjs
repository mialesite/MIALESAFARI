// Focused demonstration, not a regression suite.
//
// The 44-assertion suite in check.mjs tests the file in the working tree. This one asks two
// narrower questions and is meant to be run twice, against the rules that are published today
// and against the rules that are proposed, so the difference between them is a table rather
// than an adjective.
//
// Part A asks which email addresses the rules accept as staff. It is the only way to state what
// matches() actually does, because the answer depends on whether the rules language anchors the
// regular expression, and reasoning about it from the syntax alone produced a wrong finding once
// already. Each row is a real attempt against the emulator.
//
// Part B asks what an accepted-but-illegitimate identity can then do.
//
// Firebase's public identity endpoint mints a token for any address at all, using only the web
// API key that is already in the page source, so every identity below is one a stranger can
// create from a curl command. The two baseline rows exist so the finding cannot be overstated:
// an anonymous visitor was already refused under both files, and real staff was already allowed.
import { initializeTestEnvironment } from "@firebase/rules-unit-testing";
import { resolve } from "node:path";
import { doc, getDocs, setDoc, deleteDoc, updateDoc, collection } from "firebase/firestore";

const LABEL = process.env.RULES_LABEL || "rules under test";
const testEnv = await initializeTestEnvironment({
  projectId: "demo-miale-rules",
  firestore: { rulesPath: resolve("./firestore.rules"), host: "127.0.0.1", port: 8986 },
});

await testEnv.withSecurityRulesDisabled(async (ctx) => {
  const db = ctx.firestore();
  await setDoc(doc(db, "bookings", "existing"), { email: "visitor@example.com", status: "new" });
  await setDoc(doc(db, "system", "config"), { companySignature: "MIALE" });
  await setDoc(doc(db, "coupons", "c1"), { code: "SAVE20" });
  await setDoc(doc(db, "users", "u1"), { role: "customer" });
});

const asEmail = (email, verified = true) => {
  const claims = verified === null ? { email } : { email, email_verified: verified };
  return testEnv.authenticatedContext(`uid-${Math.random().toString(36).slice(2)}`, claims).firestore();
};

// A denial can arrive as a code or as text depending on the operation, and a list refusal
// carries neither of the strings a write refusal does. Both are checked, and anything else is
// reported as an error instead of being silently counted as a denial.
async function outcome(fn) {
  try {
    await fn();
    return "granted";
  } catch (error) {
    const text = String(error?.message ?? error);
    if (error?.code === "permission-denied" || /PERMISSION_DENIED|insufficient permissions/i.test(text)) return "denied";
    return `error: ${text.split("\n").map((s) => s.trim()).filter(Boolean)[0] ?? text}`.slice(0, 70);
  }
}

// ---------------------------------------------------------------- A. identity matrix
// The three addresses the office actually uses. Everything else accepted as staff is a bypass.
const LEGITIMATE = new Set(["info@mialesafari.com", "INFO@MIALESAFARI.COM", "bookings@mialesafaris.com"]);

const addresses = [
  ["info@mialesafari.com", true, "the real staff address"],
  ["INFO@MIALESAFARI.COM", true, "same, in capitals"],
  ["bookings@mialesafaris.com", true, "the second domain, plural"],
  ["ops@mialesafarisucks.com", true, "another domain that ends in the staff domain"],
  ["ops@mialesafari.com.attacker.net", true, "the staff domain as a prefix of a host an attacker owns"],
  ["ops@mialesafariXcom", true, "the dot left unescaped in the pattern"],
  ["ops@mialesafari-com", true, "a hyphen where the dot belongs"],
  ["ops@cdn.mialesafari.com", true, "a subdomain of the staff domain"],
  ["ops@mialesafari.co.tz", true, "the country-code version of the staff domain"],
  ["info@mialesafari.com ", true, "a trailing space"],
  ["info@mialesafari.com@evil.example", true, "an address wrapped around a real one"],
  ["whoever@mialesafari.com", false, "self-registered on the staff domain, mailbox never verified"],
  ["whoever@mialesafaris.com", false, "the same on the second domain, unverified"],
  ["whoever@mialesafari.com", null, "the token carries no verification claim at all"],
];

console.log(`\n=== A. WHICH ADDRESSES THE RULES ACCEPT AS STAFF, ${LABEL} ===`);
const matrix = [];
for (const [email, verified, note] of addresses) {
  const res = await outcome(() => getDocs(collection(asEmail(email, verified), "bookings")));
  matrix.push([email, verified, note, res]);
  console.log(`${res === "granted" ? "ACCEPTED" : res.padEnd(8)}  ${email.padEnd(38)} ${note}`);
}

// ---------------------------------------------------------------- B. what that identity can do
const LOOKALIKE = "ops@mialesafariXcom";
const UNVERIFIED = "whoever@mialesafari.com";
const attempts = [
  ["stranger reads the booking list", () => getDocs(collection(asEmail(LOOKALIKE), "bookings"))],
  ["stranger reads the coupon table", () => getDocs(collection(asEmail(LOOKALIKE), "coupons"))],
  ["stranger reads the users table", () => getDocs(collection(asEmail(UNVERIFIED, false), "users"))],
  ["stranger rewrites the mail settings", () => setDoc(doc(asEmail(UNVERIFIED, false), "system", "config"), { SMTP_PASS: "hunter2" })],
  ["stranger marks a booking paid", () => updateDoc(doc(asEmail(LOOKALIKE), "bookings", "existing"), { status: "paid" })],
  ["stranger deletes a booking", () => deleteDoc(doc(asEmail(UNVERIFIED, false), "bookings", "existing"))],
  ["token with no email claim reads bookings", () => getDocs(collection(testEnv.authenticatedContext("uid-x", { sub: "uid-x" }).firestore(), "bookings"))],
];
const baselines = [
  ["BASELINE anonymous visitor reads bookings", () => getDocs(collection(testEnv.unauthenticatedContext().firestore(), "bookings"))],
  ["BASELINE anonymous visitor reads the coupon table", () => getDocs(collection(testEnv.unauthenticatedContext().firestore(), "coupons"))],
  ["BASELINE real staff reads the coupon table", () => getDocs(collection(asEmail("info@mialesafari.com"), "coupons"))],
];

console.log(`\n=== B. REACH OF AN ILLEGITIMATE IDENTITY, ${LABEL} ===`);
const rows = [];
for (const [label, fn] of attempts) rows.push({ label, got: await outcome(fn), baseline: false });
for (const [label, fn] of baselines) rows.push({ label, got: await outcome(fn), baseline: true });
for (const row of rows) {
  const state = row.got === "granted" ? (row.baseline ? "granted " : "EXPOSED") : row.got.slice(0, 7).padEnd(7);
  console.log(`${state}  ${row.label}`);
}

const accepted = matrix.filter(([, , , r]) => r === "granted");
const bypass = accepted.filter(([email, verified]) => !(verified === true && LEGITIMATE.has(email)));
const exposed = rows.filter((r) => !r.baseline && r.got === "granted").length;
console.log(`\nAccepted as staff: ${accepted.length}/${addresses.length}.`);
console.log(
  bypass.length
    ? `Illegitimate addresses accepted, ${bypass.length} of them:\n${bypass.map(([e, v]) => `  ${e}${v === true ? "" : `  [email_verified: ${v}]`}`).join("\n")}`
    : "Every accepted address is one the office uses.",
);
console.log(`Illegitimate actions granted: ${exposed}/${attempts.length}`);
const errors = rows.filter((r) => r.got.startsWith("error")).length;
if (errors) console.log(`WARNING: ${errors} case(s) errored rather than being denied, so treat the count as unproven.`);

await testEnv.cleanup();
