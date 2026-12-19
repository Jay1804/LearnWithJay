import "server-only";
import { promises as fs } from "fs";
import path from "path";
import { DATA_DIR, withLock } from "./store";

export interface Inquiry { id: string; name: string; email: string; type: string; course?: string; preferred?: string; message: string; receivedAt: string; status: "new" | "handled" }
const FILE = path.join(DATA_DIR, "inquiries.jsonl");

export async function readInquiries(): Promise<Inquiry[]> {
  try {
    const raw = await fs.readFile(FILE, "utf8");
    return raw.split("\n").filter(Boolean).map((l, i) => { const o = JSON.parse(l); return { status: "new", id: `legacy-${i}`, ...o } as Inquiry; }).reverse();
  } catch (e) { if ((e as NodeJS.ErrnoException).code === "ENOENT") return []; throw e; }
}
export async function appendInquiry(i: Inquiry) { await withLock(async () => { await fs.mkdir(DATA_DIR, { recursive: true }); await fs.appendFile(FILE, JSON.stringify(i) + "\n"); }); }
export async function mutateInquiries(fn: (all: Inquiry[]) => Inquiry[]) {
  await withLock(async () => { const all = (await readInquiries()).reverse(); await fs.writeFile(FILE, fn(all).map((x) => JSON.stringify(x)).join("\n") + "\n"); });
}
