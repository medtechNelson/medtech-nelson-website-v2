import { Link } from "@tanstack/react-router";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Award } from "lucide-react";
import { Button } from "@/components/ui/button";
import headshot from "@/assets/nelson-profile-portrait.jpg.asset.json";
import { focusAreas, profile } from "@/content/profile";

export default function EditorialHero() {
  const reducedMotion = useReducedMotion();
  return (
    <section
      id="top"
      className="relative overflow-hidden bg-background pb-14 pt-24 md:pb-16 md:pt-28 lg:pb-20"
    >
      <div className="relative mx-auto max-w-6xl px-5 md:px-8">
        <motion.div
          initial={reducedMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="mb-8 flex flex-col gap-2 border-b border-rule pb-4 sm:flex-row sm:items-center sm:justify-between md:mb-10"
        >
          <p className="kicker max-w-3xl text-foreground/70">{profile.role}</p>
          <p className="kicker shrink-0 text-foreground/70">{profile.location}</p>
        </motion.div>

        <div className="grid items-center gap-10 md:grid-cols-[minmax(0,1.35fr)_minmax(0,0.8fr)] md:gap-8 lg:gap-14">
          <div className="order-1">
            <motion.p
              initial={reducedMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              className="kicker text-primary"
            >
              Product leadership, grounded in engineering
            </motion.p>

            <motion.h1
              initial={reducedMotion ? false : { opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              className="mt-4 max-w-3xl text-[1.9rem] leading-[1.12] sm:text-[2.5rem] md:text-[2.15rem] lg:text-[2.8rem] xl:text-[3.35rem]"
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
              initial={reducedMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.15 }}
              className="mt-5 max-w-xl text-sm leading-relaxed text-muted-foreground lg:text-base"
            >
              <p>
                I started with medical devices, CT and MRI systems, then moved into healthcare
                software as a medical device (SaMD) and pharma technology. Today, I lead medical
                AI products, global health technology and state-recovery research.
              </p>
            </motion.div>

            <motion.ul
              initial={reducedMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.25 }}
              className="mt-5 flex flex-wrap gap-x-4 gap-y-2"
              aria-label="Focus areas"
            >
              {focusAreas.map((area) => (
                <li
                  key={area}
                  className="border-l-2 border-primary/30 pl-2.5 text-xs font-medium text-foreground/75"
                >
                  {area}
                </li>
              ))}
            </motion.ul>

            <motion.div
              initial={reducedMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.35 }}
              className="mt-7 flex flex-wrap items-center gap-3"
            >
              <Button
                asChild
                size="lg"
                className="h-11 bg-ink px-5 text-ink-foreground hover:bg-primary"
              >
                <Link to="/work" className="group">
                  See my work{" "}
                  <ArrowRight
                    size={16}
                    className="transition-transform group-hover:translate-x-0.5"
                  />
                </Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="h-11 px-5 hover:bg-secondary hover:text-primary"
              >
                <Link to="/contact">Get in touch</Link>
              </Button>
            </motion.div>
          </div>

          <motion.figure
            initial={reducedMotion ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="relative order-2 mx-auto w-full max-w-[18rem] sm:max-w-[20rem] md:max-w-none"
          >
            <div className="relative">
              <div aria-hidden="true" className="absolute inset-0 translate-x-2.5 translate-y-2.5 rounded-2xl bg-primary/20 sm:translate-x-4 sm:translate-y-4" />
            <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-paper-deep shadow-lift">
              <img
                src={headshot.url}
                alt="Portrait of Nelson Igbiriki"
                width={1920}
                height={1072}
                className="h-full w-full object-cover object-center"
                loading="eager"
                fetchPriority="high"
              />
            </div>
            </div>
            <div className="absolute bottom-20 left-3 flex items-center gap-3 rounded-xl bg-card px-4 py-3 shadow-lift sm:-left-4 md:-left-8">
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-highlight text-highlight-foreground">
                <Award size={18} />
              </span>
              <span className="leading-tight">
                <span className="block text-sm font-semibold">UK Global Talent</span>
                <span className="mt-0.5 block text-xs text-muted-foreground">
                  Endorsed by Tech Nation
                </span>
              </span>
            </div>
            <figcaption className="relative mt-7 flex flex-wrap items-baseline justify-between gap-2 text-xs text-muted-foreground">
              <span className="font-display text-lg italic text-foreground">{profile.name}</span>
              <span>Biomedical Engineer</span>
            </figcaption>
          </motion.figure>
        </div>
      </div>
    </section>
  );
}
