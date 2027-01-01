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

      {SPONSOR_TIERS.map((tier) => (
        <div className="sponsor-block" key={tier.tier}>
          <span className="sponsor-tier-label">{tier.tier}</span>
          <div className={`sponsor-logos tier-${tier.tier.toLowerCase().replace(/ /g, "-")}`}>
            {[...tier.logos, ...tier.logos].map((logo, i) => (
              <span className="sponsor-logo" key={`${logo}-${i}`} aria-hidden={i >= tier.logos.length}>
                {logo}
              </span>
            ))}
          </div>
        </div>
      ))}
    </section>
  );
}
