import { createFileRoute } from "@tanstack/react-router";
import PressList from "@/components/PressList";
import PageShell from "@/components/PageShell";
import { pageHead } from "@/lib/pages";

export const Route = createFileRoute("/press")({
  head: () =>
    pageHead(
      "In the news",
      "Press coverage and interviews with Nelson Igbiriki: TechCabal, UNDP, THISDAY, Devex, HealthTech Hub Africa, University of Basel and more.",
    ),
  component: PressPage,
});

function PressPage() {
  return (
    <PageShell current="/press">
      <PressList />
    </PageShell>
  );
}
