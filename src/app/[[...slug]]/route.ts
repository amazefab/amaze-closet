import { readPage } from "@/lib/pages";

export async function GET(_req: Request, ctx: { params: Promise<{ slug?: string[] }> }) {
  const { slug } = await ctx.params;
  const html = (await readPage(slug)) ?? (await readPage(undefined));
  return new Response(html, { headers: { "content-type": "text/html; charset=utf-8" } });
}
