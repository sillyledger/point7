import { ogContentType, ogSize, renderOg } from "@/lib/og";

export const alt = "Media · Point 7";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return renderOg("media");
}
