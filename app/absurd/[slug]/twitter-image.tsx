import { absurd, getAbsurd } from "@/lib/absurd";
import { projectGlyphs } from "@/lib/glyphs/absurd-projects";
import { ogContentType, ogSize, renderOg } from "@/lib/og";

export const size = ogSize;
export const contentType = ogContentType;

export function generateStaticParams() {
  return absurd.map((project) => ({ slug: project.slug }));
}

/** One image per project, so each gets its own alt text. */
export async function generateImageMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getAbsurd(slug);
  return [
    {
      id: "card",
      alt: `${project?.name ?? "Absurd"} · Point 7`,
      size: ogSize,
      contentType: ogContentType,
    },
  ];
}

export default async function Image({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getAbsurd(slug);
  const glyphs = projectGlyphs[slug];
  return renderOg((project?.name ?? slug).toLowerCase(), glyphs?.width);
}
