export type ProjectId = "axovest" | "gyansetu";

export interface Skill {
  name: string;
  note?: string; // honest qualifier taken from the resume, e.g. "basics"
  usedIn?: ProjectId[];
}

export interface SkillGroup {
  id: string;
  title: string;
  blurb: string;
  skills: Skill[];
}

// Source: "Technical Skills" in the resume. "usedIn" is only set where the project code shows it.
export const skillGroups: SkillGroup[] = [
  {
    id: "languages",
    title: "Programming Languages",
    blurb: "JavaScript for product work, C++ for problem solving.",
    skills: [
      { name: "JavaScript (ES6+)", usedIn: ["axovest", "gyansetu"] },
      { name: "C++", note: "DSA practice" },
      { name: "C" },
    ],
  },
  {
    id: "frontend",
    title: "Frontend Development",
    blurb: "Component-driven UIs that work on phones too.",
    skills: [
      { name: "React.js", usedIn: ["axovest", "gyansetu"] },
      { name: "Redux", usedIn: ["gyansetu"] },
      { name: "HTML5", usedIn: ["axovest", "gyansetu"] },
      { name: "CSS3", usedIn: ["axovest", "gyansetu"] },
      { name: "Tailwind CSS", usedIn: ["gyansetu"] },
      { name: "Responsive Design", usedIn: ["axovest", "gyansetu"] },
    ],
  },
  {
    id: "backend",
    title: "Backend Development",
    blurb: "REST APIs where the server, not the browser, is trusted.",
    skills: [
      { name: "Node.js", usedIn: ["axovest", "gyansetu"] },
      { name: "Express.js", usedIn: ["axovest", "gyansetu"] },
      { name: "REST APIs", usedIn: ["axovest", "gyansetu"] },
      { name: "JWT Authentication", usedIn: ["axovest", "gyansetu"] },
      { name: "Middleware", usedIn: ["axovest", "gyansetu"] },
    ],
  },
  {
    id: "database",
    title: "Databases",
    blurb: "Schemas designed around how the data is read.",
    skills: [
      { name: "MongoDB", usedIn: ["axovest", "gyansetu"] },
      { name: "Mongoose", usedIn: ["axovest", "gyansetu"] },
      { name: "MongoDB Atlas", usedIn: ["axovest", "gyansetu"] },
    ],
  },
  {
    id: "cloud",
    title: "Cloud and DevOps",
    blurb: "Shipping to real hosts and debugging what breaks there.",
    skills: [
      { name: "Vercel", usedIn: ["axovest", "gyansetu"] },
      { name: "Render", usedIn: ["axovest", "gyansetu"] },
      { name: "AWS (Amplify)" },
      { name: "Linux" },
      { name: "Git / GitHub", usedIn: ["axovest", "gyansetu"] },
      { name: "CI/CD", note: "learning", usedIn: ["axovest"] },
      { name: "Docker", note: "basics" },
    ],
  },
  {
    id: "tools",
    title: "Tools and Technologies",
    blurb: "The everyday kit, plus the services my projects depend on.",
    skills: [
      { name: "Postman", usedIn: ["axovest", "gyansetu"] },
      { name: "VS Code" },
      { name: "Razorpay", usedIn: ["gyansetu"] },
      { name: "Cloudinary", usedIn: ["gyansetu"] },
    ],
  },
];

export const coreCS = [
  "Data Structures & Algorithms",
  "Object-Oriented Programming",
  "Operating Systems",
  "DBMS",
  "Computer Networks",
];
