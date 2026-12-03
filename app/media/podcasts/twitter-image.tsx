import { glyphs } from "@/lib/glyphs/podcasts";
import { ogContentType, ogSize, renderOg } from "@/lib/og";

export const alt = "Podcasts · Point 7";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return renderOg("podcasts", glyphs.width);
}
