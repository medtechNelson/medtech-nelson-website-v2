import { Reveal } from "./Reveal";

type Item = { title: string; body: string };

function Section({
  id,
  kicker,
  heading,
  accent,
  items,
  muted,
}: {
  id: string;
  kicker: string;
  heading: string;
  accent: string;
  items: Item[];
  muted?: boolean;
}) {
  return (
    <section
      id={id}
      className={`border-t border-border py-16 md:py-24 ${muted ? "bg-secondary/45" : ""}`}
    >
      <div className="mx-auto grid max-w-6xl gap-10 px-5 md:px-8 lg:grid-cols-[0.9fr_1.6fr] lg:gap-20">
        <Reveal className="lg:sticky lg:top-28 lg:self-start">
          <p className="kicker mb-3 text-primary">{kicker}</p>
          <h2 className="max-w-md text-[2.25rem] leading-[1.05] tracking-[-0.025em] sm:text-4xl md:text-5xl">
            {heading} <em className="text-primary">{accent}</em>
          </h2>
        </Reveal>
        <div className="grid gap-x-8 gap-y-9 sm:grid-cols-2">
          {items.map((it, i) => (
            <Reveal key={it.title} delay={i * 0.05}>
              <div className="border-t border-primary/45 pt-5">
                <h3 className="mb-2.5 font-sans text-base font-semibold tracking-[-0.01em]">
                  {it.title}
                </h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{it.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ProductLeadership() {
  return (
    <Section
      id="product-leadership"
      kicker="Product leadership"
      heading="From discovery"
      accent="to adoption."
      items={[
        {
          title: "Strategy",
          body: "Portfolio strategy and roadmaps built around measurable outcomes, balancing market need with partner, regulatory and funder priorities.",
        },
        {
          title: "Discovery",
          body: "User research and co-design for low- and middle-income countries: offline mode, translation and low-bandwidth modes.",
        },
        {
          title: "Delivery",
          body: "Backlog, sprints, UAT and releases across live products, with risk registers and release briefings for regulators and engineers.",
        },
        {
          title: "Commercialisation",
          body: "A/B testing, retention and acquisition-cost tracking; adoption workshops with ministries, hospitals and 17 pharmaceutical companies.",
        },
      ]}
    />
  );
}

export function BiomedicalEngineering() {
  return (
    <Section
      id="biomedical-engineering"
      kicker="Biomedical engineering"
      heading="Grounded in"
      accent="the hospital floor."
      muted
      items={[
        {
          title: "Medical devices",
          body: "Five years installing, maintaining and repairing CT, MRI, digital radiography, theatre, ICU and laboratory equipment.",
        },
        {
          title: "Clinical systems",
          body: "Hands-on with PACS, FHIR/HL7 and medical-device APIs; evaluated Omron, Accu-Chek, Apple and Samsung integrations for Forcardio.",
        },
        {
          title: "Regulated quality",
          body: "Trained in EU MDR 2017/745, ISO 13485 and ISO 14971 for medical device regulation, quality and risk.",
        },
        {
          title: "Field reliability",
          body: "Progressed from Biomedical Technologist to Field Service Engineer at StonyMed Technical Services, Abuja.",
        },
      ]}
    />
  );
}

export function ResearchInnovation() {
  return (
    <Section
      id="research"
      kicker="Research and innovation"
      heading="AI that supports"
      accent="clinical judgement."
      items={[
        {
          title: "Clinical decision support",
          body: "NCD risk models at 6-month and 10-year horizons, with a human-in-the-loop step where doctors guide the AI's advice.",
        },
        {
          title: "Algorithm validation",
          body: "Cross-validation with Tohoku University and the University of Ibadan: 2,221 participants in Nigeria and Japan, under ethical approval.",
        },
        {
          title: "Responsible AI",
          body: "Model evaluation, fairness and bias mitigation, data privacy, and gender-based risk assessments including a prostate cancer calculator.",
        },
        {
          title: "Emerging technology",
          body: "NLP and document intelligence for regulatory submissions, and wearable data feeding clinician dashboards.",
        },
      ]}
    />
  );
}

const roles = [
  {
    role: "Digital Health Product Lead",
    org: "MedTech Africa · Remote (London)",
    dates: "Nov 2021 – Present",
    body: "Leads Scrinar, Forcardio and Play4Health across Kenya, Nigeria, Rwanda and Niger. Runs the roadmap, backlog and releases for the product team.",
  },
  {
    role: "Senior Project Manager, DCE Onboard",
    org: "Infinity Health Africa · Lagos",
    dates: "Jun 2025 – Jul 2026",
    body: "World Bank-funded AI/NLP compliance programme for NAFDAC. Aligned 17 pharmaceutical companies; 17 submission workflows adopted in six months.",
  },
  {
    role: "Field Service Engineer",
    org: "StonyMed Technical Services · Abuja",
    dates: "Sep 2016 – Oct 2021",
    body: "Installed, maintained and repaired CT, MRI, radiography, theatre, ICU and lab equipment across client hospitals.",
  },
];

export function Experience() {
  return (
    <section id="experience" className="border-t border-border bg-secondary/40 py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <Reveal className="mb-10 md:mb-14">
          <p className="kicker mb-3 text-primary">Professional experience</p>
          <h2 className="text-[2.1rem] leading-[1.08] sm:text-4xl md:text-5xl">
            A decade in <em className="text-primary">medical technology.</em>
          </h2>
        </Reveal>
        <ol className="divide-y divide-border border-y border-border">
          {roles.map((r, i) => (
            <Reveal key={r.role} delay={i * 0.05}>
              <li className="grid gap-3 py-8 md:grid-cols-[12rem_1fr] md:gap-10">
                <p className="text-sm font-medium text-primary">{r.dates}</p>
                <div>
                  <h3 className="font-sans text-lg font-semibold tracking-[-0.01em]">{r.role}</h3>
                  <p className="mb-2 mt-1 text-sm text-muted-foreground">{r.org}</p>
                  <p className="max-w-3xl text-sm leading-relaxed text-muted-foreground md:text-base">
                    {r.body}
                  </p>
                </div>
              </li>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function Education() {
  return (
    <Section
      id="education"
      kicker="Education and credentials"
      heading="Engineer by"
      accent="training."
      items={[
        { title: "B.Eng, Biomedical Engineering", body: "University of Ilorin, Nigeria." },
        {
          title: "National Diploma (Distinction)",
          body: "Biomedical Engineering Technology, School of Biomedical Engineering, UBTH.",
        },
        {
          title: "Product & project certifications",
          body: "Google Project Management Professional Certificate (2026); Professional Scrum Product Owner (2026).",
        },
        {
          title: "Regulation & recognition",
          body: "EU MDR, ISO 13485, ISO 14971 training (2026). UK Global Talent Visa, endorsed by Tech Nation.",
        },
      ]}
    />
  );
}
