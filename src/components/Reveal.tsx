import { motion } from "framer-motion";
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
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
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
    <Reveal className="mb-8 md:mb-16 grid gap-3 md:gap-4 md:grid-cols-[8rem_1fr] md:items-end">
      <div className="flex items-baseline gap-3 md:block">
        <span className="font-display text-5xl md:text-6xl text-accent leading-none">{number}</span>
        <p className="kicker md:mt-3">{kicker}</p>
      </div>
      <h2 className="text-[2.35rem] leading-[1.05] sm:text-5xl md:text-6xl max-w-3xl">{title}</h2>
    </Reveal>
  );
}
