import { createFileRoute } from "@tanstack/react-router";
import BlogList from "@/components/BlogList";
import PageShell from "@/components/PageShell";
import { pageHead } from "@/lib/pages";

export const Route = createFileRoute("/blog/")({
  head: () =>
    pageHead("Blog", "Articles by Nelson Igbiriki on digital health products, NCD screening, AI and regulated delivery."),
  component: BlogPage,
});

function BlogPage() {
  return (
    <PageShell current="/blog">
      <BlogList />
    </PageShell>
  );
}
