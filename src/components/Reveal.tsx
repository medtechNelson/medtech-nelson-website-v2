import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

/** Gentle fade-up when a block scrolls into view. */
export function Reveal({
  children,
  delay = 0,
  className,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  const reducedMotion = useReducedMotion();
  return (
    <motion.div
      initial={reducedMotion ? false : { opacity: 0, y: 12 }}
      animate={reducedMotion ? { opacity: 1, y: 0 } : {}}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-24px" }}
      transition={{
        duration: reducedMotion ? 0 : 0.4,
        delay: reducedMotion ? 0 : delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function SectionHeading({
  number,
  kicker,
  title,
}: {
  number: string;
  kicker: string;
  title: ReactNode;
}) {
  return (
    <Reveal className="mb-10 grid gap-4 border-t border-border pt-7 md:mb-14 md:grid-cols-[8rem_1fr] md:items-start md:pt-9">
      <div className="flex items-center gap-3 md:flex-col md:items-start">
        <span className="font-sans text-xs font-semibold tracking-[0.2em] text-primary">
          {number}
        </span>
        <p className="kicker text-muted-foreground md:mt-2">{kicker}</p>
      </div>
      <h2 className="max-w-3xl text-[2.35rem] leading-[1.08] sm:text-5xl md:text-6xl [&_em]:text-primary">
        {title}
      </h2>
    </Reveal>
  );
}
