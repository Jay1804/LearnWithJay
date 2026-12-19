import "server-only";
import { promises as fs } from "fs";
import path from "path";

/**
 * Tiny JSON file store. Content lives in .data/content/<name>.json (created on first admin save);
 * until then the typed seed data in src/data is used. Swap this module for PostgreSQL in Phase 2
 * (see docs/ARCHITECTURE.md): the rest of the app only talks to readCollection/writeCollection.
 */
export const DATA_DIR = path.join(process.cwd(), ".data");
const CONTENT_DIR = path.join(DATA_DIR, "content");

let chain: Promise<unknown> = Promise.resolve();
/** Serialise writes so concurrent admin saves can't clobber each other. */
export function withLock<T>(fn: () => Promise<T>): Promise<T> {
  const run = chain.then(fn, fn);
  chain = run.catch(() => undefined);
  return run;
}

export async function readCollection<T>(name: string, seed: T[]): Promise<T[]> {
  try {
    return JSON.parse(await fs.readFile(path.join(CONTENT_DIR, `${name}.json`), "utf8")) as T[];
  } catch (e) {
    if ((e as NodeJS.ErrnoException).code === "ENOENT") return seed;
    throw e;
  }
}

export async function writeCollection<T>(name: string, items: T[]): Promise<void> {
  await fs.mkdir(CONTENT_DIR, { recursive: true });
  const file = path.join(CONTENT_DIR, `${name}.json`);
  const tmp = `${file}.${process.pid}.tmp`;
  await fs.writeFile(tmp, JSON.stringify(items, null, 2), "utf8");
  await fs.rename(tmp, file); // atomic replace
}
