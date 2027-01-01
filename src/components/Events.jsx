import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, CalendarDays, Clock, Sparkles } from "lucide-react";
import { EVENTS, EVENT_FILTERS } from "../data/events";
import SectionHeading from "./SectionHeading";
import EventModal from "./EventModal";

export default function Events() {
  const [filter, setFilter] = useState("All");
  const [selected, setSelected] = useState(null);

  const visible = useMemo(
    () => (filter === "All" ? EVENTS : EVENTS.filter((e) => e.category === filter)),
    [filter]
  );

  return (
    <section className="events-section section-pad" id="events">
      <SectionHeading
        index="03"
        kicker="THE LINEUP"
        title="FIND YOUR <em>BATTLEFIELD.</em>"
        copy="Eleven signature experiences across tech, culture, creativity and entertainment. Explore any event for rules, timings and venues."
        right={
          <div className="filter-row" role="group" aria-label="Filter events by category">
            {EVENT_FILTERS.map((f) => (
              <button
                key={f}
                className={`filter-chip ${filter === f ? "filter-chip-active" : ""}`}
                onClick={() => setFilter(f)}
              >
                {f}
              </button>
            ))}
          </div>
        }
      />

      <motion.div layout className="event-grid">
        <AnimatePresence mode="popLayout">
          {visible.map((event) => (
            <motion.article
              layout
              key={event.id}
              className={`event-card tone-${event.tone}`}
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            >
              <div
                className="event-card-hit"
                role="button"
                tabIndex={0}
                onClick={() => setSelected(event)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setSelected(event);
                  }
                }}
                aria-label={`Open details for ${event.name}`}
              >
                <div className="event-media">
                  <img src={event.image} alt={`${event.name} — ${event.description}`} loading="lazy" />
                  <span className="event-tag">{event.category.toUpperCase()}</span>
                  <Sparkles className="event-spark" size={22} aria-hidden="true" />
                </div>
                <div className="event-body">
                  <div className="event-meta-row">
                    <span><CalendarDays size={13} /> {event.date}</span>
                    <span><Clock size={13} /> {event.time}</span>
                  </div>
                  <h3>{event.name}</h3>
                  <p>{event.description}</p>
                  <span className="event-explore">
                    Explore details <ArrowUpRight size={15} />
                  </span>
                </div>
              </div>
            </motion.article>
          ))}
        </AnimatePresence>
      </motion.div>

      <EventModal event={selected} onClose={() => setSelected(null)} />
    </section>
  );
}
