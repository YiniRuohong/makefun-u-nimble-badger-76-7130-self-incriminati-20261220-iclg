import { mkdir, writeFile } from "node:fs/promises";
import { dirname } from "node:path";
import { SENTENCE } from "./sentence.ts";

export type Verdict = { ok: true } | { ok: false; reason: string };

export function validateEntry(text: string): Verdict {
  if (text.length === 0) return { ok: false, reason: "empty" };
  if (text.length > 199) return { ok: false, reason: "too long" };
  if (text !== text.trim()) return { ok: false, reason: "trailing or leading whitespace" };
  return { ok: true };
}

async function main(): Promise<void> {
  const verdict = validateEntry(SENTENCE);
  if (!verdict.ok) throw new Error(`invalid entry: ${verdict.reason}`);

  const target = process.env.MAKEFUN_OUTPUT ?? "/output/entry.txt";
  await mkdir(dirname(target), { recursive: true });
  await writeFile(target, SENTENCE, "utf8");

  console.log(`length: ${SENTENCE.length}`);
}

await main();
