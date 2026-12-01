import { createFileRoute } from "@tanstack/react-router";
import EditorialHero from "@/components/EditorialHero";
import ImpactFigures from "@/components/ImpactFigures";
import FlagshipProducts from "@/components/FlagshipProducts";
import ExploreGrid from "@/components/ExploreGrid";
import PressLogos from "@/components/PressLogos";
import ContactSection from "@/components/ContactSection";
import {
  ProductLeadership,
  BiomedicalEngineering,
  ResearchInnovation,
  Experience,
  Education,
} from "@/components/PortfolioSections";

const TITLE = "Nelson Igbiriki | Healthcare Technology & AI Product Leadership";
const DESCRIPTION =
  "Biomedical engineer and healthcare AI product leader behind Scrinar, Forcardio and Play4Health: 513 screening sites, 65 hospitals and 52,581 children screened.";
const OG_IMAGE =
  "https://storage.googleapis.com/gpt-engineer-file-uploads/tWII5KHKaRSw9HxNNorA5Eb29su2/social-images/social-1771972037479-20211224_092146.webp";

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Nelson Igbiriki",
  jobTitle: "Healthcare Technology and AI Product Leader",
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
      <FlagshipProducts />
      <ProductLeadership />
      <BiomedicalEngineering />
      <ResearchInnovation />
      <Experience />
      <Education />
      <PressLogos />
      <ExploreGrid />
      <ContactSection />
    </>
  );
}
