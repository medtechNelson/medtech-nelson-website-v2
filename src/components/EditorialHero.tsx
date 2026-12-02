import { Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ArrowRight, Award } from "lucide-react";
import headshot from "@/assets/nelson-headshot.jpg";
import { focusAreas, profile } from "@/content/profile";

export default function EditorialHero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden paper-grain pb-16 pt-28 md:pb-24 md:pt-36"
    >
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-gradient-glow" />
      <div className="relative mx-auto max-w-6xl px-5 md:px-8">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="mb-10 flex flex-col gap-2 border-b border-rule pb-5 sm:flex-row sm:items-center sm:justify-between md:mb-14"
        >
          <p className="kicker max-w-3xl text-foreground/70">{profile.role}</p>
          <p className="kicker shrink-0 text-foreground/70">{profile.location}</p>
        </motion.div>

        <div className="grid items-center gap-12 md:gap-16 lg:grid-cols-[minmax(0,1.25fr)_minmax(20rem,0.75fr)] lg:gap-16">
          <div className="order-1">
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              className="kicker text-primary"
            >
              Product leadership, grounded in engineering
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              className="mt-5 max-w-3xl text-[1.65rem] leading-[1.08] tracking-[-0.025em] sm:text-[2.5rem] md:text-[3.1rem] lg:text-[3.35rem] xl:text-[3.75rem]"
            >
              <span className="block">I build healthcare products</span>
              <span className="block">
                where <em className="text-primary">clinical science,</em>
              </span>
              <span className="block">
                <em className="text-primary">engineering and AI</em> meet.
              </span>
            </motion.h1>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.15 }}
              className="mt-7 max-w-xl text-base leading-relaxed text-muted-foreground md:text-lg"
            >
              <p>
                Biomedical engineer and product leader taking healthcare technologies from concept
                to deployment, translating complex clinical needs into scalable products across
                engineering, clinical and commercial teams.
              </p>
            </motion.div>

            <motion.ul
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.25 }}
              className="mt-7 flex flex-wrap gap-2"
              aria-label="Focus areas"
            >
              {focusAreas.map((area) => (
                <li
                  key={area}
                  className="rounded-full border border-border bg-card/80 px-3.5 py-1.5 text-xs font-medium text-foreground/75 sm:text-sm"
                >
                  {area}
                </li>
              ))}
            </motion.ul>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.35 }}
              className="mt-9 flex flex-col items-stretch gap-3 sm:flex-row sm:items-center"
            >
              <Link
                to="/work"
                className="group inline-flex items-center justify-center gap-2 rounded-full bg-ink px-6 py-3.5 text-sm font-medium text-ink-foreground transition-colors hover:bg-primary"
              >
                See my work{" "}
                <ArrowRight
                  size={16}
                  className="transition-transform group-hover:translate-x-0.5"
                />
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center justify-center rounded-full border border-border bg-card/70 px-6 py-3.5 text-sm font-medium transition-colors hover:border-primary hover:text-primary"
              >
                Get in touch
              </Link>
            </motion.div>
          </div>

          <motion.figure
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="relative order-2 mx-auto w-full max-w-[16rem] sm:max-w-[20rem] lg:max-w-none"
          >
            <div
              aria-hidden
              className="absolute inset-0 translate-x-3 translate-y-3 rounded-[1.75rem] border border-primary/20 bg-primary-soft"
            />
            <div className="relative aspect-[4/5] overflow-hidden rounded-[1.75rem] border border-ink/10 bg-paper-deep shadow-paper">
              <img
                src={headshot}
                alt="Portrait of Nelson Igbiriki"
                className="h-full w-full object-cover object-center"
                loading="eager"
                fetchPriority="high"
              />
            </div>
            <div className="absolute bottom-5 left-3 right-3 flex items-center gap-3 rounded-2xl border border-border bg-card/95 p-3.5 shadow-paper backdrop-blur sm:-left-5 sm:right-auto sm:pr-5">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-primary-soft text-primary">
                <Award size={18} />
              </span>
              <span className="leading-tight">
                <span className="block text-sm font-semibold">UK Global Talent</span>
                <span className="mt-0.5 block text-xs text-muted-foreground">
                  Endorsed by Tech Nation
                </span>
              </span>
            </div>
            <figcaption className="relative mt-6 flex items-baseline justify-between gap-4 text-xs text-muted-foreground sm:text-sm">
              <span className="font-display text-lg italic text-foreground">{profile.name}</span>
              <span>Biomedical Engineer</span>
            </figcaption>
          </motion.figure>
        </div>
      </div>
    </section>
  );
}
