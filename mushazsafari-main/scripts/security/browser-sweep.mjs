/**
 * Browser sweep for the security header set: load each page in a real Chrome and
 * report what the policy refused, what the console printed, and what failed to load.
 *
 *   node scripts/security/browser-sweep.mjs [BASE_URL]
 *
 * Needs Chrome running with a remote debugging port, e.g.
 *   /Applications/Google\ Chrome.app/Contents/MacOS/Google\ Chrome \
 *     --remote-debugging-port=9233 --user-data-dir=/tmp/csp-sweep-profile --headless=new
 * and a built app serving BASE_URL (npm run build && npx next start -p 3012).
 *
 * What this cannot see: the subresources of the embedded Google map. That frame is a
 * separate document with its own headers, so our policy does not govern its tiles and
 * this page-session capture does not receive its requests. The frame is checked for
 * presence and for the absence of a refusal, which is the part our change controls.
 */
const CDP_HTTP = process.env.CDP_HTTP || "http://127.0.0.1:9233";
const BASE = process.argv[2] || "http://127.0.0.1:3012";
const WAIT_MS = Number(process.env.WAIT_MS || 9000);

const PAGES = [
  ["/", "homepage, canonical"],
  ["/en", "homepage, prefixed"],
  ["/itineraries", "expedition list"],
  ["/tours/serengeti-migration-journey", "expedition detail"],
  ["/contact", "contact form and map embed"],
  ["/admin/settings", "admin gate, signed out"],
  ["/does-not-exist", "404 page"],
];

let nextId = 1;
const pending = new Map();
const listeners = [];
let socket;

function send(method, params = {}, sessionId) {
  const id = nextId++;
  const payload = { id, method, params };
  if (sessionId) payload.sessionId = sessionId;
  return new Promise((resolve, reject) => {
    pending.set(id, { resolve, reject });
    socket.send(JSON.stringify(payload));
  });
}

function on(method, fn) {
  listeners.push({ method, fn });
}

async function main() {
  const version = await (await fetch(`${CDP_HTTP}/json/version`)).json();
  socket = new WebSocket(version.webSocketDebuggerUrl);
  await new Promise((res, rej) => {
    socket.onopen = res;
    socket.onerror = () => rej(new Error("cannot reach Chrome on " + CDP_HTTP));
  });
  socket.onmessage = (ev) => {
    const msg = JSON.parse(ev.data);
    if (msg.id && pending.has(msg.id)) {
      const { resolve, reject } = pending.get(msg.id);
      pending.delete(msg.id);
      msg.error ? reject(new Error(msg.error.message)) : resolve(msg.result);
      return;
    }
    if (msg.method) {
      for (const l of listeners) {
        if (l.method === msg.method) l.fn(msg.params);
      }
    }
  };

  const rows = [];

  for (const [path, label] of PAGES) {
    const url = BASE + path;
    listeners.length = 0;
    const refused = [];
    const errors = [];
    const warns = [];
    const failed = [];
    const urls = new Map();
    let requests = 0;

    on("Log.entryAdded", ({ entry }) => {
      const text = `${entry.text ?? ""} ${entry.source ?? ""}`;
      if (/content security policy|refused to|blocked by/i.test(text)) {
        refused.push(text.trim().slice(0, 160));
      } else if (entry.level === "error") {
        errors.push(text.trim().slice(0, 160));
      }
    });
    on("Runtime.consoleAPICalled", ({ type, args }) => {
      if (type !== "error" && type !== "warning") return;
      const text = (args ?? []).map((a) => a.value ?? a.description ?? "").join(" ").trim();
      if (!text) return;
      if (/content security policy|refused to|blocked by/i.test(text)) refused.push(text.slice(0, 160));
      else if (type === "error") errors.push(text.slice(0, 160));
      else warns.push(text.slice(0, 160));
    });
    on("Network.loadingFailed", ({ errorText, blockedReason, type, requestId }) => {
      if (type === "Other" && !blockedReason) return;
      const where = urls.get(requestId) || "";
      failed.push(
        `${blockedReason ? `blocked:${blockedReason}` : errorText || "failed"} ${where.replace(/^https?:\/\/[^/]+/, "")}`.trim(),
      );
    });
    on("Network.requestWillBeSent", ({ request, requestId }) => {
      requests++;
      urls.set(requestId, request.url);
    });

    const { targetId } = await send("Target.createTarget", { url: "about:blank" }, null);
    const sessionId = (await send("Target.attachToTarget", { targetId, flatten: true }, null))
      .sessionId;

    await send("Page.enable", {}, sessionId);
    await send("Network.enable", {}, sessionId);
    await send("Runtime.enable", {}, sessionId);
    await send("Log.enable", {}, sessionId);
    await send("Page.navigate", { url }, sessionId);
    await new Promise((r) => setTimeout(r, WAIT_MS));

    const probe = await send(
      "Runtime.evaluate",
      {
        expression: `JSON.stringify({
          frames: [...document.querySelectorAll('iframe')].map(f => f.src.slice(0, 60)),
          imagesBroken: [...document.images].filter(i => i.complete && i.naturalWidth === 0).length,
          imagesTotal: document.images.length,
        })`,
        returnByValue: true,
      },
      sessionId,
    );
    const dom = JSON.parse(probe.result.value);

    const finalUrl = await send("Page.getNavigationHistory", {}, sessionId).then(
      (h) => h.entries[h.currentIndex].url,
    );

    await send("Target.closeTarget", { targetId }, null);

    rows.push({
      label,
      path,
      finalUrl,
      requests,
      refused: [...new Set(refused)],
      errors: [...new Set(errors)],
      warns: [...new Set(warns)],
      failed: [...new Set(failed)],
      ...dom,
    });
  }

  let bad = 0;
  for (const r of rows) {
    const landed = r.finalUrl.endsWith(r.path) ? "" : `  -> lands on ${r.finalUrl.replace(/^https?:\/\/[^/]+/, "")}`;
    console.log(`\n${r.label}  ${r.path}${landed}`);
    console.log(`  ${r.requests} requests, ${r.imagesTotal} img tags, ${r.imagesBroken} broken, frames: ${r.frames.join(", ") || "none"}`);
    if (r.refused.length) {
      bad += r.refused.length;
      for (const line of r.refused) console.log(`  CSP REFUSAL  ${line}`);
    }
    if (r.errors.length) {
      bad += r.errors.length;
      for (const line of r.errors) console.log(`  console error  ${line}`);
    }
    if (r.failed.length) {
      bad += r.failed.length;
      for (const line of r.failed) console.log(`  load failure   ${line}`);
    }
    if (r.warns.length) {
      for (const line of r.warns) console.log(`  console warning  ${line}`);
    }
  }

  const warnCount = rows.reduce((n, r) => n + r.warns.length, 0);
  console.log(
    `\n${rows.length} pages swept, ${bad} CSP refusals, console errors and load failures combined, ${warnCount} warnings not counted.`,
  );
  console.log(
    "Subresources inside the map embed are outside this capture and outside our policy; see the header comment.",
  );
  process.exit(bad > 0 ? 1 : 0);
}

main().catch((err) => {
  console.error("sweep failed:", err.message);
  process.exit(1);
});
