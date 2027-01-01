import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CalendarDays, MapPin } from "lucide-react";
import { SCHEDULE, SCHEDULE_DAYS } from "../data/schedule";
import SectionHeading from "./SectionHeading";

const CATEGORY_TONES = {
  Ceremony: "sch-ceremony",
  Technical: "sch-red",
  Creative: "sch-blue",
  Cultural: "sch-purple",
  Entertainment: "sch-pink",
};

export default function Schedule() {
  const [day, setDay] = useState("day1");
  const rows = SCHEDULE[day];

  return (
    <section className="schedule-section section-pad" id="schedule">
      <SectionHeading
        index="04"
        kicker="TWO DAYS · FULL POWER"
        title="THE FESTIVAL <em>SCHEDULE.</em>"
        right={
          <div className="schedule-date">
            <CalendarDays size={18} /> 21 — 22 MAY 2027
          </div>
        }
      />

      <div className="schedule-tabs" role="tablist" aria-label="Festival days">
        {SCHEDULE_DAYS.map((d) => (
          <button
            key={d.id}
            role="tab"
            aria-selected={day === d.id}
            className={`schedule-tab ${day === d.id ? "schedule-tab-active" : ""}`}
            onClick={() => setDay(d.id)}
          >
            <span>{d.label}</span>
            <small>{d.date}</small>
            {day === d.id && (
              <motion.span layoutId="schedule-tab-glow" className="schedule-tab-glow" transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }} />
            )}
          </button>
        ))}
      </div>

      <div className="schedule-list">
        <AnimatePresence mode="wait">
          <motion.div
            key={day}
            className="schedule-rows"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          >
            {rows.map((row, i) => (
              <motion.div
                className={`schedule-row ${CATEGORY_TONES[row.category] || "sch-red"}`}
                key={row.name}
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.45, delay: i * 0.06 }}
              >
                <span className="schedule-time">{row.time}</span>
                <span className="schedule-node" aria-hidden="true" />
                <div className="schedule-main">
                  <strong>{row.name}</strong>
                  <span className="schedule-place"><MapPin size={13} /> {row.venue}</span>
                </div>
                <span className="schedule-category">{row.category.toUpperCase()}</span>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>

      <p className="demo-note">Schedule shown is demo content — timings will be updated with the confirmed run sheet.</p>
    </section>
  );
}
