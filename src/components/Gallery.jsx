import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import { GALLERY_IMAGES } from "../data/gallery";
import SectionHeading from "./SectionHeading";

export default function Gallery() {
  const [activeIndex, setActiveIndex] = useState(null);
  const isOpen = activeIndex !== null;

  const step = useCallback(
    (dir) => setActiveIndex((i) => (i === null ? i : (i + dir + GALLERY_IMAGES.length) % GALLERY_IMAGES.length)),
    []
  );

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e) => {
      if (e.key === "Escape") setActiveIndex(null);
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [isOpen, step]);

  const active = isOpen ? GALLERY_IMAGES[activeIndex] : null;

  return (
    <section className="gallery-section section-pad" id="gallery">
      <SectionHeading
        index="05"
        kicker="PREVIOUS EDITIONS"
        title="MOMENTS THAT <em>LINGER.</em>"
        copy="Atmosphere, competition, performance and pure crowd energy — a cinematic look back at the festivals that built this one."
      />

      <div className="gallery-grid">
        {GALLERY_IMAGES.map((image, i) => (
          <motion.button
            className={`gallery-item gallery-${image.span}`}
            key={image.src}
            onClick={() => setActiveIndex(i)}
            aria-label={`Open image: ${image.alt}`}
            initial={{ opacity: 0, y: 44 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: (i % 3) * 0.08 }}
          >
            <img src={image.src} alt={image.alt} loading="lazy" />
            <span className="gallery-veil" aria-hidden="true" />
            <span className="gallery-expand"><Expand size={16} /></span>
          </motion.button>
        ))}
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveIndex(null)}
          >
            <button className="lightbox-close" onClick={() => setActiveIndex(null)} aria-label="Close gallery viewer">
              <X size={22} />
            </button>
            <button
              className="lightbox-nav lightbox-prev"
              onClick={(e) => { e.stopPropagation(); step(-1); }}
              aria-label="Previous image"
            >
              <ChevronLeft size={26} />
            </button>
            <motion.figure
              className="lightbox-figure"
              key={active.src}
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
            >
              <img src={active.src.replace(/\/\d+\/\d+\?/, "/1400/950?")} alt={active.alt} />
              <figcaption>
                <span>{active.alt}</span>
                <span className="lightbox-counter">{activeIndex + 1} / {GALLERY_IMAGES.length}</span>
              </figcaption>
            </motion.figure>
            <button
              className="lightbox-nav lightbox-next"
              onClick={(e) => { e.stopPropagation(); step(1); }}
              aria-label="Next image"
            >
              <ChevronRight size={26} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
