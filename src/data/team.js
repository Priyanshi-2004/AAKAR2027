// Demo team roster — names and photographs are placeholders to be replaced.

const avatar = (seed) => `https://picsum.photos/seed/${seed}/400/480?grayscale`;

export const TEAM_GROUPS = [
  {
    team: "Organising Committee",
    blurb: "The strategists steering the entire festival.",
    members: [
      { name: "Aarav Mehta", role: "Festival Convenor", seed: avatar("lead-1") },
      { name: "Sanya Kapoor", role: "Co-Convenor", seed: avatar("lead-2") },
    ],
  },
  {
    team: "Technical Team",
    blurb: "Hackathons, robotics and everything that beeps.",
    members: [
      { name: "Rohan Iyer", role: "Technical Head", seed: avatar("tech-1") },
      { name: "Ishita Rao", role: "Robotics Lead", seed: avatar("tech-2") },
    ],
  },
  {
    team: "Creative Team",
    blurb: "Design, media and the festival's visual identity.",
    members: [
      { name: "Kabir Shah", role: "Creative Director", seed: avatar("art-1") },
      { name: "Meera Nair", role: "Media Lead", seed: avatar("art-2") },
    ],
  },
  {
    team: "Marketing Team",
    blurb: "Storytelling that fills every seat in the arena.",
    members: [
      { name: "Dev Anand", role: "Marketing Head", seed: avatar("mkt-1") },
      { name: "Tara Bose", role: "Partnerships Lead", seed: avatar("mkt-2") },
    ],
  },
  {
    team: "Event Management",
    blurb: "Stages, schedules and split-second logistics.",
    members: [
      { name: "Nikhil Verma", role: "Operations Head", seed: avatar("ops-1") },
      { name: "Ananya Joshi", role: "Hospitality Lead", seed: avatar("ops-2") },
    ],
  },
];
