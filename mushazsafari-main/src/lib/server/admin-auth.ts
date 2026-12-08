import { createPublicKey, createVerify } from "node:crypto";
import { firebaseConfig } from "@/firebase/config";

/**
 * Server-side proof that whoever called an admin endpoint is staff.
 *
 * The project has no Admin SDK and no service-account key, so a Firebase ID
 * token is verified here against Google's published signing certificates
 * instead. That keeps the trust decision on the server without asking anyone
 * to generate a credential that grants whole-project write access.
 */

const PROJECT_ID = firebaseConfig.projectId;
const ISSUER = `https://securetoken.google.com/${PROJECT_ID}`;
const JWKS_URL =
  "https://www.googleapis.com/service_accounts/v1/jwk/securetoken@system.gserviceaccount.com";

/** The two mail domains firestore.rules already treats as staff. */
const STAFF_DOMAINS = ["mialesafari.com", "mialesafaris.com"];

export type AdminIdentity = { uid: string; email: string };

export type Jwk = { kid?: string; kty?: string; n?: string; e?: string };

/** Looks up the certificate a token's key id claims was used to sign it. */
export type KeyResolver = (kid: string) => Promise<Jwk | null>;

let keySet: Jwk[] = [];
let keySetAt = 0;
const KEYSET_FRESH_MS = 5 * 60 * 1000;

async function loadKeySet(): Promise<Jwk[]> {
  const response = await fetch(JWKS_URL, { cache: "no-store" });
  if (!response.ok) return [];
  const body = (await response.json().catch(() => null)) as { keys?: Jwk[] } | null;
  keySet = body?.keys ?? [];
  keySetAt = Date.now();
  return keySet;
}

async function signingKey(kid: string): Promise<Jwk | null> {
  if (!keySet.length || Date.now() - keySetAt > KEYSET_FRESH_MS) await loadKeySet();
  let key = keySet.find((k) => k.kid === kid);
  if (!key) {
    key = (await loadKeySet()).find((k) => k.kid === kid);
  }
  return key ?? null;
}

function decodeSegment(segment: string): Record<string, unknown> | null {
  try {
    const parsed = JSON.parse(Buffer.from(segment, "base64url").toString("utf8"));
    return parsed && typeof parsed === "object" ? parsed : null;
  } catch {
    return null;
  }
}

/**
 * Verifies one token. The key resolver is a parameter so the signature, claims
 * and domain rules can be exercised against a test key set; production callers
 * go through authenticateAdmin, which always uses Google's published
 * certificates.
 */
export async function identityFromToken(
  token: string,
  resolveKey: KeyResolver = signingKey,
): Promise<AdminIdentity | null> {
  const [encodedHeader, encodedPayload, encodedSignature] = token.split(".");
  if (!encodedHeader || !encodedPayload || !encodedSignature) return null;

  const head = decodeSegment(encodedHeader);
  const claims = decodeSegment(encodedPayload);
  if (!head || !claims) return null;
  if (head.alg !== "RS256" || typeof head.kid !== "string") return null;

  const key = await resolveKey(head.kid);
  if (!key || key.kty !== "RSA" || !key.n || !key.e) return null;

  try {
    const verifier = createVerify("RSA-SHA256");
    verifier.update(Buffer.from(`${encodedHeader}.${encodedPayload}`, "utf8"));
    verifier.end();
    const valid = verifier.verify(
      createPublicKey({ key: { kty: "RSA", n: key.n, e: key.e }, format: "jwk" }),
      Buffer.from(encodedSignature, "base64url"),
    );
    if (!valid) return null;
  } catch {
    return null;
  }

  const now = Math.floor(Date.now() / 1000);
  if (claims.iss !== ISSUER || claims.aud !== PROJECT_ID) return null;
  if (typeof claims.sub !== "string" || claims.sub.length === 0) return null;
  if (typeof claims.exp !== "number" || claims.exp <= now) return null;
  if (typeof claims.iat !== "number" || claims.iat > now + 60) return null;

  // A password account can be created against the public identity endpoint with
  // any address, so the domain alone proves nothing. Verification is the step
  // that requires actual control of the mailbox.
  if (claims.email_verified !== true) return null;

  const email = typeof claims.email === "string" ? claims.email.toLowerCase() : "";
  const allowed = STAFF_DOMAINS.some((domain) => email.endsWith(`@${domain}`));
  if (!allowed) return null;

  return { uid: claims.sub, email };
}

/**
 * Returns the caller's identity, or null. Every failure path returns null, so a
 * route that checks this answer fails closed.
 */
export async function authenticateAdmin(request: Request): Promise<AdminIdentity | null> {
  const header = request.headers.get("authorization") || "";
  const token = header.startsWith("Bearer ") ? header.slice(7).trim() : "";
  if (!token) return null;
  return identityFromToken(token);
}
