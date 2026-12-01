import { createFileRoute } from "@tanstack/react-router";
import StoryTimeline from "@/components/StoryTimeline";
import { Education } from "@/components/PortfolioSections";
import PageShell from "@/components/PageShell";
import { pageHead } from "@/lib/pages";

export const Route = createFileRoute("/story")({
  head: () => pageHead("Story", "From CT and MRI field engineering to leading digital health products, with recognition along the way."),
  component: StoryTimelinePage,
});

function StoryTimelinePage() {
  return (
    <PageShell current="/story">
      <StoryTimeline />
      <Education />
    </PageShell>
  );
}
