/**
 * Site-wide structured data: one @graph that says how Point 7, Ryoka Group
 * and Pieter Borremans connect. The root layout renders it on every page;
 * pages add only their own page node (ProfilePage, CollectionPage, WebPage)
 * and point at these entities by @id, so each one exists once.
 *
 * Neither organization is a registered company: no legalName, vatID, taxID
 * or address on purpose.
 */

export const SITE = "https://point7.be";

export const ids = {
  website: `${SITE}/#website`,
  point7: `${SITE}/#org`,
  ryoka: "https://ryokagroup.com/#org",
  pieter: "https://pieterborremans.com/#person",
} as const;

const point7 = {
  "@type": "Organization",
  "@id": ids.point7,
  name: "Point 7",
  alternateName: "OnPoint VC",
  url: SITE,
  logo: `${SITE}/apple-icon.png`,
  email: "p@point7.be",
  founder: { "@id": ids.pieter },
  parentOrganization: { "@id": ids.ryoka },
  sameAs: ["https://www.onpointvc.com"],
};

const ryoka = {
  "@type": "Organization",
  "@id": ids.ryoka,
  name: "Ryoka Group",
  url: "https://ryokagroup.com",
  founder: { "@id": ids.pieter },
  subOrganization: { "@id": ids.point7 },
};

// Founding is stated on each Organization (founder → Pieter): schema.org has
// no "founder of" property on Person.
const pieter = {
  "@type": "Person",
  "@id": ids.pieter,
  name: "Pieter Borremans",
  alternateName: "江銘特",
  url: "https://pieterborremans.com",
  jobTitle: "Founder",
  image: `${SITE}/pieter-borremans.jpeg`,
  description:
    "Writer and software founder, born in Jakarta, raised in Brussels, lived in San Francisco, Shenzhen and London, now based in Taichung, Taiwan.",
  worksFor: [{ "@id": ids.point7 }, { "@id": ids.ryoka }],
  nationality: { "@type": "Country", name: "Belgium" },
  birthPlace: {
    "@type": "City",
    name: "Jakarta",
    containedInPlace: { "@type": "Country", name: "Indonesia" },
  },
  homeLocation: {
    "@type": "City",
    name: "Taichung",
    containedInPlace: { "@type": "Country", name: "Taiwan" },
  },
  knowsAbout: [
    "Software development",
    "Entrepreneurship",
    "Bootstrapping",
    "Podcasting",
    "English language learning",
    "Writing",
  ],
  email: "mailto:p@ryoka.xyz",
  sameAs: [
    "https://pieterborremans.com",
    "https://www.ryokagroup.com/founder",
    "https://pieter.tw",
    "https://www.indiehacker.blog",
    "https://www.echoroom.xyz",
    "https://www.linkedin.com/in/pieter-borremans/",
    "https://www.youtube.com/@PieterBorremans",
    "https://medium.com/@borremanspieter",
    "https://www.f6s.com/member/pieterborremans",
    "https://www.pinterest.com/borremanspieter/",
    "https://open.spotify.com/show/765k4LuyZrS2sYEkXHOZ47",
  ],
};

const website = {
  "@type": "WebSite",
  "@id": ids.website,
  name: "point7.be",
  alternateName: "Point 7",
  url: SITE,
  publisher: { "@id": ids.point7 },
};

export const siteGraph = {
  "@context": "https://schema.org",
  "@graph": [point7, ryoka, pieter, website],
};

/** A JSON-LD script tag. `<` is escaped so the JSON can't close the tag. */
export function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}
