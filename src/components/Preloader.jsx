import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import AakarLogo from "./AakarLogo";

const PHRASES = ["INITIALISING PORTALS", "CALIBRATING NEON GRID", "ENTERING AAKAR 2027"];

export default function Preloader({ onComplete }) {
  const [progress, setProgress] = useState(0);
  const done = useRef(false);

  useEffect(() => {
    let frame;
    const finish = () => {
      if (done.current) return;
      done.current = true;
      setProgress(100);
      const el = document.querySelector(".preloader");
      if (el) el.classList.add("preloader-leaving");
      setTimeout(onComplete, 650);
    };

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      finish();
      return;
    }

    // Safety net: never block longer than 5 seconds in case rAF is throttled
    const safetyTimer = setTimeout(finish, 5000);

    const start = performance.now();
    const duration = 2400;
    const tick = (now) => {
      const pct = Math.min(1, (now - start) / duration);
      setProgress(Math.round(100 * (1 - Math.pow(1 - pct, 3))));
      if (pct < 1) frame = requestAnimationFrame(tick);
      else finish();
    };
    frame = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(frame);
      clearTimeout(safetyTimer);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const phrase = PHRASES[Math.min(PHRASES.length - 1, Math.floor((progress / 100) * PHRASES.length))];

  return (
    <motion.div className="preloader" initial={{ opacity: 1 }}>
      <div className="preloader-core">
        <motion.span
          className="preloader-mark"
          initial={{ opacity: 0, scale: 0.6 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <AakarLogo size={52} />
        </motion.span>
        <div className="preloader-word">AAKAR</div>
        <div className="preloader-bar" aria-hidden="true">
          <span style={{ width: `${progress}%` }} />
        </div>
        <div className="preloader-meta">
          <span>{phrase}</span>
          <span>{progress}%</span>
        </div>
      </div>
      <button className="preloader-skip" onClick={() => {
        if (done.current) return;
        done.current = true;
        setProgress(100);
        const el = document.querySelector(".preloader");
        if (el) el.classList.add("preloader-leaving");
        setTimeout(onComplete, 300);
      }}>
        SKIP INTRO →
      </button>
    </motion.div>
  );
}
