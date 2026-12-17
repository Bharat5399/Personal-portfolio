import igniteImg from "../assets/certificates/ignite-2026.webp";

// The 3D pathway in the Journey section: Buldhana → Deulgaon Raja → Pune → Engineering → Software.
export interface Milestone {
  step: string;
  place: string;
  title: string;
  detail: string;
  period?: string;
}

export const milestones: Milestone[] = [
  {
    step: "01",
    place: "Buldhana",
    title: "Schooling",
    period: "2019 – 2020",
    detail: "Completed my secondary education (10th) at Shri Aundheshwar Vidyalaya, Buldhana district.",
  },
  {
    step: "02",
    place: "Deulgaon Raja",
    title: "Higher secondary",
    period: "2021 – 2022",
    detail: "Completed my 12th at Deulgaon Raja High School, then chose engineering.",
  },
  {
    step: "03",
    place: "Pune",
    title: "Engineering in Pune",
    period: "2022",
    detail: "Joined Marathwada Mitra Mandal's College of Engineering, Pune (SPPU).",
  },
  {
    step: "04",
    place: "B.E. + Data Science Honours",
    title: "Strong fundamentals",
    period: "2022 – 2026",
    detail:
      "B.E. in E&TC with Honours in Data Science. Built a base in programming, data structures, databases and networks, plus industry internships and a research paper at IGNITE-2026.",
  },
  {
    step: "05",
    place: "Full Stack Development",
    title: "Shipping real software",
    period: "Now",
    detail:
      "Building and deploying full stack apps with React, Node.js, Express and MongoDB, like GyanSetu and Axovest, and growing in cloud and DevOps.",
  },
];

export type TimelineKind = "Internship" | "Education" | "Honours" | "Research" | "Achievement";

export interface TimelineItem {
  kind: TimelineKind;
  date?: string; // left out where Bharat has not given a date
  title: string;
  org: string;
  detail?: string;
  image?: string;
}

// Experience and achievements, newest first. Only what Bharat listed himself.
export const timeline: TimelineItem[] = [
  {
    kind: "Research",
    date: "June 2026",
    title: "Oral presentation at IGNITE-2026",
    org: "K J College of Engineering and Management Research, Pune",
    detail:
      "Research paper accepted for oral presentation: “Smart Helmet for Alcohol Detection and Engine Locking, using GPS and GSM Alert System”, at the 1st International Conference IGNITE-2026, technically sponsored by IEEE Pune Section.",
    image: igniteImg,
  },
  {
    kind: "Internship",
    date: "2025 – 2026",
    title: "Electrical Control Panel Design and Assembly Intern",
    org: "PowerTech System",
  },
  {
    kind: "Internship",
    title: "Electrical Control Panel Design and Assembly Intern",
    org: "Electropoint Automation",
  },
  {
    kind: "Internship",
    date: "Dec 2024 – Feb 2025",
    title: "PCB Design Intern",
    org: "ShineArc Technology",
  },
  {
    kind: "Achievement",
    title: "DD Robocon: All India Rank 15",
    org: "Role: Electronics Technician",
  },
  {
    kind: "Honours",
    date: "2022 – 2026",
    title: "Honours in Data Science",
    org: "Savitribai Phule Pune University",
    detail: "An Honours programme taken alongside the E&TC degree.",
  },
  {
    kind: "Education",
    date: "2022 – 2026",
    title: "B.E. in Electronics and Telecommunication Engineering",
    org: "Marathwada Mitra Mandal's College of Engineering, Pune (SPPU)",
  },
  {
    kind: "Education",
    date: "2021 – 2022",
    title: "Higher Secondary (12th)",
    org: "Deulgaon Raja High School",
  },
  {
    kind: "Education",
    date: "2019 – 2020",
    title: "Secondary School (10th)",
    org: "Shri Aundheshwar Vidyalaya",
  },
];
