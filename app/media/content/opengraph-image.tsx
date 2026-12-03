import { glyphs } from "@/lib/glyphs/content";
import { ogContentType, ogSize, renderOg } from "@/lib/og";

export const alt = "Content · Point 7";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return renderOg("content", glyphs.width);
}
