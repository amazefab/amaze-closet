import { promises as fs } from "node:fs";
import path from "node:path";

/**
 * Tiny JSON-file store for local development (bookings, contact messages, enquiries).
 * Files live in ./data and are git-ignored.
 */
const DIR = path.join(process.cwd(), "data");

export async function readAll<T>(name: string): Promise<T[]> {
  try {
    return JSON.parse(await fs.readFile(path.join(DIR, `${name}.json`), "utf8")) as T[];
  } catch {
    return [];
  }
}

export async function writeAll<T>(name: string, rows: T[]) {
  await fs.mkdir(DIR, { recursive: true });
  await fs.writeFile(path.join(DIR, `${name}.json`), JSON.stringify(rows, null, 2));
}

export const makeRef = (prefix: string) =>
  `${prefix}-${new Date().getUTCFullYear().toString().slice(2)}${Math.random().toString(36).slice(2, 7).toUpperCase()}`;
