import { useCallback, useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, X, ZoomIn } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface ImageCarouselProps {
  images: { src: string; label: string }[];
}

const ImageCarousel = ({ images }: ImageCarouselProps) => {
  const [current, setCurrent] = useState(0);
  const [lightbox, setLightbox] = useState(false);

  const prev = useCallback(
    () => setCurrent((c) => (c === 0 ? images.length - 1 : c - 1)),
    [images.length],
  );
  const next = useCallback(
    () => setCurrent((c) => (c === images.length - 1 ? 0 : c + 1)),
    [images.length],
  );

  useEffect(() => {
    if (!lightbox) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightbox(false);
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [lightbox, prev, next]);

  // Preload neighbours so switching is instant
  useEffect(() => {
    if (images.length < 2) return;
    [current + 1, current - 1 + images.length].forEach((i) => {
      const img = new Image();
      const next = images[i % images.length];
      if (next) img.src = next.src;
    });
  }, [current, images]);

  const active = images[Math.min(current, images.length - 1)];
  if (!active) return null;

  return (
    <>
      <div className="space-y-2 md:space-y-3">
        {/* Main image */}
        <div
          className="group relative aspect-[16/10] w-full cursor-zoom-in overflow-hidden rounded-2xl border border-border bg-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          role="button"
          tabIndex={0}
          aria-label={`Expand image: ${active.label}`}
          onClick={() => setLightbox(true)}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              setLightbox(true);
            }
            if (e.key === "ArrowLeft") prev();
            if (e.key === "ArrowRight") next();
          }}
        >
          <AnimatePresence initial={false}>
            <motion.img
              key={current}
              src={active.src}
              alt={active.label}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.35, ease: "easeInOut" }}
              decoding="async"
              className="absolute inset-0 w-full h-full object-contain"
            />
          </AnimatePresence>

          {/* Zoom hint */}
          <div className="absolute top-3 right-3 w-8 h-8 rounded-full bg-ink/60 border border-ink-foreground/20 flex items-center justify-center text-ink-foreground opacity-0 group-hover:opacity-100 transition-opacity">
            <ZoomIn size={15} />
          </div>

          {/* Bottom gradient + labels */}
          <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-ink/80 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 px-3 md:px-4 py-2.5 md:py-3 flex items-end justify-between gap-2">
            <span className="text-xs md:text-sm font-mono text-ink-foreground leading-tight max-w-[75%] drop-shadow">
              {active.label}
            </span>
            <span className="text-[10px] md:text-xs font-mono text-ink-foreground/70 bg-ink/50 px-1.5 md:px-2 py-0.5 rounded shrink-0">
              {current + 1} / {images.length}
            </span>
          </div>

          {/* Nav arrows */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              prev();
            }}
            aria-label="Previous image"
            className="absolute left-2 top-1/2 -translate-y-1/2 w-8 h-8 md:w-9 md:h-9 rounded-full bg-ink/60 border border-ink-foreground/20 flex items-center justify-center text-ink-foreground opacity-80 md:opacity-0 md:group-hover:opacity-100 transition-opacity hover:bg-ink/80 active:scale-95"
          >
            <ChevronLeft size={16} />
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              next();
            }}
            aria-label="Next image"
            className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 md:w-9 md:h-9 rounded-full bg-ink/60 border border-ink-foreground/20 flex items-center justify-center text-ink-foreground opacity-80 md:opacity-0 md:group-hover:opacity-100 transition-opacity hover:bg-ink/80 active:scale-95"
          >
            <ChevronRight size={16} />
          </button>
        </div>

        {/* Thumbnail strip */}
        {images.length > 1 && (
          <div className="flex gap-1.5 md:gap-2 overflow-x-auto pb-1 scrollbar-hide">
            {images.map((img, i) => (
              <button
                key={i}
                onClick={() => setCurrent(i)}
                className={`relative flex-shrink-0 w-12 h-9 md:w-16 md:h-12 rounded overflow-hidden border-2 transition-all duration-200 ${
                  i === current ? "border-primary " : "border-border opacity-50 hover:opacity-80"
                }`}
              >
                <img
                  src={img.src}
                  alt={img.label}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover"
                />
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            role="dialog"
            aria-modal="true"
            aria-label="Field log image viewer"
            className="fixed inset-0 z-50 flex items-center justify-center bg-ink/95 p-3 md:p-4"
            onClick={() => setLightbox(false)}
          >
            {/* Close */}
            <button
              onClick={() => setLightbox(false)}
              aria-label="Close image viewer"
              className="absolute top-3 right-3 md:top-4 md:right-4 w-10 h-10 rounded-full bg-ink-foreground/10 border border-ink-foreground/20 flex items-center justify-center text-ink-foreground hover:bg-ink-foreground/20 transition-colors z-10"
            >
              <X size={20} />
            </button>

            {/* Prev */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                prev();
              }}
              aria-label="Previous image"
              className="absolute left-2 md:left-4 top-1/2 -translate-y-1/2 w-10 h-10 md:w-11 md:h-11 rounded-full bg-ink-foreground/10 border border-ink-foreground/20 flex items-center justify-center text-ink-foreground hover:bg-ink-foreground/20 transition-colors z-10"
            >
              <ChevronLeft size={20} />
            </button>

            {/* Image */}
            <motion.div
              className="relative max-w-5xl w-full flex flex-col items-center gap-3 md:gap-4 cursor-zoom-out"
              onClick={() => setLightbox(false)}
            >
              <AnimatePresence mode="wait">
                <motion.img
                  key={current}
                  src={active.src}
                  alt={active.label}
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.25 }}
                  className="max-h-[75vh] md:max-h-[80vh] w-full object-contain rounded-sm"
                />
              </AnimatePresence>
              <div className="text-center px-4">
                <p className="font-mono text-xs md:text-sm text-ink-foreground">{active.label}</p>
                <p className="font-mono text-[10px] md:text-xs text-ink-foreground/50 mt-1">
                  {current + 1} / {images.length}
                </p>
              </div>
            </motion.div>

            {/* Next */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                next();
              }}
              aria-label="Next image"
              className="absolute right-2 md:right-4 top-1/2 -translate-y-1/2 w-10 h-10 md:w-11 md:h-11 rounded-full bg-ink-foreground/10 border border-ink-foreground/20 flex items-center justify-center text-ink-foreground hover:bg-ink-foreground/20 transition-colors z-10"
            >
              <ChevronRight size={20} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default ImageCarousel;
