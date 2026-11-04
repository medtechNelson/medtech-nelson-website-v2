// Career facts for the portfolio. Keep wording faithful to what Nelson supplied;
// do not add outcomes or claims that are not in his own brief.

export const profile = {
  name: "Nelson Igbiriki",
  role: "Healthcare Technology · AI Product Leadership · Biomedical Engineering",
  org: "MedTech Africa",
  location: "London",
  email: "nelsonigbiriki@gmail.com",
  linkedin: "https://www.linkedin.com/in/medtechnelson",
  orgUrl: "https://medtechlab.africa/",
};

/** Focus areas shown under the home page headline */
export const focusAreas = [
  "AI Product Strategy",
  "Digital Health",
  "Medical Technology",
  "Product Development",
  "Clinical Innovation",
];

export const impact = [
  { value: "513", label: "Screening sites running Scrinar" },
  { value: "65", label: "Hospitals using Forcardio" },
  { value: "52,581", label: "Children screened through Play4Health" },
  { value: "500,000+", label: "Screenings and assessments on Scrinar, in two years" },
  { value: "98%+", label: "CT uptime across my technical service portfolio" },
  { value: "£350k", label: "Pre-seed funding and grants raised" },
  { value: "16", label: "Person product, engineering and clinical team hired and led" },
  { value: "4", label: "Countries with live products" },
];

/** The three flagship case studies featured on the home page */
export const flagships = [
  {
    name: "Scrinar",
    kind: "AI-enabled clinical decision support",
    summary:
      "Product vision, AI strategy, risk assessment workflows, offline-first clinical decision support and the deployment strategy behind 513 screening sites.",
    focus: "Product vision, architecture, clinical workflows and scale",
    stat: { value: "513", label: "screening sites" },
  },
  {
    name: "Forcardio",
    kind: "Cardiovascular digital health",
    summary:
      "Product development from concept, cardiovascular monitoring workflows, wearable device integration and clinical adoption across 65 hospitals.",
    focus: "Product development, clinical adoption and implementation",
    stat: { value: "65", label: "hospitals" },
  },
  {
    name: "Play4Health",
    kind: "Population health innovation",
    summary:
      "Large-scale school cardiovascular screening with the University of Basel's UNESCO Chair, funded by the Novartis Foundation and adopted by Ministries of Health.",
    focus: "Programme strategy, partnerships and operational scale",
    stat: { value: "52,581", label: "children screened" },
  },
  {
    name: "DCE Onboard",
    kind: "AI regulatory compliance",
    summary:
      "World Bank-funded AI compliance tool for pharmaceutical regulatory submissions to NAFDAC, the Nigerian medicines regulator.",
    focus: "Product leadership, AI compliance and market adoption",
    stat: { value: "17", label: "pharma companies" },
  },
];

export type Product = {
  name: string;
  years: string;
  tagline: string;
  body: string;
  facts: string[];
  /** public website, when one exists */
  url?: string;
  /** button text override */
  linkLabel?: string;
};

export const products: Product[] = [
  {
    name: "Scrinar",
    url: "https://scrinar.com/",
    years: "2024 – present",
    tagline: "AI risk screening for non-communicable disease",
    body: "Risk of cardiovascular disease, diabetes, kidney disease, stroke and cancer, including a prostate cancer risk calculator. A manual risk assessment takes hours; Scrinar does it in under two minutes, offline, with language translation. A clinician reviews any at-risk result before advice reaches the person.",
    facts: [
      "500,000+ screenings and assessments across 513 sites in two years",
      "Algorithm cross-validated with Tohoku University and the University of Ibadan on 2,221 participants, under ethical approval and informed consent",
    ],
  },
  {
    name: "Forcardio",
    url: "https://www.forcardio.app/",
    years: "2021 – present",
    tagline: "Cardiovascular monitoring, mobile and web",
    body: "Apps for monitoring blood pressure, diabetes, sleep and post-surgery recovery.",
    facts: [
      "Concept to deployment. Designed the mobile and web apps from concept for continuous monitoring of blood pressure, diabetes, sleep and post-surgery recovery, and took the platform into 65 hospitals.",
      "Partner and supplier evaluation. Led the technical evaluation of Omron, Accu-Chek, Apple and Samsung device integrations. Wearable data feeds clinical dashboards that clinicians can act on.",
    ],
  },
  {
    name: "Play4Health",
    url: "https://unesco-chair.dsbg.unibas.ch/en/news/details/rollout-of-the-play4health-programme-in-nigeria-in-collaboration-with-the-unesco-chair-basel-gqeberha/",
    linkLabel: "Read the UNESCO Chair story",
    years: "2024",
    tagline: "School cardiovascular screening",
    body: "Won the Play4Health Challenge, funded by the Novartis Foundation, and built a school screening programme with the University of Basel's UNESCO Chair.",
    facts: [
      "323 schools reached, 52,581 students screened",
      "Learning app adopted by the Oyo State Ministry of Health and the FCT Health Secretariat",
    ],
  },
  {
    name: "DCE Onboard",
    url: "https://www.getonboard.africa/dce",
    years: "Jun 2025 – Jul 2026",
    tagline: "AI compliance for regulatory submissions · Infinity Health Africa",
    body: "Led a World Bank-funded AI compliance tool for pharmaceutical regulatory submissions to NAFDAC, the Nigerian medicines regulator.",
    facts: ["Reached 17 pharmaceutical companies in six months"],
  },
];

