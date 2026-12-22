import { Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight } from "lucide-react";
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

const productUrls: Record<string, string> = {
  Scrinar: "https://scrinar.com",
  Forcardio: "https://forcardio.app",
  Play4Health: "https://unesco-chair.dsbg.unibas.ch/en/news/details/rollout-of-the-play4health-programme-in-nigeria-in-collaboration-with-the-unesco-chair-basel-gqeberha/",
  "DCE Onboard": "https://getonboard.africa",
};

export default function FlagshipProducts() {
  return (
    <section
      id="case-studies"
      aria-labelledby="selected-products"
      className="py-12 md:py-16"
    >
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <Reveal className="mb-10 flex flex-wrap items-end justify-between gap-6 border-t border-border pt-7 md:mb-14 md:pt-9">
          <div>
            <p className="kicker mb-3 text-primary">Selected products</p>
            <h2
              id="selected-products"
              className="text-[2.35rem] leading-[1.05] sm:text-5xl md:text-6xl"
            >
              Four products, <em className="text-primary">built and scaled.</em>
            </h2>
          </div>
          <Link
            to="/work"
            className="group inline-flex items-center gap-2 text-sm font-medium text-primary"
          >
            All product work{" "}
            <ArrowRight size={16} className="transition-transform group-hover:translate-x-0.5" />
          </Link>
        </Reveal>

        <div className="grid gap-6 sm:grid-cols-2 lg:gap-8">
          {flagships.map((product, index) => {
            const image = images[product.name];
            const externalUrl = productUrls[product.name] ?? "https://vercel.app";
            return (
              <Reveal key={product.name} delay={0.05 * index} className="h-full">
                <article className="h-full">
                  <a
                    href={externalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Visit ${product.name} website`}
                    className="group flex h-full flex-col overflow-hidden rounded-lg border border-border bg-card transition-[border-color,box-shadow] duration-300 hover:border-primary/35 hover:shadow-paper"
                  >
                    <div className="relative aspect-[16/11] overflow-hidden bg-ink">
                      {image && (
                        <img
                          src={image.src}
                          alt=""
                          loading="lazy"
                          decoding="async"
                          className={`h-full w-full object-cover ${image.position ?? "object-center"} transition-transform duration-700 group-hover:scale-[1.035]`}
                        />
                      )}
                      <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/10 to-transparent" />
                      <span className="absolute left-5 top-5 rounded-full bg-ink/55 px-2.5 py-1 font-sans text-[0.65rem] tracking-widest text-ink-foreground backdrop-blur">
                        {String(index + 1).padStart(2, "0")} / 04
                      </span>
                      <p className="absolute bottom-5 left-6 right-6 flex flex-wrap items-baseline gap-x-2 gap-y-1 text-ink-foreground">
                        <span className="font-display text-4xl leading-none">
                          {product.stat.value}
                        </span>
                        <span className="text-sm text-ink-foreground/80">{product.stat.label}</span>
                      </p>
                    </div>
                    <div className="flex flex-1 flex-col p-6 md:p-7">
                      <p className="kicker text-primary">{product.kind}</p>
                      <div className="mt-3 flex items-center justify-between gap-4">
                        <h3 className="text-4xl">{product.name}</h3>
                        <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-border text-primary transition-colors group-hover:border-primary group-hover:bg-primary group-hover:text-primary-foreground">
                          <ArrowUpRight size={16} />
                        </span>
                      </div>
                      <p className="mt-4 text-sm leading-relaxed text-muted-foreground md:text-base">
                        {product.summary}
                      </p>
                    </div>
                  </a>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
