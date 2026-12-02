import { ArrowUpRight } from "lucide-react";
import { products } from "@/content/profile";
import { Reveal, SectionHeading } from "./Reveal";

export default function ProductWork() {
  return (
    <section id="work" className="py-14 md:py-24">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <SectionHeading
          number="02"
          kicker="Products"
          title={
            <>
              Products I have led, <em>live in the field.</em>
            </>
          }
        />

        <div className="space-y-5 md:space-y-0 md:rule-top">
          {products.map((p, i) => (
            <Reveal key={p.name} delay={0.04 * i}>
              <article
                id={p.name.toLowerCase().replaceAll(" ", "-")}
                className="group grid scroll-mt-28 gap-5 rounded-2xl border border-border bg-card p-6 transition-colors hover:border-primary/30 md:grid-cols-[8rem_1fr_1.1fr] md:gap-10 md:rounded-none md:border-0 md:bg-transparent md:px-0 md:py-12 md:rule-bottom"
              >
                <p className="md:pt-2">
                  <span className="inline-block rounded-full bg-accent-soft px-3 py-1 text-xs font-medium text-accent">
                    {p.years}
                  </span>
                </p>
                <div>
                  <h3 className="text-[2.6rem] leading-none sm:text-5xl md:text-6xl transition-colors group-hover:text-primary">
                    {p.url ? (
                      <a
                        href={p.url}
                        target="_blank"
                        rel="noreferrer"
                        className="hover:text-primary"
                      >
                        {p.name}
                      </a>
                    ) : (
                      p.name
                    )}
                  </h3>
                  <p className="mt-3 text-primary font-medium">{p.tagline}</p>
                  {p.url && (
                    <a
                      href={p.url}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-5 inline-flex items-center gap-1.5 rounded-full border border-primary/30 px-4 py-2 text-sm font-medium text-primary transition-colors hover:bg-primary hover:text-primary-foreground"
                    >
                      {p.linkLabel ?? `Visit ${new URL(p.url).hostname.replace(/^www\./, "")}`}{" "}
                      <ArrowUpRight size={15} />
                    </a>
                  )}
                </div>
                <div className="space-y-5">
                  <p className="leading-relaxed text-foreground/85">{p.body}</p>
                  <ul className="space-y-2">
                    {p.facts.map((f) => (
                      <li key={f} className="flex gap-3 text-sm leading-relaxed">
                        <span
                          aria-hidden
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                        />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
