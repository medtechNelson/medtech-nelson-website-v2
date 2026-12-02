import { ArrowUpRight } from "lucide-react";
import { press } from "@/content/profile";
import { Reveal, SectionHeading } from "./Reveal";
import { PressLogo } from "./PressLogos";

const action: Record<string, string> = {
  Video: "Watch",
  Event: "View event",
  Speaker: "Visit summit",
};

/** Full list of press coverage; every card opens the original piece in a new tab. */
export default function PressList() {
  return (
    <section id="press" className="py-14 md:py-24">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <SectionHeading
          number="07"
          kicker="In the news"
          title={
            <>
              Coverage, interviews <em>and press.</em>
            </>
          }
        />
        <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-3 md:gap-6">
          {press.map((item, i) => (
            <li key={item.url}>
              <Reveal delay={0.04 * (i % 3)} className="h-full">
                <a
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex h-full flex-col rounded-2xl border border-border bg-card p-6 transition-all hover:-translate-y-0.5 hover:border-primary hover:shadow-paper md:p-7"
                >
                  <div className="flex h-14 items-center">
                    <PressLogo item={item} />
                  </div>
                  <p className="mt-5 text-xs font-medium uppercase tracking-[0.14em] text-muted-foreground">
                    {item.kind} · {item.date}
                  </p>
                  <h3 className="mt-2 text-2xl leading-snug group-hover:text-primary transition-colors">
                    {item.title}
                  </h3>
                  {item.logo && <p className="mt-2 text-sm text-muted-foreground">{item.outlet}</p>}
                  <span className="mt-auto inline-flex items-center gap-1.5 pt-6 text-sm font-medium text-primary">
                    {action[item.kind] ?? "Read"}
                    <ArrowUpRight
                      size={16}
                      className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    />
                  </span>
                </a>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
