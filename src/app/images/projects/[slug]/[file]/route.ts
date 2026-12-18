import { readFile } from "node:fs/promises";
import path from "node:path";
import { featuredProjects } from "@/data/projects";

export const dynamicParams = false;
export const dynamic = "force-static";
const files = ["desktop.webp", "mobile.webp", "desktop-scroll.webp"];
export function generateStaticParams() {
  return featuredProjects.flatMap(({ slug }) =>
    files.map((file) => ({ slug, file })),
  );
}
export async function GET(
  _request: Request,
  { params }: { params: Promise<{ slug: string; file: string }> },
) {
  const { slug, file } = await params;
  if (!files.includes(file) || !featuredProjects.some((p) => p.slug === slug))
    return new Response(null, { status: 404 });
  const bytes = await readFile(
    path.join(process.cwd(), "project-previews", slug, file),
  );
  return new Response(new Uint8Array(bytes), {
    headers: { "Content-Type": "image/webp" },
  });
}
