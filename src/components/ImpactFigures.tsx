import { impact } from "@/content/profile";
import { Reveal } from "./Reveal";

export default function ImpactFigures({ compact = false }: { compact?: boolean }) {
  return (
    <section id="impact" className={compact ? "border-y border-border py-7 md:py-9" : "bg-gradient-ink text-ink-foreground py-16 md:py-24 lg:py-28"}>
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <p className={`kicker ${compact ? "mb-5 text-primary" : "mb-8 md:mb-10 text-highlight"}`}>Impact at a glance</p>
        <dl className={compact ? "grid grid-cols-2 gap-x-6 gap-y-6 md:grid-cols-4" : "grid grid-cols-2 gap-x-6 gap-y-10 md:gap-x-8 md:gap-y-12 lg:grid-cols-4"}>
          {(compact ? impact.slice(0, 4) : impact).map((item, i) => (
            <Reveal key={item.label} delay={i * 0.06} className={!compact && i === 0 ? "col-span-2" : ""}>
              <dt className="sr-only">{item.label}</dt>
              <dd className={compact ? "" : "border-t-2 border-highlight/70 pt-5"}>
                <span className={`block font-display leading-none ${compact ? "text-3xl md:text-4xl" : "text-[2.4rem] sm:text-5xl lg:text-6xl"}`}>{item.value}</span>
                <span className={`mt-2 block text-sm leading-snug max-w-[14rem] ${compact ? "text-muted-foreground" : "text-ink-foreground/70"}`}>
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
