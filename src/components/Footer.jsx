import { Instagram, Linkedin, Mail, MapPin, Phone, Twitter, Youtube } from "lucide-react";
import AakarLogo from "./AakarLogo";

const NAV = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Events", href: "#events" },
  { label: "Schedule", href: "#schedule" },
  { label: "Gallery", href: "#gallery" },
  { label: "Team", href: "#team" },
];

const SOCIALS = [
  { icon: Instagram, label: "Instagram" },
  { icon: Twitter, label: "X (Twitter)" },
  { icon: Linkedin, label: "LinkedIn" },
  { icon: Youtube, label: "YouTube" },
];

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-top">
        <a className="brand" href="#home">
          <AakarLogo size={44} className="brand-svg" />
          <span className="brand-copy">
            <b>AAKAR</b>
            <small>THE FESTIVAL OF TECHNOLOGY, CREATIVITY &amp; CULTURE</small>
          </span>
        </a>

        <nav className="footer-nav" aria-label="Footer">
          {NAV.map((link) => (
            <a key={link.href} href={link.href}>{link.label}</a>
          ))}
        </nav>

        <div className="footer-contact">
          <span><Phone size={14} /> +91 00000 00000</span>
          <span><Mail size={14} /> hello@aakar2027.example</span>
          <span><MapPin size={14} /> Festival Grounds, Main Campus, India</span>
        </div>
      </div>

      <div className="footer-bottom">
        <span className="footer-note">21 — 22 MAY 2027 · BRAINS. GUTS. GLORY.</span>
        <div className="socials">
          {SOCIALS.map((s) => {
            const Icon = s.icon;
            return (
              <a key={s.label} href="#home" aria-label={`AAKAR on ${s.label}`}>
                <Icon size={17} />
              </a>
            );
          })}
        </div>
        <span className="footer-copy">© 2027 AAKAR · A demo festival website. All rights reserved.</span>
      </div>
    </footer>
  );
}
