import { createFileRoute } from "@tanstack/react-router";
import ProductWork from "@/components/ProductWork";
import ImpactFigures from "@/components/ImpactFigures";
import PageShell from "@/components/PageShell";
import { pageHead } from "@/lib/pages";

export const Route = createFileRoute("/work")({
  head: () => pageHead("Work", "Digital health products Nelson has led: Scrinar, Forcardio, Play4Health and DCE Onboard."),
  component: ProductWorkPage,
});

function ProductWorkPage() {
  return (
    <PageShell current="/work">
      <ProductWork />
      <ImpactFigures />
    </PageShell>
  );
}
