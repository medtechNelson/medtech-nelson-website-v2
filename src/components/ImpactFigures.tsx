import { impact } from "@/content/profile";
import { Reveal } from "./Reveal";

export default function ImpactFigures() {
  return (
    <section id="impact" className="bg-gradient-ink text-ink-foreground py-16 md:py-24 lg:py-28">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <p className="kicker mb-8 md:mb-10 text-highlight">Impact at a glance</p>
        <dl className="grid grid-cols-2 gap-x-6 gap-y-10 md:gap-x-8 md:gap-y-12 lg:grid-cols-4">
          {impact.map((item, i) => (
            <Reveal key={item.label} delay={i * 0.06} className={i === 0 ? "col-span-2" : ""}>
              <dt className="sr-only">{item.label}</dt>
              <dd className="border-t-2 border-highlight/70 pt-5">
                <span className="block font-display text-[2.4rem] sm:text-5xl lg:text-6xl leading-none tracking-tight">{item.value}</span>
                <span className="mt-3 block text-sm leading-snug text-ink-foreground/70 max-w-[14rem]">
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
