import { motion } from "framer-motion";

export function Reveal({ children, delay = 0, y = 34, className = "", once = true }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once, amount: 0.3 }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

export default function SectionHeading({ index, kicker, title, copy, right }) {
  return (
    <div className="section-heading">
      <Reveal>
        <div className="section-kicker">
          <span>{index}</span> {kicker}
        </div>
        <h2 dangerouslySetInnerHTML={{ __html: title }} />
      </Reveal>
      <Reveal delay={0.12} className="section-heading-side">
        {copy ? <p>{copy}</p> : null}
        {right}
      </Reveal>
    </div>
  );
}
