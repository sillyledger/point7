import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { JsonLd, siteGraph } from "@/lib/schema";

const geist = Geist({
  variable: "--font-geist",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  // Makes file-based metadata (opengraph-image, twitter-image) absolute.
  metadataBase: new URL("https://point7.be"),
  title: "Point7",
  description: "Experimental, founder led. p@point7.be",
};

export const viewport: Viewport = {
  themeColor: "#FAFAFA",
  viewportFit: "cover",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geist.variable} ${geistMono.variable}`}
    >
      <body>
        {/* Point 7, Ryoka Group, Pieter and the site, on every page. */}
        <JsonLd data={siteGraph} />
        {children}
      </body>
    </html>
  );
}
