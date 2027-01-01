import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, CalendarDays, Clock, MapPin, X } from "lucide-react";
import { useRegister } from "../context/RegisterContext";

export default function EventModal({ event, onClose }) {
  const { openRegister } = useRegister();

  useEffect(() => {
    if (!event) return;
    const onKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [event, onClose]);

  return (
    <AnimatePresence>
      {event && (
        <motion.div
          className="modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            className="event-modal"
            role="dialog"
            aria-modal="true"
            aria-label={`${event.name} details`}
            initial={{ opacity: 0, y: 60, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 40, scale: 0.97 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
          >
            <button className="modal-close" onClick={onClose} aria-label="Close event details">
              <X size={20} />
            </button>

            <div className="event-modal-media">
              <img src={event.image} alt={`${event.name} atmosphere`} loading="lazy" />
              <span className={`event-tag tone-${event.tone}`}>{event.category.toUpperCase()}</span>
            </div>

            <div className="event-modal-body">
              <span className="event-modal-number">EVENT {event.number}</span>
              <h3>{event.name}</h3>
              <div className="event-modal-meta">
                <span><CalendarDays size={14} /> {event.date}</span>
                <span><Clock size={14} /> {event.time}</span>
                <span><MapPin size={14} /> {event.venue}</span>
              </div>
              <p className="event-modal-desc">{event.details}</p>

              <div className="event-modal-rules">
                <span className="rules-title">RULES &amp; FORMAT</span>
                <ul>
                  {event.rules.map((rule) => (
                    <li key={rule}>{rule}</li>
                  ))}
                </ul>
              </div>

              <button className="primary-btn event-modal-cta" onClick={() => openRegister(event.name)}>
                Register for this event <ArrowUpRight size={17} />
              </button>
              <span className="demo-note">Demo registration — nothing is submitted to a server.</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
