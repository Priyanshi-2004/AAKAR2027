import { motion } from "framer-motion";
import { Linkedin, Twitter } from "lucide-react";
import { TEAM_GROUPS } from "../data/team";
import SectionHeading from "./SectionHeading";

export default function Team() {
  return (
    <section className="team-section section-pad" id="team">
      <SectionHeading
        index="06"
        kicker="THE CREW"
        title="THE MINDS BEHIND<br />THE <em>MAGIC.</em>"
        copy="Five crews, one obsession: building a festival that feels bigger than the campus it lives on."
      />

      {TEAM_GROUPS.map((group, gi) => (
        <div className="team-group" key={group.team}>
          <motion.div
            className="team-group-head"
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ duration: 0.55 }}
          >
            <span className="team-group-index">0{gi + 1}</span>
            <div>
              <h3>{group.team}</h3>
              <p>{group.blurb}</p>
            </div>
          </motion.div>

          <div className="team-cards">
            {group.members.map((member, mi) => (
              <motion.article
                className="team-card"
                key={member.name}
                initial={{ opacity: 0, y: 36 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.6, delay: mi * 0.1 }}
              >
                <div className="team-photo">
                  <img src={member.seed} alt={`${member.name}, ${member.role}`} loading="lazy" />
                  <span className="team-photo-veil" aria-hidden="true" />
                </div>
                <div className="team-info">
                  <h4>{member.name}</h4>
                  <span>{member.role}</span>
                  <div className="team-socials">
                    <a href="#team" aria-label={`${member.name} on LinkedIn`}><Linkedin size={15} /></a>
                    <a href="#team" aria-label={`${member.name} on X`}><Twitter size={15} /></a>
                  </div>
                </div>
                <span className="team-card-line" aria-hidden="true" />
              </motion.article>
            ))}
          </div>
        </div>
      ))}

      <p className="demo-note">Names and photographs are demo placeholders — update them with the real crew.</p>
    </section>
  );
}
