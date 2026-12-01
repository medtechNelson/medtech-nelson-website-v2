import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { flagships } from "@/content/profile";
import { Reveal } from "./Reveal";

import scrinarImg from "@/assets/japan-ai-validation-talk.jpg";
import dceImg from "@/assets/product-team-review.jpg";
import forcardioImg from "@/assets/forcardio-booth.jpg";
import play4healthImg from "@/assets/medtech-expo.jpg";

const images: Record<string, { src: string; position?: string }> = {
  Scrinar: { src: scrinarImg },
  Forcardio: { src: forcardioImg },
  Play4Health: { src: play4healthImg, position: "object-[50%_30%]" },
  "DCE Onboard": { src: dceImg },
};

export default function FlagshipProducts() {
  return (
    <section id="case-studies" className="py-10 md:py-14">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <Reveal className="mb-7 flex flex-wrap items-end justify-between gap-4 md:mb-9">
          <div>
            <p className="kicker mb-3 text-primary">Selected products</p>
            <h2 className="text-3xl leading-tight md:text-4xl">
              Four products, <em className="text-primary">built and scaled.</em>
            </h2>
          </div>
          <Link
            to="/work"
            className="inline-flex items-center gap-2 text-sm font-medium text-primary link-underline"
          >
            All product work <ArrowRight size={16} />
          </Link>
        </Reveal>

        <div className="grid gap-x-8 gap-y-9 sm:grid-cols-2">
          {flagships.map((f, i) => {
            const img = images[f.name];
            return (
              <Reveal key={f.name} delay={0.06 * i}>
                <article className="group flex h-full flex-col">
                  <Link to="/work" hash={f.name.toLowerCase().replaceAll(" ", "-")} aria-label={`View ${f.name} product work`} className="relative block aspect-[16/9] overflow-hidden rounded-md bg-secondary">
                    {img && (
                      <img
                        src={img.src}
                        alt={`${f.name} — healthcare product work`}
                        loading="lazy"
                        decoding="async"
                        className={`h-full w-full object-cover ${img.position ?? "object-center"} transition-transform duration-700 group-hover:scale-105`}
                      />
                    )}
                  </Link>
                  <div className="flex flex-1 flex-col pt-4">
                    <div className="flex items-baseline justify-between gap-3">
                      <h3 className="text-3xl"><Link to="/work" hash={f.name.toLowerCase().replaceAll(" ", "-")} className="hover:text-primary">{f.name}</Link></h3>
                      <span className="text-right text-sm font-medium text-primary">{f.stat.value} {f.stat.label}</span>
                    </div>
                    <p className="mt-1 text-xs text-muted-foreground">{f.kind}</p>
                    <p className="mt-3 text-sm leading-relaxed text-foreground/85">{f.summary}</p>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