export type TimelineEntry = { when: string; title: string; body: string };

export const timeline: TimelineEntry[] = [
  {
    when: "2016 – 2021",
    title: "Field Service Engineer, StonyMed, Abuja",
    body: "Installed and repaired CT, MRI and digital radiography systems in client hospitals, and configured PACS and DICOM connections.",
  },
  {
    when: "2019",
    title: "HealthBox",
    body: "A satellite-linked telemedicine system for primary health clinics. The pilot failed, and I carried what I learned into the products that followed.",
  },
  {
    when: "Nov 2021",
    title: "Digital Health Lead, MedTech Africa",
    body: "Took on product leadership and hired the 16-person team across product, engineering and clinical science, within a budget of $200K+. Forcardio started the same year.",
  },
  {
    when: "2022",
    title: "HealthTech Hub Africa and Novartis Foundation Accelerator",
    body: "Placed second, pitching the company myself.",
  },
  {
    when: "2024",
    title: "Play4Health",
    body: "Won the Play4Health Challenge and built a school cardiovascular screening programme with the University of Basel's UNESCO Chair.",
  },
  {
    when: "2024 – present",
    title: "Scrinar",
    body: "An AI platform for non-communicable disease risk. More than 500,000 screenings and assessments across 513 sites in two years.",
  },
  {
    when: "2025",
    title: "Recognition",
    body: "UNDP Timbuktoo HealthTech Accelerator, Top 15 of 40. JICA Social Innovation Hub in Japan, Top 5.",
  },
  {
    when: "Jun 2025 – Jul 2026",
    title: "DCE Onboard, Infinity Health Africa",
    body: "Led a World Bank-funded AI compliance tool for regulatory submissions to NAFDAC. It reached 17 pharmaceutical companies in six months.",
  },
];

export const recognition: { year?: string; title: string; note: string; featured?: boolean }[] = [
  { title: "UK Global Talent Visa", note: "Endorsed by Tech Nation", featured: true },
  { year: "2025", title: "JICA Social Innovation Hub, Japan", note: "Top 5" },
  { year: "2025", title: "UNDP Timbuktoo HealthTech Accelerator", note: "Top 15 of 40" },
  { year: "2024", title: "Play4Health Challenge", note: "Winner · Novartis Foundation" },
  { title: "TechPoint Pitchstorm", note: "Finalist" },
  { title: "Pandemic Hackathon", note: "Winner" },
  { year: "2022", title: "HealthTech Hub Africa and Novartis Foundation Accelerator", note: "Second place" },
];

export const speaking = [
  { years: "2024 – 25", title: "Africa CDC HealthTech Summit" },
  { years: "2023 – 24", title: "Intelligent Health Summit, Basel, Switzerland" },
  { years: "2024", title: "Nigeria Cardiac Society" },
];

export const appointments = [
  "Member, Technical Advisory Group on NCDs, Oyo State Ministry of Health (appointed by the Commissioner of Health)",
  "Co-creator and member, UNESCO Chair KaziKidz translation team",
];

/** Skills come first on the site. Wording is taken from Nelson's CV. */
export type Competency = {
  icon: "compass" | "users" | "brain" | "handshake" | "shield";
  title: string;
  body: string;
};

export const competencies: Competency[] = [
  {
    icon: "compass",
    title: "Product leadership and strategy",
    body: "Vision, roadmap, backlog and outcomes for customer-facing digital health products, from discovery and design through launch, evaluation and continuous improvement.",
  },
  {
    icon: "brain",
    title: "Data, evaluation and responsible AI",
    body: "A/B testing, retention analysis and acquisition-cost tracking on all three products, and clinical cross-validation of Scrinar's NCD risk algorithm. AI that supports clinical judgement and does not replace it.",
  },
  {
    icon: "users",
    title: "Co-design, inclusion and accessibility",
    body: "User research and user-centred design for low- and middle-income countries: offline mode, language translation, low and zero bandwidth modes, and gender-based NCD risk assessments.",
  },
  {
    icon: "handshake",
    title: "Facilitation and stakeholders",
    body: "Runs adoption workshops and trained 319 healthcare workers in AI literacy. Aligns a national medicines regulator, Ministries of Health, universities, funders and device partners.",
  },
  {
    icon: "shield",
    title: "Risk and regulated delivery",
    body: "Risk registers, cross-team dependencies and release briefings for regulators and engineers. Training in EU MDR 2017/745, ISO 13485 and ISO 14971.",
  },
];

