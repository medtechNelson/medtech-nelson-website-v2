import { impact } from "@/content/profile";
import { Reveal } from "./Reveal";

export default function ImpactFigures() {
  return (
    <section
      id="impact"
      aria-labelledby="impact-heading"
      className="bg-gradient-ink py-16 text-ink-foreground md:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <Reveal className="mb-10 flex flex-col gap-4 border-t border-ink-foreground/15 pt-7 sm:flex-row sm:items-end sm:justify-between md:mb-14 md:pt-9">
          <div>
            <p className="kicker mb-3 text-highlight">Selected outcomes</p>
            <h2 id="impact-heading" className="text-4xl md:text-5xl">
              Impact at a glance.
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-ink-foreground/65">
            Measurable work across digital health products, clinical delivery and medical
            engineering.
          </p>
        </Reveal>
        <dl className="grid grid-cols-2 gap-x-6 gap-y-10 md:gap-x-8 md:gap-y-12 lg:grid-cols-4">
          {impact.map((item, index) => (
            <Reveal
              key={item.label}
              delay={index * 0.045}
              className={index === 0 ? "col-span-2" : ""}
            >
              <dt className="sr-only">{item.label}</dt>
              <dd className="h-full border-t border-highlight/60 pt-5">
                <span className="block font-display text-[2.5rem] leading-none tracking-[-0.025em] sm:text-5xl lg:text-6xl">
                  {item.value}
                </span>
                <span className="mt-3 block max-w-[15rem] text-sm leading-snug text-ink-foreground/70">
                  {item.label}
                </span>
              </dd>
            </Reveal>
          ))}
        </dl>
      </div>
    </section>
  );
}
