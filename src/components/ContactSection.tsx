import { ArrowUpRight, Github, Mail } from "lucide-react";
import { profile } from "@/content/profile";
import { Reveal } from "./Reveal";
import { Button } from "@/components/ui/button";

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
          <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-4">
            <Button
              asChild
              size="lg"
              className="h-auto min-h-11 w-full whitespace-normal bg-highlight px-5 py-3 text-sm text-highlight-foreground hover:bg-ink-foreground hover:text-ink sm:w-auto"
            >
              <a href={`mailto:${profile.email}`}>
                <Mail size={16} /> {profile.email}
              </a>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="h-11 w-full border-ink-foreground/30 bg-transparent text-ink-foreground hover:bg-ink-foreground hover:text-ink sm:w-auto"
            >
              <a href={profile.linkedin} target="_blank" rel="noreferrer">
                LinkedIn <ArrowUpRight size={16} />
              </a>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="h-11 w-full border-ink-foreground/30 bg-transparent text-ink-foreground hover:bg-ink-foreground hover:text-ink sm:w-auto"
            >
              <a href={profile.github} target="_blank" rel="noreferrer">
                <Github size={16} /> GitHub <ArrowUpRight size={16} />
              </a>
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
