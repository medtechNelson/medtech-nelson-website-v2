import { Award, Mic } from "lucide-react";
import { appointments, recognition, speaking, timeline } from "@/content/profile";
import { Reveal, SectionHeading } from "./Reveal";

export default function StoryTimeline() {
  return (
    <section id="story" className="bg-paper-deep py-14 md:py-24">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <SectionHeading
          number="03"
          kicker="Story"
          title={
            <>
              From the scanner room <em>to the screening room.</em>
            </>
          }
        />

        <div className="grid gap-16 lg:grid-cols-[1.6fr_1fr]">
          <ol className="relative border-l border-rule ml-1.5 md:ml-2">
            {timeline.map((t, i) => (
              <li key={t.title} className="relative pl-7 pb-9 last:pb-0 md:pl-8 md:pb-10">
                <span
                  aria-hidden
                  className="absolute -left-[5px] top-[0.3rem] h-[9px] w-[9px] rounded-full bg-accent ring-4 ring-paper-deep shadow-[0_0_0_6px_var(--color-accent-soft)]"
                />
                <Reveal delay={0.03 * i}>
                  <p className="kicker">{t.when}</p>
                  <h3 className="mt-2 text-2xl md:text-3xl">{t.title}</h3>
                  <p className="mt-2 leading-relaxed text-foreground/80 max-w-xl">{t.body}</p>
                </Reveal>
              </li>
            ))}
          </ol>

          <aside>
            <Reveal className="lg:sticky lg:top-24 space-y-5">
              <div className="border-t border-border pt-6">
                <p className="kicker mb-6">Recognition</p>
                <ul className="space-y-5">
                  {recognition.map((r) =>
                    r.featured ? (
                      <li
                        key={r.title}
                        className="flex gap-4 rounded-lg bg-gradient-ink p-5 text-ink-foreground"
                      >
                        <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-highlight text-highlight-foreground">
                          <Award size={18} />
                        </span>
                        <span>
                          <span className="block font-display text-2xl leading-tight">
                            {r.title}
                          </span>
                          <span className="block text-sm text-highlight mt-1">{r.note}</span>
                        </span>
                      </li>
                    ) : (
                      <li key={r.title} className="rule-bottom pb-5 last:border-0 last:pb-0">
                        {r.year && <p className="text-sm text-muted-foreground">{r.year}</p>}
                        <p className="font-display text-2xl leading-tight mt-1">{r.title}</p>
                        <p className="text-sm text-accent mt-1">{r.note}</p>
                      </li>
                    ),
                  )}
                </ul>
              </div>
              <div className="border-t border-border pt-6">
                <p className="kicker mb-5 flex items-center gap-2 text-primary">
                  <Mic size={14} /> Speaking
                </p>
                <ul className="space-y-3">
                  {speaking.map((s) => (
                    <li
                      key={s.title}
                      className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1"
                    >
                      <span className="font-display text-xl leading-tight">{s.title}</span>
                      <span className="shrink-0 text-sm text-muted-foreground">{s.years}</span>
                    </li>
                  ))}
                </ul>
                <p className="kicker mt-7 mb-4 text-primary">Appointments</p>
                <ul className="space-y-3 text-sm leading-relaxed text-foreground/80">
                  {appointments.map((a) => (
                    <li key={a}>{a}</li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </aside>
        </div>
      </div>
    </section>
  );
}
