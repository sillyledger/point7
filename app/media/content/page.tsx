import type { Metadata } from "next";
import { glyphs } from "@/lib/glyphs/content";
import { Footer } from "@/components/Footer";
import { Nav } from "@/components/Nav";
import { PageHero } from "@/components/PageHero";
import { Rule } from "@/components/Rule";

export const metadata: Metadata = {
  title: "Content · Point 7",
  alternates: { canonical: "https://point7.be/media/content" },
};

/** Hero only for now; the page content comes later. */
export default function ContentPage() {
  return (
    <div className="page-shell">
      <Rule />
      <Nav active="media" />

      <main className="page-main">
        <PageHero path="point7.be/media/content" word="content" glyphs={glyphs} />
      </main>

      <Footer />
    </div>
  );
}
