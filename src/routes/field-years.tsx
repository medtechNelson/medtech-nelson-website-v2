import { createFileRoute } from "@tanstack/react-router";
import FieldYears from "@/components/FieldYears";
import { BiomedicalEngineering } from "@/components/PortfolioSections";
import PageShell from "@/components/PageShell";
import { pageHead } from "@/lib/pages";

export const Route = createFileRoute("/field-years")({
  head: () => pageHead("Field years", "Five years installing and repairing Siemens, GE and Anke CT, MRI and X-ray systems, with photos and repair videos."),
  component: FieldYearsPage,
});

function FieldYearsPage() {
  return (
    <PageShell current="/field-years">
      <FieldYears />
      <BiomedicalEngineering />
    </PageShell>
  );
}
