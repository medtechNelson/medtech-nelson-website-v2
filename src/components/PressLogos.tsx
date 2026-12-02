import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { press, type PressItem } from "@/content/profile";
import { Reveal } from "./Reveal";

import devex from "@/assets/press/devex.svg";
import techcabal from "@/assets/press/techcabal.png";
import undp from "@/assets/press/undp.svg";
import ih from "@/assets/press/intelligent-health.png";
import unibas from "@/assets/press/university-of-basel.svg";
import thisday from "@/assets/press/thisday.png";
import tvc from "@/assets/press/tvc-news.png";
import hth from "@/assets/press/healthtech-hub-africa.png";

type LogoKey = NonNullable<PressItem["logo"]>;

/** Logo file plus sizing; `mono` turns a white-only logo dark so it shows on light cards. */
export const pressLogos: Record<LogoKey, { src: string; size: string; mono?: boolean }> = {
  devex: { src: devex, size: "h-9 md:h-10" },
  techcabal: { src: techcabal, size: "h-6 md:h-7" },
  undp: { src: undp, size: "h-12 md:h-14" },
  ih: { src: ih, size: "h-10 md:h-12", mono: true },
  unibas: { src: unibas, size: "h-8 md:h-9" },
  thisday: { src: thisday, size: "h-6 md:h-7" },
  tvc: { src: tvc, size: "h-6 md:h-7" },
  hth: { src: hth, size: "h-7 md:h-8" },
};

export function PressLogo({ item, className = "" }: { item: PressItem; className?: string }) {
  if (!item.logo) {
    return (
      <span className={`font-display text-xl leading-tight text-foreground ${className}`}>
        {item.outlet}
      </span>
    );
  }
  const l = pressLogos[item.logo];
  return (
    <img
      src={l.src}
      alt={item.outlet}
      loading="lazy"
      decoding="async"
      className={`w-auto max-w-full object-contain ${l.size} ${l.mono ? "brightness-0 opacity-80" : ""} ${className}`}
    />
  );
}

const STRIP: LogoKey[] = ["devex", "undp", "ih", "unibas", "thisday", "tvc"];

/** Home-page "In the news" strip: one clickable logo per outlet, plus a link to all coverage. */
export default function PressLogos() {
  const items = STRIP.map((k) => press.find((p) => p.logo === k)).filter(
    (p): p is PressItem => !!p,
  );
  return (
    <section
      id="press"
      aria-labelledby="in-the-news"
      className="border-t border-border py-16 md:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <Reveal className="mb-8 flex flex-wrap items-end justify-between gap-4 md:mb-10">
          <div>
            <p className="kicker mb-3">In the news</p>
            <h2 id="in-the-news" className="text-3xl md:text-5xl">
              Featured by <em>press and partners.</em>
            </h2>
          </div>
          <Link
            to="/press"
            className="group inline-flex items-center gap-2 rounded-full border border-border bg-card px-5 py-2.5 text-sm font-medium text-foreground transition-colors hover:border-primary hover:text-primary"
          >
            See all coverage
            <ArrowRight size={16} className="transition-transform group-hover:translate-x-0.5" />
          </Link>
        </Reveal>
        <Reveal>
          <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6 md:gap-4">
            {items.map((item) => (
              <li key={item.url}>
                <a
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  title={`${item.outlet}: ${item.title}`}
                  className="group flex h-24 items-center justify-center rounded-2xl border border-border bg-card px-5 transition-all hover:-translate-y-0.5 hover:border-primary hover:shadow-paper md:h-28"
                >
                  <PressLogo
                    item={item}
                    className="grayscale opacity-90 transition-[filter,opacity] duration-300 group-hover:grayscale-0 group-hover:opacity-100"
                  />
                  <span className="sr-only">Read on {item.outlet}</span>
                </a>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
