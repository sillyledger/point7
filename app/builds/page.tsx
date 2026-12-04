import type { Metadata } from "next";
import { glyphs } from "@/lib/glyphs/builds";
import { Footer } from "@/components/Footer";
import { Nav } from "@/components/Nav";
import { PageHero } from "@/components/PageHero";
import { Rule } from "@/components/Rule";

export const metadata: Metadata = {
  title: "Builds · Point 7",
  alternates: { canonical: "https://point7.be/builds" },
};

/** Hero only for now; the page content comes later. */
export default function BuildsPage() {
  return (
    <div className="page-shell">
      <Rule />
      <Nav active="builds" />

      <main className="page-main">
        <PageHero path="point7.be/builds" word="builds" glyphs={glyphs} />
      </main>

      <Footer />
    </div>
  );
}
