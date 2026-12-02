import { Brain, Compass, Handshake, ShieldCheck, Users } from "lucide-react";
import { competencies, toolkit, type Competency } from "@/content/profile";
import { Reveal, SectionHeading } from "./Reveal";

const icons: Record<Competency["icon"], typeof Compass> = {
  compass: Compass,
  brain: Brain,
  users: Users,
  handshake: Handshake,
  shield: ShieldCheck,
};

export default function SkillsSection() {
  return (
    <section id="skills" className="py-14 md:py-24">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <SectionHeading
          number="01"
          kicker="Skills"
          title={
            <>
              What I bring <em>to a digital health team.</em>
            </>
          }
        />

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {competencies.map((c, i) => {
            const Icon = icons[c.icon];
            const featured = i === 0;
            return (
              <Reveal
                key={c.title}
                delay={0.05 * i}
                className={featured ? "md:col-span-2 lg:col-span-1 lg:row-span-2" : ""}
              >
                <article
                  className={`group h-full rounded-2xl p-7 md:p-8 transition-all duration-300 hover:-translate-y-1 ${
                    featured
                      ? "bg-gradient-ink text-ink-foreground shadow-lift"
                      : "border border-border bg-card hover:border-primary/35 hover:shadow-paper"
                  }`}
                >
                  <span
                    className={`grid h-12 w-12 place-items-center rounded-xl ${
                      featured
                        ? "bg-highlight text-highlight-foreground"
                        : "bg-primary-soft text-primary"
                    }`}
                  >
                    <Icon size={22} />
                  </span>
                  <h3 className={`mt-6 ${featured ? "text-4xl md:text-5xl" : "text-3xl"}`}>
                    {c.title}
                  </h3>
                  <p
                    className={`mt-4 leading-relaxed ${
                      featured ? "text-ink-foreground/80 text-[1.05rem]" : "text-foreground/75"
                    }`}
                  >
                    {c.body}
                  </p>
                  {featured && (
                    <div className="mt-8 border-t border-ink-foreground/15 pt-6">
                      <p className="kicker text-highlight">Products led</p>
                      <p className="mt-3 font-display text-2xl leading-snug">
                        Scrinar · Forcardio · Play4Health · DCE Onboard
                      </p>
                    </div>
                  )}
                </article>
              </Reveal>
            );
          })}
        </div>

        <Reveal className="mt-14">
          <div className="rounded-2xl bg-paper-deep p-7 md:p-10">
            <p className="kicker mb-8">Toolkit</p>
            <div className="grid gap-8 md:grid-cols-2">
              {toolkit.map((g) => (
                <div key={g.group}>
                  <h3 className="text-2xl">{g.group}</h3>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {g.items.map((item) => (
                      <li
                        key={item}
                        className="rounded-full bg-card px-3 py-1.5 text-sm text-foreground/85 shadow-paper"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
