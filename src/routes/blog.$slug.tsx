import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { getPost } from "@/content/posts";
import { profile } from "@/content/profile";

export const Route = createFileRoute("/blog/$slug")({
  loader: ({ params }) => {
    const post = getPost(params.slug);
    if (!post) throw notFound();
    return post;
  },
  head: ({ loaderData }) => {
    if (!loaderData) return { meta: [{ title: "Post not found | Nelson Igbiriki" }, { name: "robots", content: "noindex" }] };
    const title = `${loaderData.title} | Nelson Igbiriki`;
    return {
      meta: [
        { title },
        { name: "description", content: loaderData.summary },
        { property: "og:type", content: "article" },
        { property: "og:title", content: title },
        { property: "og:description", content: loaderData.summary },
        { name: "twitter:card", content: "summary" },
        { name: "twitter:title", content: title },
        { name: "twitter:description", content: loaderData.summary },
      ],
    };
  },
  notFoundComponent: PostNotFound,
  component: PostPage,
});

function PostPage() {
  const post = Route.useLoaderData();
  return (
    <article className="pt-28 pb-20 md:pt-36 md:pb-28">
      <div className="mx-auto max-w-2xl px-5 md:px-8">
        <Link to="/blog" className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-primary">
          <ArrowLeft size={15} /> All articles
        </Link>
        <p className="kicker mt-10">{post.date} · {profile.name}</p>
        <h1 className="mt-3 text-4xl leading-tight md:text-6xl">{post.title}</h1>
        <p className="mt-5 text-lg leading-relaxed text-foreground/75">{post.summary}</p>
        <div className="mt-10 space-y-6 text-lg leading-relaxed text-foreground/90">
          {post.body.map((para, i) => (
            <p key={i}>{para}</p>
          ))}
        </div>
        {post.originalUrl && (
          <a
            href={post.originalUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-10 inline-flex items-center gap-1.5 text-sm font-medium text-primary"
          >
            First published here <ArrowUpRight size={15} />
          </a>
        )}
      </div>
    </article>
  );
}

function PostNotFound() {
  return (
    <div className="mx-auto max-w-2xl px-5 pt-36 pb-28 md:px-8">
      <h1 className="text-4xl md:text-5xl">This article isn't here.</h1>
      <Link to="/blog" className="mt-6 inline-flex items-center gap-1.5 text-primary">
        <ArrowLeft size={15} /> Back to the blog
      </Link>
    </div>
  );
}
