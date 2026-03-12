export type NavLink = {
  href: string;
  label: string;
};

export type StarterPrompt = {
  label: string;
  prompt: string;
};

export const navLinks: NavLink[] = [
  { href: "/", label: "Home" },
  { href: "/dashboard", label: "Dashboard" },
  { href: "/opportunities", label: "Explore" },
  { href: "/tracker", label: "Tracker" },
  { href: "/coach", label: "Coach" },
];

export const starterPrompts: StarterPrompt[] = [
  {
    label: "Health impact",
    prompt:
      "I lead a registered nonprofit focused on youth health and climate resilience. I want the strongest global fellowships or challenge programs I can still apply to this spring, and I need help prioritizing the best fit.",
  },
  {
    label: "Research path",
    prompt:
      "I am an early-career researcher interested in economics, statistics, and public policy. I want fellowships or scholarships with strong funding and realistic deadlines in the next two months.",
  },
  {
    label: "Summer internship",
    prompt:
      "I am a full-stack software engineering student looking for serious summer 2026 internships. I care about product quality, fast teams, and roles where I can ship meaningful work.",
  },
];
