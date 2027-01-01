import { SPONSOR_TIERS } from "../data/sponsors";
import SectionHeading from "./SectionHeading";

export default function Sponsors() {
  return (
    <section className="sponsors-section section-pad" id="sponsors">
      <SectionHeading
        index="07"
        kicker="BACKED BY THE BOLD"
        title="OUR <em>PARTNERS.</em>"
        copy="AAKAR runs on the ambition of its partners. Placeholder logos shown — official partners will be revealed soon."
      />

      {SPONSOR_TIERS.map((tier) => {
        // Build CSS-safe tier class: "Title Sponsor" → "tier-title-sponsor"
        const tierClass = `tier-${tier.tier.toLowerCase().replace(/ /g, "-")}`;
        return (
          <div className={`sponsor-block ${tierClass}`} key={tier.tier}>
            <span className="sponsor-tier-label">{tier.tier}</span>
            {/* Duplicate logos for seamless marquee loop */}
            <div
              className="sponsor-logos"
              aria-label={`${tier.tier} logos`}
            >
              {[...tier.logos, ...tier.logos].map((logo, i) => (
                <span
                  className="sponsor-logo"
                  key={`${logo}-${i}`}
                  aria-hidden={i >= tier.logos.length ? "true" : undefined}
                >
                  {logo}
                </span>
              ))}
            </div>
          </div>
        );
      })}
    </section>
  );
}
