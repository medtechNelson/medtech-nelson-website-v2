import { impact } from "@/content/profile";
import { Reveal } from "./Reveal";

const keyFigures = [...impact.slice(0, 2), { value: "4", label: "Healthcare products built" }];

export default function ImpactFigures() {
  return (
    <section
      id="impact"
      aria-labelledby="impact-heading"
      className="bg-gradient-ink py-10 text-ink-foreground md:py-14"
    >
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <Reveal className="mb-8">
          <div>
            <h2 id="impact-heading" className="text-4xl md:text-5xl">
              Impact at a glance.
            </h2>
          </div>
        </Reveal>
        <dl className="grid gap-6 sm:grid-cols-3 md:gap-8">
          {keyFigures.map((item, index) => (
            <Reveal
              key={item.label}
              delay={index * 0.045}
            >
              <dt className="sr-only">{item.label}</dt>
              <dd className="h-full border-t border-highlight/60 pt-5">
                <span className="block font-display text-[2.5rem] leading-none sm:text-5xl lg:text-6xl">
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
