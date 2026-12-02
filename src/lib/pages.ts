/** Site pages in navigation order. Paths must match files in src/routes. */
export const pages = [
  { to: "/skills", label: "Skills", blurb: "What I bring to a digital health team" },
  { to: "/work", label: "Work", blurb: "Scrinar, Forcardio, Play4Health and DCE Onboard" },
  { to: "/story", label: "Story", blurb: "From the hospital floor to product leadership" },
  { to: "/gallery", label: "In the room", blurb: "On stage, on panels and with partners" },
  { to: "/field-years", label: "Field years", blurb: "CT, MRI and X-ray installs and repairs" },
  { to: "/blog", label: "Blog", blurb: "Articles in my own words" },
  { to: "/press", label: "News", blurb: "Coverage, interviews and press" },
  { to: "/contact", label: "Contact", blurb: "Let's talk" },
] as const;

export type PagePath = (typeof pages)[number]["to"];

/** Homepage destinations used by the section jump menu in the main navigation. */
export const homeSections = [
  { id: "top", label: "Introduction" },
  { id: "impact", label: "Impact at a glance" },
  { id: "case-studies", label: "Selected products" },
  { id: "product-leadership", label: "Product leadership" },
  { id: "biomedical-engineering", label: "Biomedical engineering" },
  { id: "research", label: "Research and innovation" },
  { id: "experience", label: "Professional experience" },
  { id: "education", label: "Education and credentials" },
  { id: "press", label: "Press and partners" },
  { id: "explore", label: "Explore the portfolio" },
  { id: "contact", label: "Contact" },
] as const;

const SITE = "Nelson Igbiriki";

export function pageHead(title: string, description: string) {
  const full = `${title} | ${SITE}`;
  return {
    meta: [
      { title: full },
      { name: "description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:title", content: full },
      { property: "og:description", content: description },
      { name: "twitter:card", content: "summary" },
      { name: "twitter:title", content: full },
      { name: "twitter:description", content: description },
    ],
  };
}
