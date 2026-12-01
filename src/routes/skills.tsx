import { createFileRoute } from "@tanstack/react-router";
import SkillsSection from "@/components/SkillsSection";
import { ProductLeadership, ResearchInnovation } from "@/components/PortfolioSections";
import PageShell from "@/components/PageShell";
import { pageHead } from "@/lib/pages";

export const Route = createFileRoute("/skills")({
  head: () => pageHead("Skills", "Product leadership, responsible AI, co-design, stakeholder facilitation and regulated delivery for digital health."),
  component: SkillsSectionPage,
});

function SkillsSectionPage() {
  return (
    <PageShell current="/skills">
      <SkillsSection />
      <ProductLeadership />
      <ResearchInnovation />
    </PageShell>
  );
}
