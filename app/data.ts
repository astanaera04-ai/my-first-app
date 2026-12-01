export const profile = {
  name: "Bek Urazbek",
  role: "Software Engineering student",
  location: "Kazakhstan",
  intro:
    "I write Python and Java and build things people use: a Telegram bot that tracks study time, " +
    "a multi-page website with my team, and a long list of algorithms and design patterns from university.",
  lookingFor: "Open to an internship or a junior developer role.",
  email: "astanaera04@gmail.com",
  github: "https://github.com/astanaera04-ai",
};

export type Project = {
  title: string;
  summary: string;
  details: string[];
  stack: string[];
  code: string;
  live?: string;
};

export const featured: Project = {
  title: "Study Tracker Bot",
  summary:
    "A Telegram bot for students: start a timer or a Pomodoro for a subject, set a daily goal, " +
    "get a weekly chart and compete on a leaderboard.",
  details: [
    "Live timer that updates the chat message while you study",
    "Multi-step dialogs with a finite state machine (aiogram FSM)",
    "SQLite data layer, charts rendered off the event loop",
    "34 pytest tests, ruff and GitHub Actions on every push, Docker image",
  ],
  stack: ["Python", "aiogram 3", "SQLite", "matplotlib", "pytest", "Docker"],
  code: "https://github.com/astanaera04-ai/telegram-bot",
};

export const projects: Project[] = [
  {
    title: "Java: design patterns and algorithms",
    summary:
      "Builder, Factory, Template Method, Facade, Strategy and Visitor on real-looking domains; " +
      "closest pair, heaps, disjoint sets, KMP, Rabin–Karp and dynamic programming with benchmarks.",
    details: [],
    stack: ["Java 21", "OOP", "Algorithms", "JDBC", "PostgreSQL"],
    code: "https://github.com/astanaera04-ai/repos",
  },
  {
    title: "Bodybuilders Gym website",
    summary:
      "An eight-page responsive site for a fitness club, built by a team of three with plain HTML and CSS: " +
      "schedule table, pricing, gallery grid and a member dashboard. I led the layout and navigation.",
    details: [],
    stack: ["HTML5", "CSS3", "Flexbox", "Grid", "Teamwork"],
    code: "https://github.com/astanaera04-ai/Web_site",
  },
  {
    title: "Python and data analysis",
    summary:
      "Exploratory analysis of a student performance dataset in pandas, a modular log analyzer with " +
      "generators, decorators and tests, and course work from basics to OOP.",
    details: [],
    stack: ["Python", "pandas", "Jupyter", "unittest"],
    code: "https://github.com/astanaera04-ai/Python",
  },
];

export const skills: { group: string; items: string[] }[] = [
  { group: "Languages", items: ["Python", "Java", "TypeScript", "SQL", "HTML & CSS"] },
  { group: "Building", items: ["aiogram", "Next.js & React", "JDBC", "SQLite", "PostgreSQL", "pandas"] },
  { group: "Practice", items: ["OOP & design patterns", "Algorithms", "Unit testing", "Git & GitHub Actions", "Docker"] },
];
