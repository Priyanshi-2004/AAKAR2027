import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import SectionHeading, { Reveal } from "./SectionHeading";

function Counter({ value, suffix = "", duration = 1600 }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let frame;
    const start = performance.now();
    const tick = (now) => {
      const t = Math.min(1, (now - start) / duration);
      setDisplay(Math.round(value * (1 - Math.pow(1 - t, 3))));
      if (t < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [inView, value, duration]);

  return (
    <strong ref={ref}>
      {display}
      {suffix && <span>{suffix}</span>}
    </strong>
  );
}

const STATS = [
  { value: 2, pad: 2, label: "Days of non-stop energy", suffix: "" },
  { value: 20, label: "Events & experiences", suffix: "+" },
  { value: 1000, label: "Participants in one arena", suffix: "+" },
  { value: null, label: "Unlimited possibilities", suffix: "", infinity: true },
];

const TIMELINE = [
  { year: "2019", text: "A single-day tech symposium born in a lecture hall." },
  { year: "2022", text: "Culture joins technology — the first Pro Night lights up." },
  { year: "2025", text: "Over a thousand participants. The festival outgrows its campus roads." },
  { year: "2027", text: "A full two-day dimension of brains, guts and glory." },
];

export default function About() {
  return (
    <section className="about-section section-pad" id="about">
      <div className="section-index-watermark" aria-hidden="true">2027</div>
      <SectionHeading
        index="01"
        kicker="THE STORY"
        title="NOT JUST AN EVENT.<br />IT'S AN <em>EXPERIENCE.</em>"
        copy="AAKAR began as a small gathering of builders and dreamers. Eight editions later it has become a two-day dimension where technology, creativity and culture collide under one neon sky."
      />

      <div className="about-layout">
        <Reveal className="about-visual">
          <div className="about-frame">
            <img
              src="https://picsum.photos/seed/aakar-about/900/1100?grayscale"
              alt="Silhouetted crowd moving through the neon-lit festival grounds"
              loading="lazy"
            />
            <div className="about-frame-scan" aria-hidden="true" />
            <div className="about-frame-tag">
              <span className="live-dot" /> AAKAR 2025 · HIGHLIGHT REEL
            </div>
          </div>
          <div className="about-visual-note">
            <p>Every edition is rebuilt from scratch — new arenas, new stages, new stories.</p>
            <a href="#gallery" className="under-link">
              See the gallery <ArrowUpRight size={16} />
            </a>
          </div>
        </Reveal>

        <div className="about-copy">
          <Reveal delay={0.1}>
            <p className="about-lede">
              For two days the campus transforms. Lecture halls become arenas, the central lawn becomes a stage, and
              a thousand curious minds arrive with one purpose: to build something worth remembering.
            </p>
            <p>
              Compete in hackathons and robo-battles, design under pressure, dance under lasers, and close the night
              with a headline set that echoes long after the lights die. AAKAR is where the bold come to be found.
            </p>
          </Reveal>

          <div className="about-stats">
            {STATS.map((s) => (
              <Reveal key={s.label} delay={0.08} className="stat-cell">
                {s.infinity ? (
                  <strong className="stat-infinity">∞</strong>
                ) : (
                  <Counter value={s.value} suffix={s.suffix} />
                )}
                <span>{s.label}</span>
              </Reveal>
            ))}
          </div>

          <div className="about-timeline" aria-label="Festival timeline">
            <div className="timeline-rail" aria-hidden="true">
              <motion.span
                className="timeline-progress"
                initial={{ scaleY: 0 }}
                whileInView={{ scaleY: 1 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
              />
            </div>
            {TIMELINE.map((item, i) => (
              <motion.div
                className="timeline-item"
                key={item.year}
                initial={{ opacity: 0, x: 28 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.6 }}
                transition={{ duration: 0.6, delay: i * 0.12 }}
              >
                <span className="timeline-dot" aria-hidden="true" />
                <span className="timeline-year">{item.year}</span>
                <p>{item.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
