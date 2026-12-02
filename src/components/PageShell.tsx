import type { ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { pages, type PagePath } from "@/lib/pages";

/** Wraps an inner page: clears the fixed header and links on to the next page. */
export default function PageShell({
  current,
  children,
}: {
  current: PagePath;
  children: ReactNode;
}) {
  const i = pages.findIndex((p) => p.to === current);
  const next = pages[i + 1];
  return (
    <div className="pt-[4.5rem]">
      {children}
      {next && (
        <div className="mx-auto max-w-6xl px-5 pb-16 md:px-8 md:pb-24">
          <Link
            to={next.to}
            className="group flex items-center justify-between gap-6 rounded-[1.5rem] border border-border bg-card p-6 transition-[border-color,box-shadow] hover:border-primary/40 hover:shadow-paper md:p-8"
          >
            <span>
              <span className="kicker block">Next</span>
              <span className="mt-2 block font-display text-3xl md:text-5xl group-hover:text-primary transition-colors">
                {next.label}
              </span>
              <span className="mt-1 block text-sm text-muted-foreground">{next.blurb}</span>
            </span>
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground transition-transform group-hover:translate-x-1 md:h-14 md:w-14">
              <ArrowRight size={20} />
            </span>
          </Link>
        </div>
      )}
    </div>
  );
}
