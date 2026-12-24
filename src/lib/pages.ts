import { readFile } from "node:fs/promises";
import path from "node:path";

const DIR = path.join(process.cwd(), "src", "content", "pages");

export async function readPage(slug: string[] | undefined) {
  const name = slug?.length ? slug.join("__") : "home";
  if (!/^[\w\-.]+$/.test(name)) return null;
  try {
    return await readFile(path.join(DIR, `${name}.html`), "utf8");
  } catch {
    return null;
  }
}
