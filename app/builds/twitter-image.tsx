import { glyphs } from "@/lib/glyphs/builds";
import { ogContentType, ogSize, renderOg } from "@/lib/og";

export const alt = "Builds · Point 7";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return renderOg("builds", glyphs.width);
}
