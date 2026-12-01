export const profile = {
  name: "Bek Urazbek",
  role: "Software Engineering student focused on data and machine learning",
  location: "Kazakhstan",
  intro:
    "I build machine-learning projects end to end: clean and question the data, compare models honestly, " +
    "check them for bias, and ship them behind an API. I also write Python and Java backends and Telegram bots.",
  lookingFor: "Open to a data science or machine learning internship, or a junior role.",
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
  title: "Student at-risk early-warning model",
  summary:
    "Predicts which students will fail their final maths exam, at three points in the school year, " +
    "and serves the models through a REST API and an interactive app.",
  details: [
    "Five models compared with repeated cross-validation; ROC-AUC 0.72 at the start of the year, 0.95 once the first grade is known",
    "Found a data artifact the model had learned (students who missed the exam had no recorded absences) and fixed it",
    "Fairness check: dropping the sex column cost no accuracy, so the shipped models do not use it",
    "FastAPI service, Streamlit demo, 32 tests and CI",
  ],
  stack: ["Python", "scikit-learn", "pandas", "FastAPI", "Streamlit", "pytest", "Docker"],
  code: "https://github.com/astanaera04-ai/student-performance-ml",
};

export const projects: Project[] = [
  {
    title: "Study Tracker Telegram bot",
    summary:
      "A bot that helps students track focused study time: a live timer and Pomodoro, daily goals, a weekly chart " +
      "and a leaderboard. Async Python with a SQLite data layer, 34 tests, CI and a Docker image.",
    details: [],
    stack: ["Python", "aiogram 3", "SQLite", "matplotlib", "pytest", "Docker"],
    code: "https://github.com/astanaera04-ai/telegram-bot",
  },
  {
    title: "Python and data analysis",
    summary:
      "Exploratory analysis of the student performance dataset that led to the model above, a modular log analyzer " +
      "with generators, decorators and tests, and course work from basics to OOP.",
    details: [],
    stack: ["Python", "pandas", "Jupyter", "unittest"],
    code: "https://github.com/astanaera04-ai/Python",
  },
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
      "An eight-page responsive site for a fitness club, built by a team of three with plain HTML and CSS. " +
      "I led the layout and navigation.",
    details: [],
    stack: ["HTML5", "CSS3", "Flexbox", "Grid", "Teamwork"],
    code: "https://github.com/astanaera04-ai/Web_site",
  },
];

export const skills: { group: string; items: string[] }[] = [
  {
    group: "Machine learning",
    items: ["scikit-learn", "Model evaluation & cross-validation", "Feature engineering", "Fairness checks", "Model serving with FastAPI"],
  },
  { group: "Data", items: ["Python", "pandas & NumPy", "SQL", "matplotlib", "Jupyter", "Streamlit"] },
  { group: "Engineering", items: ["Java", "pytest & unit testing", "Git & GitHub Actions", "Docker", "OOP & design patterns"] },
];
