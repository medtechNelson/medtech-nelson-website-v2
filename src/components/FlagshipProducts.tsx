import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { flagships } from "@/content/profile";
import { Reveal } from "./Reveal";

import scrinarImg from "@/assets/japan-ai-validation-talk.jpg";
import dceImg from "@/assets/product-team-review.jpg";
import forcardioImg from "@/assets/hth-africa-forcardio-pitch.jpg";
import play4healthImg from "@/assets/intelligent-health-basel.jpg";

const images: Record<string, { src: string; position?: string }> = {
  Scrinar: { src: scrinarImg },
  Forcardio: { src: forcardioImg },
  Play4Health: { src: play4healthImg, position: "object-[50%_35%]" },
  "DCE Onboard": { src: dceImg },
};

export default function FlagshipProducts() {
  return (
    <section id="case-studies" className="py-16 md:py-24 lg:py-28">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <Reveal className="mb-10 flex flex-wrap items-end justify-between gap-6 md:mb-14">
          <div>
            <p className="kicker mb-3 text-primary">Selected products</p>
            <h2 className="text-[2.35rem] leading-[1.05] sm:text-5xl md:text-6xl">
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

        <div className="grid gap-6 sm:grid-cols-2 lg:gap-8">
          {flagships.map((f, i) => {
            const img = images[f.name];
            return (
              <Reveal key={f.name} delay={0.06 * i}>
                <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-paper">
                  <div className="relative aspect-[4/3] overflow-hidden bg-ink">
                    {img && (
                      <img
                        src={img.src}
                        alt=""
                        loading="lazy"
                        decoding="async"
                        className={`h-full w-full object-cover ${img.position ?? "object-center"} transition-transform duration-700 group-hover:scale-105`}
                      />
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/10 to-transparent" />
                    <p className="absolute bottom-4 left-5 font-display text-4xl leading-none text-ink-foreground">
                      {f.stat.value}
                      <span className="ml-2 font-sans text-sm text-ink-foreground/80">{f.stat.label}</span>
                    </p>
                  </div>
                  <div className="flex flex-1 flex-col p-6 md:p-8">
                    <p className="kicker text-primary">{f.kind}</p>
                    <h3 className="mt-3 text-4xl">{f.name}</h3>
                    <p className="mt-4 leading-relaxed text-foreground/85">{f.summary}</p>
                    <p className="mt-auto pt-6 text-sm">
                      <span className="font-semibold text-foreground">Focus: </span>
                      <span className="text-muted-foreground">{f.focus}</span>
                    </p>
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
