import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { useRegister } from "../context/RegisterContext";

export default function FinalCTA() {
  const { openRegister } = useRegister();

  return (
    <section className="final-cta">
      <div className="cta-beams" aria-hidden="true" />
      <div className="cta-pulse" aria-hidden="true" />
      <motion.h2
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      >
        THE STAGE IS WAITING.<br />
        <em>ARE YOU READY?</em>
      </motion.h2>
      <motion.button
        className="primary-btn cta-btn"
        onClick={() => openRegister()}
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.8, delay: 0.25 }}
      >
        Become part of AAKAR 2027 <ArrowUpRight size={18} />
      </motion.button>
    </section>
  );
}
