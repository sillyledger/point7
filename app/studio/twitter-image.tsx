import { glyphs } from "@/lib/glyphs/studio";
import { ogContentType, ogSize, renderOg } from "@/lib/og";

export const alt = "Studio · Point 7";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return renderOg("studio", glyphs.width);
}
