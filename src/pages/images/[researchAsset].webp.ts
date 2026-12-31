import type { APIRoute } from "astro";
import { readFile } from "node:fs/promises";
import { researchPublished } from "@/data/research/publication";

// Keep artwork out of the public build while the issue is a draft.
export const prerender = true;
const names = ["o-que-vendas-ja-sabia", "pesquisa-compras-hospitalares", "vendas-capa", "vendas-celular"];
export function getStaticPaths() {
  return researchPublished ? names.map(researchAsset => ({ params: { researchAsset } })) : [];
}

export const GET: APIRoute = async ({ params }) => {
  if (!researchPublished || !names.includes(params.researchAsset ?? "")) return new Response(null, { status: 404 });
  const data = await readFile(`src/data/research/01/images/${params.researchAsset}.webp`);
  return new Response(new Uint8Array(data), { headers: { "Content-Type": "image/webp" } });
};
