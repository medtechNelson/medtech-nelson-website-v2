import { Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ArrowRight, Award } from "lucide-react";
import headshot from "@/assets/nelson-headshot.jpg";
import { heroSkills, profile } from "@/content/profile";

export default function EditorialHero() {
  return (
    <section id="top" className="relative overflow-hidden paper-grain pt-24 md:pt-36 pb-14 md:pb-24">
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-gradient-glow" />
      <div className="relative mx-auto max-w-6xl px-5 md:px-8">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 rule-bottom pb-4 mb-8 md:mb-14"
        >
          <p className="kicker">
            {profile.role}
          </p>
          <p className="kicker">{profile.location}</p>
        </motion.div>

        <div className="grid gap-10 lg:grid-cols-[1.35fr_1fr] lg:gap-16 items-end">
          <div className="order-2 lg:order-1">
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              className="inline-flex items-center gap-2 rounded-full bg-primary-soft px-3.5 py-1.5 text-sm font-medium text-primary"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-primary" />
              Digital health lead and innovator
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              className="mt-5 text-[2.75rem] leading-[1.02] sm:text-7xl lg:text-[5.3rem]"
            >
              Building health tech
              <br />
              for <em className="text-accent">who gets missed.</em>
            </motion.h1>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="mt-8 max-w-2xl space-y-4 text-[1.05rem] leading-relaxed text-foreground/85"
            >
              <p>
                I lead digital health products at {profile.org}: AI-enabled risk assessment and clinical
                decision support for non-communicable diseases, built with clinicians, researchers,
                regulators, Ministries of Health and funders.
              </p>
              <p>
                A biomedical engineer by training, with a decade in medical technology spent closing the
                gap in who gets screened, diagnosed and supported early.
              </p>
            </motion.div>

            <motion.ul
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="mt-8 flex flex-wrap gap-2"
              aria-label="Core skills"
            >
              {heroSkills.map((s) => (
                <li
                  key={s}
                  className="rounded-full border border-rule bg-card/70 px-3.5 py-1.5 text-sm text-foreground/85"
                >
                  {s}
                </li>
              ))}
            </motion.ul>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="mt-9 flex flex-col items-stretch gap-4 sm:flex-row sm:items-center sm:gap-6"
            >
              <Link
                to="/work"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-ink text-ink-foreground px-6 py-3 text-sm font-medium hover:bg-primary transition-colors"
              >
                See my work <ArrowRight size={16} />
              </Link>
              <Link to="/contact" className="inline-flex items-center justify-center rounded-full border border-rule px-6 py-3 text-sm font-medium sm:border-0 sm:px-0 sm:py-0 sm:link-underline">
                Get in touch
              </Link>
            </motion.div>
          </div>

          <motion.figure
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="order-1 lg:order-2 relative w-full max-w-sm mx-auto lg:max-w-none"
          >
            <div className="relative">
            <div aria-hidden className="absolute inset-0 translate-x-2.5 translate-y-2.5 sm:translate-x-4 sm:translate-y-4 rounded-2xl bg-primary/20" />
            <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-paper-deep shadow-lift">
              <img
                src={headshot}
                alt="Portrait of Nelson Igbiriki"
                className="h-full w-full object-cover object-center"
                loading="eager"
                fetchPriority="high"
              />
            </div>
            </div>
            <div className="absolute left-3 bottom-20 sm:-left-4 md:-left-8 flex items-center gap-3 rounded-xl bg-card px-4 py-3 shadow-lift">
              <span className="grid h-9 w-9 place-items-center rounded-full bg-highlight text-highlight-foreground">
                <Award size={18} />
              </span>
              <span className="leading-tight">
                <span className="block text-sm font-semibold">UK Global Talent</span>
                <span className="block text-xs text-muted-foreground">Endorsed by Tech Nation</span>
              </span>
            </div>
            <figcaption className="relative mt-7 flex items-baseline justify-between gap-4 text-sm text-muted-foreground">
              <span className="italic font-display text-lg text-foreground">{profile.name}</span>
              <span>Biomedical Engineer</span>
            </figcaption>
          </motion.figure>
        </div>
      </div>
    </section>
  );
}
