import { existsSync } from "node:fs";

const SRC = new URL("../../src/", import.meta.url);

export async function resolve(specifier, context, next) {
  if (specifier.startsWith("@/")) {
    for (const cand of [`${specifier.slice(2)}.ts`, `${specifier.slice(2)}.tsx`, `${specifier.slice(2)}/index.ts`, `${specifier.slice(2)}/index.tsx`]) {
      const url = new URL(cand, SRC);
      if (existsSync(url)) return { url: url.href, shortCircuit: true };
    }
  }
  return next(specifier, context);
}
