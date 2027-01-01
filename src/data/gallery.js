// Demo gallery imagery — royalty-free placeholders until official photographs arrive.

const img = (seed, w, h) => `https://picsum.photos/seed/${seed}/${w}/${h}?grayscale`;

export const GALLERY_IMAGES = [
  { src: img("aakar-crowd", 900, 1200), alt: "Festival crowd under neon stage lights", span: "tall" },
  { src: img("aakar-stage", 1200, 800), alt: "Main stage bathed in red and purple lighting", span: "wide" },
  { src: img("aakar-hackers", 800, 800), alt: "Participants deep in a hackathon sprint", span: "normal" },
  { src: img("aakar-dancestage", 900, 1100), alt: "Dancer mid-performance at the open air stage", span: "tall" },
  { src: img("aakar-lasers", 1000, 700), alt: "Laser beams cutting through Pro Night smoke", span: "wide" },
  { src: img("aakar-bots", 800, 800), alt: "Competition robots lined up before RoboWars", span: "normal" },
  { src: img("aakar-lawn", 900, 700), alt: "Audience gathered on the central lawn", span: "normal" },
  { src: img("aakar-lights", 800, 1000), alt: "Close-up of stage lighting rigs glowing red", span: "tall" },
  { src: img("aakar-finale2", 1200, 800), alt: "Fireworks and cheers at the closing ceremony", span: "wide" },
];
