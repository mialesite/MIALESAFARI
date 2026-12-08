// Drives the real verifier in src/lib/server/admin-auth.ts against a locally
// generated signing key. Nothing here touches the network or the project's
// credentials: the point is to prove the checks themselves, not a live session.
//
//   node scripts/security/admin-auth-check.mjs
//
// Exits non-zero if any case behaves other than specified.
import { register } from "node:module";
import { generateKeyPairSync, sign } from "node:crypto";

register(new URL("./alias-hooks.mjs", import.meta.url).href, import.meta.url);

const { identityFromToken } = await import(
  new URL("../../src/lib/server/admin-auth.ts", import.meta.url).href
);

const PROJECT = "mushaz-3ef43";
const ISSUER = `https://securetoken.google.com/${PROJECT}`;
const { privateKey, publicKey } = generateKeyPairSync("rsa", { modulusLength: 2048 });
const jwk = publicKey.export({ format: "jwk" });
const KID = "test-signing-key";

const b64 = (o) => Buffer.from(JSON.stringify(o)).toString("base64url");
const now = Math.floor(Date.now() / 1000);

function mint(head, claims, key = privateKey) {
  const body = `${b64(head)}.${b64(claims)}`;
  const sig = key ? sign("sha256", Buffer.from(body), key) : null;
  return sig ? `${body}.${sig.toString("base64url")}` : `${body}.`;
}

const staff = {
  iss: ISSUER,
  aud: PROJECT,
  sub: "uid-staff-1",
  iat: now - 30,
  exp: now + 3600,
  email: "info@mialesafari.com",
  email_verified: true,
};
const head = { alg: "RS256", typ: "JWT", kid: KID };

// A resolver that only knows the local key, mirroring how signingKey() looks up
// Google's published certificates by kid.
const resolveKey = async (kid) => (kid === KID ? { kid: KID, kty: "RSA", n: jwk.n, e: jwk.e } : null);
const noKeys = async () => null;

const cases = [
  ["accepts a verified staff token", mint(head, staff), resolveKey, "identity"],
  ["accepts the second staff domain", mint(head, { ...staff, email: "bookings@mialesafaris.com" }), resolveKey, "identity"],
  ["lowercases the address", mint(head, { ...staff, email: "INFO@MIALESAFARI.COM" }), resolveKey, "identity"],
  ["rejects an unverified mailbox", mint(head, { ...staff, email_verified: false }), resolveKey, null],
  ["rejects a missing verification claim", mint(head, { ...staff, email_verified: undefined }), resolveKey, null],
  ["rejects an outside domain", mint(head, { ...staff, email: "attacker@evil.example" }), resolveKey, null],
  ["rejects a lookalike suffix", mint(head, { ...staff, email: "a@evil-mialesafari.com" }), resolveKey, null],
  ["rejects a trailing-domain attack", mint(head, { ...staff, email: "a@mialesafari.com.attacker.example" }), resolveKey, null],
  ["rejects an unwrapped subdomain", mint(head, { ...staff, email: "a@x.mialesafari.com" }), resolveKey, null],
  ["rejects an expired token", mint(head, { ...staff, exp: now - 10 }), resolveKey, null],
  ["rejects a token issued in the future", mint(head, { ...staff, iat: now + 3600 }), resolveKey, null],
  ["rejects a foreign project issuer", mint(head, { ...staff, iss: "https://securetoken.google.com/other" }), resolveKey, null],
  ["rejects a foreign audience", mint(head, { ...staff, aud: "other-project" }), resolveKey, null],
  ["rejects an empty subject", mint(head, { ...staff, sub: "" }), resolveKey, null],
  ["rejects alg=HS256 (key confusion)", mint({ alg: "HS256", kid: KID }, staff), resolveKey, null],
  ["rejects alg=none", mint({ alg: "none", kid: KID }, staff, null), resolveKey, null],
  ["rejects a tampered payload", `${b64(head)}.${b64({ ...staff, email: "x@evil.example" })}.${mint(head, staff).split(".")[2]}`, resolveKey, null],
  ["rejects an unknown kid", mint(head, staff), noKeys, null],
  ["rejects a non-RSA certificate", mint(head, staff), async () => ({ kid: KID, kty: "EC", n: jwk.n, e: jwk.e }), null],
  ["rejects a signature from another key", mint(head, staff, generateKeyPairSync("rsa", { modulusLength: 2048 }).privateKey), resolveKey, null],
  ["rejects a truncated token", "a.b", resolveKey, null],
  ["rejects a non-base64 token", "!!!.!!!.!!!", resolveKey, null],
];

let pass = 0;
const failures = [];
for (const [label, token, resolver, expect] of cases) {
  let result;
  try {
    result = await identityFromToken(token, resolver);
  } catch (error) {
    result = `THREW: ${error.message}`;
  }
  const ok = expect === "identity" ? result && typeof result.uid === "string" : result === expect;
  if (ok) pass += 1;
  else failures.push([label, JSON.stringify(result)]);
  console.log(`${ok ? "PASS" : "FAIL"}  ${label.padEnd(38)} -> ${expect === "identity" ? (result ? `${result.email}/${result.uid}` : String(result)) : result === null ? "rejected" : JSON.stringify(result)}`);
}
console.log(`\n${pass}/${cases.length} verifier cases behaved as intended.`);
if (failures.length) {
  console.log("Unexpected:");
  for (const [l, r] of failures) console.log(`  ${l}: ${r}`);
  process.exit(1);
}
