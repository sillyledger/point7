import { glyphs } from "@/lib/glyphs/legal";
import { ogContentType, ogSize, renderOg } from "@/lib/og";

export const alt = "Legal · Point 7";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return renderOg("legal", glyphs.width);
}
