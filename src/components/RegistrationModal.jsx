import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Check, Loader2, X } from "lucide-react";
import { EVENTS } from "../data/events";
import { useRegister } from "../context/RegisterContext";

const initialForm = { name: "", email: "", college: "", phone: "", event: "" };

function validate(form) {
  const errors = {};
  if (form.name.trim().length < 2) errors.name = "Please enter your full name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) errors.email = "Enter a valid email address.";
  if (form.college.trim().length < 2) errors.college = "Tell us where you're from.";
  if (!/^[+\d][\d\s-]{7,14}$/.test(form.phone.trim())) errors.phone = "Enter a valid phone number.";
  if (!form.event) errors.event = "Pick the event you're most excited about.";
  return errors;
}

export default function RegistrationModal() {
  const { open, closeRegister, presetEvent } = useRegister();
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | sending | done

  useEffect(() => {
    if (open) {
      setStatus("idle");
      setErrors({});
      setForm((f) => ({ ...initialForm, event: presetEvent || f.event }));
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [open, presetEvent]);

  useEffect(() => {
    const onKey = (e) => open && e.key === "Escape" && closeRegister();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, closeRegister]);

  const set = (field) => (e) => {
    setForm((f) => ({ ...f, [field]: e.target.value }));
    setErrors((err) => ({ ...err, [field]: undefined }));
  };

  const submit = (e) => {
    e.preventDefault();
    const errs = validate(form);
    if (Object.keys(errs).length) {
      setErrors(errs);
      return;
    }
    setStatus("sending");
    // Front-end demonstration only — no data leaves the browser.
    setTimeout(() => setStatus("done"), 1400);
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={closeRegister}
        >
          <motion.div
            className="register-modal"
            role="dialog"
            aria-modal="true"
            aria-label="Register for AAKAR 2027"
            initial={{ opacity: 0, y: 56, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 40, scale: 0.97 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
          >
            <button className="modal-close" onClick={closeRegister} aria-label="Close registration">
              <X size={20} />
            </button>

            {status !== "done" ? (
              <>
                <span className="section-kicker modal-kicker"><span>✳</span> GET IN THE ROOM</span>
                <h2 dangerouslySetInnerHTML={{ __html: "REGISTER FOR<br /><em>AAKAR 2027.</em>" }} />
                <p className="modal-desc">
                  This is a front-end demonstration — your details stay in this browser and are never sent anywhere.
                </p>

                <form onSubmit={submit} noValidate>
                  <label className={`full-width${errors.name ? " field-error" : ""}`}>
                    Full name
                    <input value={form.name} onChange={set("name")} placeholder="Your full name" autoComplete="name" />
                    {errors.name && <span className="field-message">{errors.name}</span>}
                  </label>

                  <label className={errors.email ? "field-error" : ""}>
                    Email address
                    <input type="email" value={form.email} onChange={set("email")} placeholder="you@example.com" autoComplete="email" />
                    {errors.email && <span className="field-message">{errors.email}</span>}
                  </label>

                  <label className={errors.college ? "field-error" : ""}>
                    College
                    <input value={form.college} onChange={set("college")} placeholder="Your college or organisation" />
                    {errors.college && <span className="field-message">{errors.college}</span>}
                  </label>

                  <label className={`full-width${errors.phone ? " field-error" : ""}`}>
                    Phone number
                    <input type="tel" value={form.phone} onChange={set("phone")} placeholder="+91 98765 43210" autoComplete="tel" />
                    {errors.phone && <span className="field-message">{errors.phone}</span>}
                  </label>

                  <label className={`full-width${errors.event ? " field-error" : ""}`}>
                    Interested event
                    <select value={form.event} onChange={set("event")}>
                      <option value="">Choose an event…</option>
                      {EVENTS.map((ev) => (
                        <option key={ev.id} value={ev.name}>{ev.name}</option>
                      ))}
                      <option value="Full Festival Pass">Full Festival Pass</option>
                    </select>
                    {errors.event && <span className="field-message">{errors.event}</span>}
                  </label>

                  <button className="primary-btn form-submit" type="submit" disabled={status === "sending"}>
                    {status === "sending" ? (
                      <><Loader2 className="spin" size={17} /> Processing demo…</>
                    ) : (
                      <>Submit demo registration <ArrowUpRight size={17} /></>
                    )}
                  </button>
                </form>
              </>
            ) : (
              <div className="success-state">
                <motion.span
                  className="success-icon"
                  initial={{ scale: 0, rotate: -30 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ type: "spring", stiffness: 260, damping: 16 }}
                >
                  <Check size={26} />
                </motion.span>
                <h2 dangerouslySetInnerHTML={{ __html: "YOU'RE SET FOR<br /><em>THE ARENA.</em>" }} />
                <p>
                  Demo registration complete — nothing was saved or sent to a server. Connect a form service later to
                  collect real registrations.
                </p>
                <button className="primary-btn" onClick={closeRegister}>Back to the festival</button>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
