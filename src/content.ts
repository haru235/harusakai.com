// All of the site's text lives here, so updating the portfolio means editing this file.

export const profile = {
  name: "Haru Sakai",
  role: "Full stack .NET developer",
  intro:
    "I build web applications end to end with C#, ASP.NET Core and TypeScript, from the database to the screen.",
  location: "Tyler, TX",
  links: {
    resume: "/Haru-Sakai-Resume.pdf",
    github: "https://github.com/haru235",
    linkedin: "https://www.linkedin.com/in/haru-sakai/",
  },
};

/** The short facts panel beside the name. */
export const facts: { label: string; value: string }[] = [
  { label: "Now", value: "Full stack developer, The Genesis Group" },
  { label: "Stack", value: "C#, ASP.NET Core, SQL Server, TypeScript" },
  { label: "Education", value: "B.S. Computer Science, UT Tyler, 4.0" },
  { label: "Languages", value: "Japanese, English" },
  { label: "Based in", value: "Tyler, TX" },
];

export type Job = {
  period: string;
  title: string;
  org: string;
  place?: string;
  points: string[];
};

export const experience: Job[] = [
  {
    period: "2024 — Now",
    title: "Full Stack .NET Developer",
    org: "The Genesis Group",
    place: "Tyler, TX",
    points: [
      "Build and maintain features for eBONDS, an electronic bail bond platform used by more than 100 jail facilities and 1,000 bond companies, with over $3 billion in bonds processed.",
      "Work end to end with C#, ASP.NET Core (MVC, Razor, Web API), Entity Framework Core, SQL Server and TypeScript.",
      "Deploy to Azure and write automated tests with NUnit, Karma and Selenium, using Azure DevOps for source control and pipelines.",
    ],
  },
  {
    period: "2022 — 2023",
    title: "Computer Science Research Assistant (Mobile App Developer)",
    org: "University of Texas at Tyler",
    points: [
      "Built a cross-platform app for assessing smartphone fluency in older adults, with the UT Tyler Memory Assessment and Research Center.",
      "Used Flutter and Firebase, with secure data collection for the psychology team's analysis.",
    ],
  },
  {
    period: "2020 — 2021",
    title: "AVID Tutor",
    org: "Winona High School",
    points: [
      "Led group tutoring sessions for 5 to 20 students and adapted to how each of them learned.",
    ],
  },
];

export type Project = {
  year: string;
  title: string;
  summary: string;
  stack: string[];
  image: string;
  code?: string;
  live?: string;
  note?: string;
};

export const projects: Project[] = [
  {
    year: "2024",
    title: "ConvoCraft",
    summary:
      "Build a chatbot that answers from your own notes, web pages and files, then add it to any website with one line of code. The chat bubble on this page runs on it.",
    stack: ["Next.js", "OpenAI", "Supabase", "Firebase"],
    image: "/images/projects/convocraft.jpg",
    code: "https://github.com/haru235/ai-chatbot",
    live: "https://convocraft.harusakai.com",
  },
  {
    year: "2024",
    title: "Flashcard SaaS",
    summary:
      "Generates study flashcards from any text, with sign-in and paid plans.",
    stack: ["Next.js", "OpenAI", "Clerk", "Stripe", "Firebase"],
    image: "/images/projects/7.png",
    code: "https://github.com/haru235/flashcard-saas",
    live: "https://flashcard-saas-psi.vercel.app",
  },
  {
    year: "2024",
    title: "Pantry AI",
    summary:
      "Tracks what's in your pantry and suggests recipes and shopping lists from it.",
    stack: ["Next.js", "OpenAI", "Firebase"],
    image: "/images/projects/5.png",
    code: "https://github.com/haru235/pantry-manager",
    live: "https://pantry-manager-eta.vercel.app/",
  },
  {
    year: "2023",
    title: "Patriots Connect",
    summary:
      "An all-in-one social app to help UT Tyler students find events and each other.",
    stack: ["Flutter", "Firebase"],
    image: "/images/projects/3.png",
  },
  {
    year: "2023",
    title: "Interior Design Game",
    summary:
      "A mobile game for a psychology research study, with challenge scenarios built around inaccurate transactions and messages.",
    stack: ["Flutter", "Firebase"],
    image: "/images/projects/2.png",
    note: "University research project, code is private",
  },
  {
    year: "2022",
    title: "Patriots Parking",
    summary:
      "Shows real-time campus parking lot status, with tools for administrators.",
    stack: ["Flutter", "Firebase"],
    image: "/images/projects/4.png",
    code: "https://github.com/haru235/Patriots-Parking",
  },
];

export const skills: { group: string; items: string[] }[] = [
  { group: "Languages", items: ["C#", "TypeScript", "JavaScript", "SQL", "Python", "Dart", "Java", "C++"] },
  { group: "Backend", items: [".NET", "ASP.NET Core MVC", "Razor", "Web API", "Entity Framework Core", "SQL Server", "Firebase"] },
  { group: "Frontend", items: ["React", "Next.js", "Web Components", "Bootstrap", "Tailwind CSS", "Flutter"] },
  { group: "Cloud and DevOps", items: ["Azure Functions", "Application Insights", "Azure DevOps", "Vercel"] },
  { group: "Testing", items: ["NUnit", "Karma", "Selenium", "SpecFlow"] },
  { group: "Tools", items: ["Visual Studio", "ReSharper", "Git", "GitHub", "Claude Code"] },
];

export const education = [
  {
    period: "2020 — 2023",
    school: "University of Texas at Tyler",
    detail: "B.S. Computer Science, minor in Mathematics",
    notes: ["4.0 GPA, Summa Cum Laude", "President's Honor Roll, 7 of 7 semesters", "Treasurer, Asian Student Association"],
  },
  {
    period: "2020",
    school: "Winona High School",
    detail: "Valedictorian",
    notes: [],
  },
];
