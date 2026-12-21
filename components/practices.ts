export type Practice = {
  id: string;
  number: string;
  name: string;
  kicker: string;
  tagline: string;
  description: string;
  tags: string[];
};

// Copy taken from the "What we build" section of nexlevr.app.
export const practices: Practice[] = [
  {
    id: "automate",
    number: "01",
    name: "Automate",
    kicker: "AI agents and automation",
    tagline: "Your business, running on autopilot.",
    description:
      "AI agents and automated workflows that handle sales, support and operations around the clock, so your team scales output without scaling headcount.",
    tags: ["AI agents", "Workflow automation", "AI copilots"],
  },
  {
    id: "elevate",
    number: "02",
    name: "Elevate",
    kicker: "AI-powered brands and digital experiences",
    tagline: "Brands customers can't scroll past.",
    description:
      "Identity, websites and launch films made faster and sharper with AI, crafted to win trust in seconds and convert attention into customers.",
    tags: ["Brand identity", "High-converting websites", "AI visuals"],
  },
  {
    id: "amplify",
    number: "03",
    name: "Amplify",
    kicker: "AI marketing and growth",
    tagline: "Growth that compounds.",
    description:
      "AI content engines, targeted campaigns and data-driven funnels that put your brand in front of the right buyers and turn reach into revenue.",
    tags: ["AI content engines", "Performance campaigns", "Revenue funnels"],
  },
  {
    id: "build",
    number: "04",
    name: "Build",
    kicker: "Custom AI products and systems",
    tagline: "Your own AI, built on your data.",
    description:
      "Custom AI platforms, intelligent dashboards and AI-native products engineered around your data, giving you an edge competitors can't copy.",
    tags: ["Custom AI platforms", "Intelligent dashboards", "AI strategy"],
  },
];
