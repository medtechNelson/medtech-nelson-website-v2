import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "./Reveal";
import { pages, type PagePath } from "@/lib/pages";

import certificate from "@/assets/certificate-award.jpg";
import office from "@/assets/nelson-office.jpg";
import jicaOffice from "@/assets/jica-office-visit.jpg";
import summitPanel from "@/assets/hth-summit-2023-panel.jpg";
import ctScanner from "@/assets/nelson-ct-scanner.jpeg";

// Each photo appears only once across the site; cards without a photo render as solid panels.
const covers: Partial<Record<PagePath, { src?: string; position?: string }>> = {
  "/skills": { src: certificate, position: "object-[50%_25%]" },
  "/work": { src: jicaOffice, position: "object-[50%_45%]" },
  "/story": { src: office, position: "object-[30%_40%]" },
  "/gallery": { src: summitPanel },
  "/field-years": { src: ctScanner, position: "object-[50%_40%]" },
};

const layout: Partial<Record<PagePath, string>> = {
  "/skills": "md:col-span-4",
  "/work": "md:col-span-8",
  "/story": "md:col-span-4",
  "/gallery": "md:col-span-4",
  "/field-years": "md:col-span-4",
};

export default function ExploreGrid() {
  const items = pages.filter((p) => covers[p.to]);
  return (
    <section
      id="explore"
      aria-labelledby="explore-portfolio"
      className="border-t border-border py-16 md:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <Reveal className="mb-8 flex flex-wrap items-end justify-between gap-4 md:mb-14">
          <div>
            <p className="kicker mb-3">Explore</p>
            <h2
              id="explore-portfolio"
              className="text-[2.35rem] leading-[1.05] sm:text-5xl md:text-6xl"
            >
              My portfolio, <em className="text-primary">page by page.</em>
            </h2>
          </div>
        </Reveal>
        <div className="grid gap-5 md:grid-cols-12 md:gap-6">
          {items.map((p, i) => {
            const c = covers[p.to]!;
            return (
              <Reveal key={p.to} delay={0.05 * i} className={layout[p.to] ?? ""}>
                <Link
                  to={p.to}
                  className="group relative block aspect-[4/3] overflow-hidden rounded-2xl bg-ink sm:aspect-[16/10] md:aspect-auto md:h-80"
                >
                  {c.src ? (
                    <img
                      src={c.src}
                      alt=""
                      loading="lazy"
                      decoding="async"
                      className={`absolute inset-0 h-full w-full object-cover ${c.position ?? "object-center"} transition-transform duration-700 group-hover:scale-105`}
                    />
                  ) : (
                    <div
                      aria-hidden
                      className="absolute inset-0 bg-gradient-to-br from-ink via-ink to-primary/60"
                    />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/30 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 md:p-6">
                    <div>
                      <p className="font-display text-3xl text-ink-foreground md:text-4xl">
                        {p.label}
                      </p>
                      <p className="mt-1 text-sm text-ink-foreground/80">{p.blurb}</p>
                    </div>
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-background/90 text-primary transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5">
                      <ArrowUpRight size={18} />
                    </span>
                  </div>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
