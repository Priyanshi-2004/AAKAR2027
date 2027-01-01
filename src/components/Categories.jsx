import { motion } from "framer-motion";
import { ArrowUpRight, Bot, Brush, Music4, Rocket } from "lucide-react";
import SectionHeading from "./SectionHeading";

const CATEGORIES = [
  {
    name: "Tech Arena",
    icon: Bot,
    kicker: "01 / TECH",
    copy: "Coding, hackathons, AI, robotics and technical competitions built for people who think in systems.",
    href: "#events",
    tone: "cat-red",
  },
  {
    name: "Creative Arena",
    icon: Brush,
    kicker: "02 / CREATIVE",
    copy: "Design, photography, innovation and creative challenges for minds that see the world differently.",
    href: "#events",
    tone: "cat-blue",
  },
  {
    name: "Culture Arena",
    icon: Music4,
    kicker: "03 / CULTURE",
    copy: "Dance, music, performances and artistic competitions that turn the campus into a live stage.",
    href: "#events",
    tone: "cat-purple",
  },
  {
    name: "Pro Night",
    icon: Rocket,
    kicker: "04 / PRO NIGHT",
    copy: "Live entertainment, DJ performances and the festival night that everyone talks about all year.",
    href: "#schedule",
    tone: "cat-pink",
  },
];

export default function Categories() {
  return (
    <section className="categories-section section-pad" id="arenas">
      <SectionHeading
        index="02"
        kicker="CHOOSE YOUR ARENA"
        title="FOUR WORLDS.<br />ONE <em>FESTIVAL.</em>"
        copy="Every kind of energy has a home here. Pick an arena and dive into the experiences waiting inside it."
      />

      <div className="categories-grid">
        {CATEGORIES.map((cat, i) => {
          const Icon = cat.icon;
          return (
            <motion.article
              className={`category-card ${cat.tone}`}
              key={cat.name}
              initial={{ opacity: 0, y: 48 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.7, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="category-art" aria-hidden="true">
                <span className="category-ring" />
                <span className="category-grid-lines" />
                <Icon className="category-icon" size={44} strokeWidth={1.2} />
              </div>
              <div className="category-body">
                <span className="category-kicker">{cat.kicker}</span>
                <h3>{cat.name}</h3>
                <p>{cat.copy}</p>
                <a className="category-link" href={cat.href}>
                  Explore <ArrowUpRight size={16} />
                </a>
              </div>
              <span className="category-glow" aria-hidden="true" />
            </motion.article>
          );
        })}
      </div>
    </section>
  );
}
