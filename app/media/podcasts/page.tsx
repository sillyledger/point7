import type { Metadata } from "next";
import { glyphs } from "@/lib/glyphs/podcasts";
import { Footer } from "@/components/Footer";
import { Nav } from "@/components/Nav";
import { PageHero } from "@/components/PageHero";
import { Rule } from "@/components/Rule";

export const metadata: Metadata = {
  title: "Podcasts · Point 7",
  alternates: { canonical: "https://point7.be/media/podcasts" },
};

/** Hero only for now; the page content comes later. */
export default function PodcastsPage() {
  return (
    <div className="page-shell">
      <Rule />
      <Nav active="media" />

      <main className="page-main">
        <PageHero path="point7.be/media/podcasts" word="podcasts" glyphs={glyphs} />
      </main>

      <Footer />
    </div>
  );
}