export const toolkit = [
  {
    group: "Strategy & discovery",
    items: ["Product strategy", "Product-market fit", "Commercials", "Business analytics", "Discovery", "User research", "Product analytics", "A/B testing", "Retention", "CAC", "Roadmaps"],
  },
  {
    group: "Product delivery",
    items: ["Project management", "PRDs", "Backlog prioritisation", "Agile delivery", "UAT", "Release coordination", "Verification & validation"],
  },
  {
    group: "AI & data governance",
    items: ["AI/ML product management", "Clinical risk models", "Model evaluation", "NLP", "Data privacy", "Bias mitigation"],
  },
  {
    group: "Tools & technology",
    items: ["Jira", "Productboard", "Figma", "Miro", "Mixpanel", "MongoDB", "SQL", "GitHub", "FastAPI", "PACS", "FHIR/HL7"],
  },
];

export const heroSkills = [
  "Product strategy",
  "Product-market fit",
  "Project management",
  "Commercials",
  "Business analytics",
  "AI/ML product management",
  "Clinical risk models",
  "User research",
  "Regulated delivery",
];

/** Press and media coverage, newest first. Titles follow each outlet's own headline. */
export type PressItem = {
  outlet: string;
  /** key into the logo map in PressLogos; omitted outlets show their name as text */
  logo?: "techcabal" | "hth" | "unibas" | "tvc" | "undp" | "thisday" | "devex" | "ih";
  date: string;
  kind: "Article" | "Interview" | "Video" | "Press release" | "Event" | "Speaker";
  title: string;
  url: string;
};

export const press: PressItem[] = [
  {
    outlet: "THISDAY",
    logo: "thisday",
    date: "13 Jan 2025",
    kind: "Article",
    title: "Nigerian firms shortlisted in UNDP's Africa's 15 startups for next HealthTech programme",
    url: "https://www.thisdaylive.com/2025/01/13/nigerian-firms-shortlisted-in-undps-africas-15-startups-for-next-healthtech-programme/",
  },
  {
    outlet: "UNDP",
    logo: "undp",
    date: "8 Jan 2025",
    kind: "Press release",
    title: "Africa's next HealthTech solutions: 15 startups chosen from 40 for the timbuktoo HealthTech programme",
    url: "https://www.undp.org/africa/press-releases/africas-next-healthtech-solutions-0",
  },
  {
    outlet: "TVC News",
    logo: "tvc",
    date: "17 May 2024",
    kind: "Video",
    title: "Oyo State Government trains 600 teachers on cardiovascular management",
    url: "https://www.youtube.com/watch?v=RbjTUF9tlMI",
  },
  {
    outlet: "The Guardian Nigeria",
    date: "21 Mar 2024",
    kind: "Article",
    title: "Firm to tackle cardiovascular diseases in states, FCT",
    url: "https://guardian.ng/features/health/firm-to-tackle-cardiovascular-diseases-in-states-fct/",
  },
  {
    outlet: "Vanguard",
    date: "14 Mar 2024",
    kind: "Article",
    title: "FCT, firm partner to start wellness curriculum programme in primary and secondary schools",
    url: "https://www.vanguardngr.com/2024/03/fct-firm-partner-to-start-wellness-curriculum-devt-programme-in-primary-secondary-schools/",
  },
  {
    outlet: "The Sun",
    date: "12 Mar 2024",
    kind: "Article",
    title: "Healthtech company takes cardiovascular wellness campaign to schools",
    url: "https://thesun.ng/healthtech-company-takes-cardiovascular-wellness-campaign-to-schools/",
  },
  {
    outlet: "University of Basel, UNESCO Chair",
    logo: "unibas",
    date: "2023",
    kind: "Article",
    title: "Rollout of the Play4Health programme in Nigeria in collaboration with the UNESCO Chair",
    url: "https://unesco-chair.dsbg.unibas.ch/en/news/details/rollout-of-the-play4health-programme-in-nigeria-in-collaboration-with-the-unesco-chair-basel-gqeberha/",
  },
  {
    outlet: "Intelligent Health",
    logo: "ih",
    date: "2023 – 24",
    kind: "Speaker",
    title: "Intelligent Health Summit, Basel, Switzerland",
    url: "https://intelligenthealth.ai/",
  },
  {
    outlet: "HealthTech Hub Africa",
    logo: "hth",
    date: "16 Apr 2023",
    kind: "Interview",
    title: "MedTech Africa: interview with Nelson Igbiriki",
    url: "https://thehealthtech.org/interview-with-nelson-igbiriki-founder-and-ceo-medtech-africa/",
  },
  {
    outlet: "TechCabal",
    logo: "techcabal",
    date: "9 Dec 2022",
    kind: "Interview",
    title: "Quick Fire with Nelson Igbiriki",
    url: "https://techcabal.com/2022/12/09/quick-fire-%F0%9F%94%A5-with-nelson-igbiriki/",
  },
  {
    outlet: "Devex",
    logo: "devex",
    date: "22 Nov 2021",
    kind: "Event",
    title: "Accelerating Africa's HealthTech startups: virtual pitch session with the Novartis Foundation",
    url: "https://pages.devex.com/accelerating-africas-healthtech-startups.html",
  },
];
