import { Link } from "@tanstack/react-router";
import { ArrowRight, Github, PenLine } from "lucide-react";
import { posts } from "@/content/posts";
import { profile } from "@/content/profile";
import { Reveal, SectionHeading } from "./Reveal";

export default function BlogList() {
  return (
    <section id="blog" className="py-14 md:py-24">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <SectionHeading
            number="06"
            kicker="Blog"
            title={
              <>
                Notes on digital health, <em>in my own words.</em>
              </>
            }
          />
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            className="mb-8 inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2 text-sm font-medium text-foreground transition-colors hover:border-primary hover:text-primary md:mb-12"
          >
            <Github size={16} />
            GitHub
          </a>
        </div>

        {posts.length === 0 ? (
          <Reveal>
            <div className="flex flex-col items-start gap-4 rounded-2xl border border-dashed border-border bg-card p-8 md:p-10">
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-primary-soft text-primary">
                <PenLine size={20} />
              </span>
              <p className="font-display text-3xl">First articles coming soon.</p>
              <p className="max-w-xl text-foreground/75">
                In the meantime, read what others have written on the{" "}
                <Link to="/press" className="text-primary underline underline-offset-4">
                  News page
                </Link>
                .
              </p>
            </div>
          </Reveal>
        ) : (
          <ul className="divide-y divide-border border-y border-border">
            {posts.map((p, i) => (
              <li key={p.slug}>
                <Reveal delay={0.04 * (i % 3)}>
                  <Link
                    to="/blog/$slug"
                    params={{ slug: p.slug }}
                    className="group grid gap-3 py-8 md:grid-cols-[10rem_1fr_auto] md:items-baseline md:gap-8"
                  >
                    <span className="text-sm text-muted-foreground">{p.date}</span>
                    <span>
                      <span className="block font-display text-3xl leading-tight transition-colors group-hover:text-primary md:text-4xl">
                        {p.title}
                      </span>
                      <span className="mt-2 block max-w-2xl leading-relaxed text-foreground/75">
                        {p.summary}
                      </span>
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-sm font-medium text-primary">
                      Read{" "}
                      <ArrowRight
                        size={16}
                        className="transition-transform group-hover:translate-x-0.5"
                      />
                    </span>
                  </Link>
                </Reveal>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
