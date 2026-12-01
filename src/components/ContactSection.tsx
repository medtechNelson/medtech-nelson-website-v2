import { ArrowUpRight, Mail } from "lucide-react";
import { profile } from "@/content/profile";
import { Reveal } from "./Reveal";


export default function ContactSection({ compact = false }: { compact?: boolean }) {
  return (
    <section id="contact" className={`relative overflow-hidden bg-ink text-ink-foreground ${compact ? "py-9 md:py-12" : "py-16 md:py-24 lg:py-28"}`}>
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <Reveal>
          <p className={`kicker text-highlight ${compact ? "mb-3" : "mb-6"}`}>Contact</p>
          <h2 className={compact ? "text-3xl md:text-4xl max-w-4xl" : "text-5xl md:text-7xl max-w-4xl"}>
            Working on fairer access to care? <em>Let's talk.</em>
          </h2>
          <div className={`${compact ? "mt-6" : "mt-12"} flex flex-col sm:flex-row gap-4`}>
            <a
              href={`mailto:${profile.email}`}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-highlight text-highlight-foreground px-6 py-3.5 text-sm font-semibold hover:bg-ink-foreground hover:text-ink transition-colors"
            >
              <Mail size={16} /> {profile.email}
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-ink-foreground/40 px-6 py-3.5 text-sm font-medium hover:border-ink-foreground transition-colors"
            >
              LinkedIn <ArrowUpRight size={16} />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
