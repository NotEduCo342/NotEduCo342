export interface Discipline {
  plate: "stone" | "maze" | "spheres" | "hand";
  title: string;
  body: string;
}

export interface TeamMember {
  name: string;
  role: string;
  x: string;
  y: string;
  nx: number;
  ny: number;
  lag: string;
}

export interface ProfileLink {
  label: string;
  href: string;
}

export interface TideCurve {
  d: string;
  opacity: string;
}

export const PHILOSOPHY_OVER = [
  "Most",
  "people",
  "experience",
  "the",
  "surface.",
] as const;

export const PHILOSOPHY_UNDER = ["I", "work", "beneath", "it."] as const;

export const DISCIPLINES: readonly Discipline[] = [
  {
    plate: "stone",
    title: "Infrastructure",
    body: "Before a page can answer, a request has to find its way across a network. I look after the routes, the servers and the services at the other end.",
  },
  {
    plate: "maze",
    title: "Backend",
    body: "I write APIs in Go and TypeScript. Behind each one are decisions about what to remember, what to return and who gets to ask.",
  },
  {
    plate: "spheres",
    title: "Automation",
    body: "Between a commit and a running service, there’s a sequence I want to trust. Build it, test it, deploy it. Keep a way back.",
  },
  {
    plate: "hand",
    title: "Mechatronics",
    body: "I study the point where code meets resistance. A motor turns, a sensor measures how far it went, and the next instruction corrects the difference.",
  },
];

export const WEXUN_MEMBERS: readonly TeamMember[] = [
  {
    name: "Omid",
    role: "Backend Engineer",
    x: "7%",
    y: "28%",
    nx: 0.07,
    ny: 0.28,
    lag: "-0.00s",
  },
  {
    name: "Eilya",
    role: "Frontend Developer & Architect",
    x: "23%",
    y: "75%",
    nx: 0.23,
    ny: 0.75,
    lag: "-1.17s",
  },
  {
    name: "Mahan .F",
    role: "DevOps & Backend Engineer",
    x: "40%",
    y: "42%",
    nx: 0.4,
    ny: 0.42,
    lag: "-2.34s",
  },
  {
    name: "Amir Aftor",
    role: "Frontend Developer & Architect",
    x: "56%",
    y: "69%",
    nx: 0.56,
    ny: 0.69,
    lag: "-3.51s",
  },
  {
    name: "Hirad",
    role: "AI Engineer",
    x: "72%",
    y: "21%",
    nx: 0.72,
    ny: 0.21,
    lag: "-4.68s",
  },
  {
    name: "Radin",
    role: "Marketing & Advertisement",
    x: "93%",
    y: "39%",
    nx: 0.93,
    ny: 0.39,
    lag: "-5.85s",
  },
];

export const PROFILE_LINKS: readonly ProfileLink[] = [
  { label: "GitHub", href: "https://github.com/NotEduCo342" },
  { label: "Instagram", href: "https://instagram.com/noteduco342" },
  { label: "WeXuN", href: "https://wexun.ir/" },
  { label: "Team Telegram", href: "https://t.me/WeXuN" },
];

// Fine, stationary etched contours on either side of the opening line.
export const TIDE_CURVES: readonly TideCurve[] = Array.from(
  { length: 38 },
  (_, i) => {
    const k = i / 37;
    const d =
      "M-10 " +
      (95 + 234 * k) +
      " C180 " +
      (-120 + 594 * k) +
      " 245 " +
      (485 - 425 * k) +
      " 558 " +
      (210 + 42 * k) +
      " S1090 " +
      (140 + 120 * k) +
      " 1240 " +
      (250 - 60 * k) +
      " S1460 " +
      (460 - 590 * k) +
      " 1610 " +
      (122 + 205 * k);
    return {
      d,
      opacity: String(0.26 + 0.43 * Math.sin(Math.PI * k)),
    };
  },
);
