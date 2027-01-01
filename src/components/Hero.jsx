import { useRef } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "framer-motion";
import { ArrowDown, ArrowUpRight, CalendarDays, MapPin } from "lucide-react";
import { useRegister } from "../context/RegisterContext";

const TITLE = "AAKAR".split("");

export default function Hero({ start }) {
  const { openRegister } = useRegister();
  const reduced = useReducedMotion();
  const stage = useRef(null);

  // Subtle mouse parallax — disabled for reduced-motion users.
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 60, damping: 20 });
  const sy = useSpring(my, { stiffness: 60, damping: 20 });
  const layerFarX = useTransform(sx, [-1, 1], [-16, 16]);
  const layerFarY = useTransform(sy, [-1, 1], [-8, 8]);
  const layerMidX = useTransform(sx, [-1, 1], [24, -24]);
  const layerMidY = useTransform(sy, [-1, 1], [10, -10]);
  const layerNearX = useTransform(sx, [-1, 1], [-42, 42]);
  const layerNearY = useTransform(sy, [-1, 1], [-14, 14]);

  const onMouseMove = (e) => {
    if (reduced || !stage.current) return;
    const rect = stage.current.getBoundingClientRect();
    mx.set(((e.clientX - rect.left) / rect.width) * 2 - 1);
    my.set(((e.clientY - rect.top) / rect.height) * 2 - 1);
  };

  const container = {
    hidden: {},
    show: { transition: { staggerChildren: 0.055, delayChildren: 0.15 } },
  };
  const letter = {
    hidden: { opacity: 0, y: 90, rotateX: -70, filter: "blur(10px)" },
    show: {
      opacity: 1,
      y: 0,
      rotateX: 0,
      filter: "blur(0px)",
      transition: { duration: 0.85, ease: [0.22, 1, 0.36, 1] },
    },
  };
  const fade = (delay) => ({
    initial: { opacity: 0, y: 26 },
    animate: start ? { opacity: 1, y: 0 } : { opacity: 0, y: 26 },
    transition: { duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] },
  });

  return (
    <section className="hero" id="home" ref={stage} onMouseMove={onMouseMove}>
      {/* layered background stack */}
      <div className="hero-sky" aria-hidden="true" />
      <motion.div className="hero-rays" style={{ x: layerFarX, y: layerFarY }} aria-hidden="true" />
      <div className="hero-smoke smoke-a" aria-hidden="true" />
      <div className="hero-smoke smoke-b" aria-hidden="true" />
      <motion.div className="hero-floor" style={{ x: layerMidX }} aria-hidden="true" />
      <motion.div className="portal portal-left" style={{ x: layerFarX }} aria-hidden="true">
        <span className="portal-glow" />
        <span className="portal-rune portal-rune-a" />
        <span className="portal-rune portal-rune-b" />
      </motion.div>
      <motion.div className="portal portal-right" style={{ x: layerFarX }} aria-hidden="true">
        <span className="portal-glow" />
        <span className="portal-rune portal-rune-a" />
        <span className="portal-rune portal-rune-b" />
      </motion.div>
      <div className="hero-vignette" aria-hidden="true" />

      {/* hooded futuristic character, centre-right */}
      <div className="hero-figure" aria-hidden="true">
        <motion.div
          style={{ x: layerNearX, y: layerNearY }}
          initial={{ opacity: 0, y: 60 }}
          animate={start ? { opacity: 1, y: 0 } : { opacity: 0, y: 60 }}
          transition={{ duration: 1.4, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="figure-float">
          <div className="figure-aura" />
          <div className="hoodie">
            <div className="hood" />
            <div className="face" />
            <div className="face-visor" />
            <div className="body" />
            <div className="hood-fold fold-one" />
            <div className="hood-fold fold-two" />
            <div className="figure-cape" />
          </div>
          <div className="figure-shadow" />
          </div>
        </motion.div>
      </div>

      <div className="hero-content">
        <motion.p className="eyebrow" {...fade(0.1)}>
          <span className="live-dot" /> THE ANNUAL FESTIVAL OF TECHNOLOGY, CREATIVITY &amp; CULTURE
        </motion.p>

        <motion.h1 className="hero-title" variants={container} initial="hidden" animate={start ? "show" : "hidden"}>
          <span className="hero-word">
            {TITLE.map((ch, i) => (
              <motion.span key={i} variants={letter}>
                {ch}
              </motion.span>
            ))}
          </span>
          <motion.span className="hero-year" variants={letter}>
            2027
          </motion.span>
        </motion.h1>

        <motion.p className="hero-subtitle" {...fade(0.9)}>
          BRAINS. <em>GUTS.</em> GLORY.
        </motion.p>

        <motion.div className="hero-meta" {...fade(1.0)}>
          <span><CalendarDays size={15} /> 21 — 22 MAY 2027</span>
          <span className="hero-meta-dot" />
          <span><MapPin size={15} /> FESTIVAL GROUNDS · MAIN CAMPUS</span>
        </motion.div>

        <motion.div className="hero-actions" {...fade(1.1)}>
          <a className="primary-btn" href="#events">
            Explore the festival <ArrowDown size={17} />
          </a>
          <button className="ghost-btn" onClick={() => openRegister()}>
            Register now <ArrowUpRight size={17} />
          </button>
        </motion.div>
      </div>

      <motion.div className="hero-side-note" {...fade(1.3)} aria-hidden="true">
        CREATE · COMPETE · CELEBRATE
      </motion.div>

      <motion.a className="scroll-cue" href="#about" {...fade(1.4)}>
        SCROLL TO DISCOVER
        <span className="scroll-cue-line" />
        <span className="scroll-cue-dot" />
      </motion.a>
    </section>
  );
}
