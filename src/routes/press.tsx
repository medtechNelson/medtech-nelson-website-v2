import { createFileRoute } from "@tanstack/react-router";
import PressList from "@/components/PressList";
import PageShell from "@/components/PageShell";
import { pageHead } from "@/lib/pages";

export const Route = createFileRoute("/press")({
  head: () =>
    pageHead(
      "In the news",
      "Press coverage and interviews with Nelson Igbiriki: UNDP, THISDAY, TVC News, Devex, Intelligent Health and the University of Basel.",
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
