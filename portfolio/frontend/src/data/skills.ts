export interface SkillGroup {
  id: string;
  title: string;
  blurb: string;
  color: string;
  skills: string[];
}

// Grouped exactly as Bharat listed them. No percentages or ratings, on purpose.
export const skillGroups: SkillGroup[] = [
  {
    id: "programming",
    title: "Programming",
    blurb: "C++ for problem solving, JavaScript for products, Python and SQL for data.",
    color: "#7aa7ff",
    skills: ["C++", "JavaScript", "Python", "SQL"],
  },
  {
    id: "frontend",
    title: "Frontend",
    blurb: "Component-driven interfaces that work on phones too.",
    color: "#38e1f5",
    skills: ["HTML5", "CSS3", "React.js", "Redux Toolkit", "Tailwind CSS"],
  },
  {
    id: "backend",
    title: "Backend",
    blurb: "REST APIs where the server, not the browser, is trusted.",
    color: "#a78bfa",
    skills: ["Node.js", "Express.js", "REST APIs", "MongoDB", "Mongoose", "JWT Authentication"],
  },
  {
    id: "cloud",
    title: "Cloud & DevOps",
    blurb: "Shipping to real hosts and fixing what breaks there.",
    color: "#60e3b0",
    skills: ["AWS", "Linux", "Docker", "CI/CD", "Git", "GitHub"],
  },
  {
    id: "cs",
    title: "Computer Science",
    blurb: "The fundamentals behind every system.",
    color: "#f0abfc",
    skills: ["Data Structures & Algorithms", "OOP", "DBMS", "Operating Systems", "Computer Networks"],
  },
  {
    id: "iot",
    title: "Electronics & IoT",
    blurb: "Hardware that senses the world and talks to software.",
    color: "#fbbf77",
    skills: ["ESP32", "Arduino", "PCB Design", "Sensors", "GPS & GSM", "Embedded Systems"],
  },
];
