import { ArrowUpRight, Mail } from "lucide-react";
import { profile } from "@/content/profile";
import { Reveal } from "./Reveal";

export default function ContactSection() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative overflow-hidden bg-gradient-ink py-16 text-ink-foreground md:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <Reveal>
          <p className="kicker mb-6 text-highlight">Contact</p>
          <h2
            id="contact-heading"
            className="max-w-4xl text-[2.75rem] leading-[1.02] sm:text-6xl md:text-7xl"
          >
            Working on fairer access to care? <em className="text-highlight">Let's talk.</em>
          </h2>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-ink-foreground/65">
            For digital health products, clinical partnerships, biomedical engineering and speaking.
          </p>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:gap-4">
            <a
              href={`mailto:${profile.email}`}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-highlight px-5 py-3.5 text-xs font-semibold text-highlight-foreground transition-colors hover:bg-ink-foreground hover:text-ink sm:w-auto sm:px-6 sm:text-sm"
            >
              <Mail size={16} /> {profile.email}
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-ink-foreground/30 px-6 py-3.5 text-sm font-medium transition-colors hover:border-highlight hover:text-highlight sm:w-auto"
            >
              LinkedIn <ArrowUpRight size={16} />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
