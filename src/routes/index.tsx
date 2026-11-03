import { createFileRoute } from "@tanstack/react-router";
import EditorialHero from "@/components/EditorialHero";
import ImpactFigures from "@/components/ImpactFigures";
import ExploreGrid from "@/components/ExploreGrid";
import PressLogos from "@/components/PressLogos";
import ContactSection from "@/components/ContactSection";

const TITLE = "Nelson Igbiriki | Digital Health Lead & Innovator";
const DESCRIPTION =
  "Digital Health Lead and innovator at MedTech Africa. Product strategy, AI risk tools and regulated delivery behind Scrinar, Forcardio and Play4Health: 500,000+ screenings, 513 sites, 65 hospitals.";
const OG_IMAGE =
  "https://storage.googleapis.com/gpt-engineer-file-uploads/tWII5KHKaRSw9HxNNorA5Eb29su2/social-images/social-1771972037479-20211224_092146.webp";

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Nelson Igbiriki",
  jobTitle: "Digital Health Lead",
  worksFor: { "@type": "Organization", name: "MedTech Africa" },
  award: ["UK Global Talent Visa, endorsed by Tech Nation"],
  email: "mailto:nelsonigbiriki@gmail.com",
  url: "https://nelsonigbiriki.lovable.app",
  address: { "@type": "PostalAddress", addressLocality: "London", addressCountry: "GB" },
  knowsAbout: [
    "Digital health products",
    "Non-communicable disease screening",
    "Cardiovascular monitoring",
    "AI risk assessment",
    "Biomedical engineering",
    "CT and MRI field service",
  ],
  sameAs: ["https://www.linkedin.com/in/medtechnelson"],
};

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:image", content: OG_IMAGE },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: TITLE },
      { name: "twitter:description", content: DESCRIPTION },
      { name: "twitter:image", content: OG_IMAGE },
    ],
    scripts: [{ type: "application/ld+json", children: JSON.stringify(personJsonLd) }],
  }),
  component: Index,
});

function Index() {
  return (
    <>
      <EditorialHero />
      <ImpactFigures />
      <PressLogos />
      <ExploreGrid />
      <ContactSection />
    </>
  );
}
