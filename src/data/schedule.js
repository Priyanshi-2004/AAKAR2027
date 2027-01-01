// Demo two-day schedule — replace with confirmed timings closer to the festival.

export const SCHEDULE = {
  day1: [
    { time: "09:00 AM", name: "Gates Open & Registration Desk", venue: "Main Entrance", category: "Ceremony" },
    { time: "10:00 AM", name: "Opening Ceremony", venue: "Main Arena", category: "Ceremony" },
    { time: "10:30 AM", name: "Code // Decode — Round 1", venue: "Innovation Lab", category: "Technical" },
    { time: "11:30 AM", name: "Hack The Future Kickoff", venue: "Innovation Lab", category: "Technical" },
    { time: "01:30 PM", name: "Innovation Street — Expo Walk", venue: "Central Lawn", category: "Creative" },
    { time: "02:00 PM", name: "RoboWars — Qualifiers", venue: "Tech Arena", category: "Technical" },
    { time: "04:30 PM", name: "Neon Feet — Dance Battle", venue: "Open Air Stage", category: "Cultural" },
    { time: "07:00 PM", name: "Pro Night — Headline Set", venue: "Open Air Stage", category: "Entertainment" },
  ],
  day2: [
    { time: "09:30 AM", name: "AI Arena — Model Showdown", venue: "Tech Zone", category: "Technical" },
    { time: "11:00 AM", name: "Design District — Live Brief", venue: "Creative Hub", category: "Creative" },
    { time: "01:00 PM", name: "Shutter Speed — Frames Due", venue: "Campus Wide", category: "Creative" },
    { time: "02:30 PM", name: "Voice Of AAKAR — Finals", venue: "Main Auditorium", category: "Cultural" },
    { time: "03:00 PM", name: "Invention Lab — Pitch Stage", venue: "Creative Hub", category: "Creative" },
    { time: "04:30 PM", name: "Street Food & Art Bazaar", venue: "Central Lawn", category: "Entertainment" },
    { time: "05:30 PM", name: "Grand Finale & Prize Night", venue: "Main Arena", category: "Entertainment" },
  ],
};

export const SCHEDULE_DAYS = [
  { id: "day1", label: "DAY 01", date: "21 MAY 2027" },
  { id: "day2", label: "DAY 02", date: "22 MAY 2027" },
];
