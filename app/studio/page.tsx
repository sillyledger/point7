import type { Metadata } from "next";
import { glyphs } from "@/lib/glyphs/studio";
import { Footer } from "@/components/Footer";
import { Nav } from "@/components/Nav";
import { PageHero } from "@/components/PageHero";
import { Rule } from "@/components/Rule";

export const metadata: Metadata = {
  title: "Studio · Point 7",
  alternates: { canonical: "https://point7.be/studio" },
};

/** Hero only for now; the page content comes later. */
export default function StudioPage() {
  return (
    <div className="page-shell">
      <Rule />
      <Nav active="studio" />

      <main className="page-main">
        <PageHero path="point7.be/studio" word="studio" glyphs={glyphs} />
      </main>

      <Footer />
    </div>
  );
}
