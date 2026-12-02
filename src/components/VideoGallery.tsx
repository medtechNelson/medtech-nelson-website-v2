import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Play, X } from "lucide-react";

export type FieldVideo = {
  src: string;
  poster: string;
  title: string;
  /** length in seconds */
  duration: number;
};

const fmt = (s: number) => `${Math.floor(s / 60)}:${String(Math.round(s % 60)).padStart(2, "0")}`;

export default function VideoGallery({ videos }: { videos: FieldVideo[] }) {
  const [open, setOpen] = useState<number | null>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const active = open === null ? null : videos[open];

  const step = (d: number) =>
    setOpen((o) => (o === null ? o : (o + d + videos.length) % videos.length));

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  return (
    <>
      <ul className="grid grid-cols-2 gap-4 md:grid-cols-3 md:gap-6">
        {videos.map((v, i) => (
          <li key={v.title}>
            <button
              type="button"
              onClick={() => setOpen(i)}
              className="group block w-full text-left focus-visible:outline-none"
              aria-label={`Play video: ${v.title}`}
            >
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-border bg-ink ring-offset-2 ring-offset-background group-focus-visible:ring-2 group-focus-visible:ring-primary">
                <img
                  src={v.poster}
                  alt=""
                  loading="lazy"
                  decoding="async"
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-ink/10 to-transparent" />
                <span className="absolute left-1/2 top-1/2 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-background/90 text-primary shadow-lg transition-transform group-hover:scale-110 md:h-14 md:w-14">
                  <Play size={20} className="ml-0.5 fill-current" />
                </span>
                <span className="absolute bottom-2 right-2 rounded bg-ink/70 px-1.5 py-0.5 font-mono text-[11px] text-ink-foreground">
                  {fmt(v.duration)}
                </span>
              </div>
              <p className="mt-2 text-sm leading-snug text-foreground/85 group-hover:text-foreground">
                {v.title}
              </p>
            </button>
          </li>
        ))}
      </ul>

      <AnimatePresence>
        {active && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            role="dialog"
            aria-modal="true"
            aria-label={active.title}
            className="fixed inset-0 z-50 flex items-center justify-center bg-ink/95 p-3 md:p-8"
            onClick={() => setOpen(null)}
          >
            <button
              type="button"
              onClick={() => setOpen(null)}
              aria-label="Close video"
              className="absolute right-3 top-3 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-ink-foreground/20 bg-ink-foreground/10 text-ink-foreground hover:bg-ink-foreground/20"
            >
              <X size={20} />
            </button>
            {videos.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    step(-1);
                  }}
                  aria-label="Previous video"
                  className="absolute left-2 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-ink-foreground/20 bg-ink-foreground/10 text-ink-foreground hover:bg-ink-foreground/20 md:left-4"
                >
                  <ChevronLeft size={20} />
                </button>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    step(1);
                  }}
                  aria-label="Next video"
                  className="absolute right-2 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-ink-foreground/20 bg-ink-foreground/10 text-ink-foreground hover:bg-ink-foreground/20 md:right-4"
                >
                  <ChevronRight size={20} />
                </button>
              </>
            )}

            <div
              className="flex w-full max-w-4xl flex-col items-center gap-3"
              onClick={(e) => e.stopPropagation()}
            >
              <video
                key={active.src}
                ref={videoRef}
                src={active.src}
                poster={active.poster}
                controls
                autoPlay
                playsInline
                preload="auto"
                className="max-h-[78vh] w-auto max-w-full rounded-lg bg-ink"
              />
              <p className="px-12 text-center text-sm text-ink-foreground">
                {active.title}
                <span className="ml-2 font-mono text-xs text-ink-foreground/60">
                  {(open ?? 0) + 1} / {videos.length}
                </span>
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
