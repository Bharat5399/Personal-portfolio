import igniteImg from "../assets/certificates/ignite-2026.webp";
import deloitteImg from "../assets/certificates/deloitte-data-analytics.webp";

export interface JourneyItem {
  date: string;
  title: string;
  place: string;
  kind: "Education" | "Virtual experience" | "Conference" | "Learning";
  detail: string;
  image?: string;
}

// The resume lists no internships, so this timeline shows verified milestones only,
// each labelled for what it is.
export const journey: JourneyItem[] = [
  {
    date: "June 2026",
    title: "Paper presentation at IGNITE-2026",
    place: "K J College of Engineering and Management Research, Pune",
    kind: "Conference",
    detail:
      "Presented “Smart Helmet for Alcohol Detection and Engine Locking, using GPS and GSM Alert System” at the 1st International Conference IGNITE-2026, technically sponsored by IEEE Pune Section.",
    image: igniteImg,
  },
  {
    date: "April 2026",
    title: "Data Analytics Job Simulation",
    place: "Deloitte, via Forage",
    kind: "Virtual experience",
    detail: "Completed practical tasks in data analysis and forensic technology in Deloitte's virtual job simulation.",
    image: deloitteImg,
  },
  {
    date: "2025 – 2026",
    title: "Full-stack projects: GyanSetu and Axovest",
    place: "Personal projects",
    kind: "Learning",
    detail:
      "Built, secured and deployed two MERN applications end to end, with payments, authentication, tests and CI.",
  },
  {
    date: "November 2025",
    title: "DSA Supreme 4.0",
    place: "CodeHelp",
    kind: "Learning",
    detail: "Completed a five-month data structures and algorithms course in C++.",
  },
  {
    date: "2022 – 2026",
    title: "B.E. in Electronics and Telecommunication Engineering",
    place: "Marathwada Mitra Mandal's College of Engineering, Pune",
    kind: "Education",
    detail: "Graduated with a CGPA of 7.05.",
  },
];

export const education = [
  {
    school: "Marathwada Mitra Mandal's College of Engineering, Pune",
    degree: "B.E. in Electronics and Telecommunication Engineering",
    period: "Jun 2022 – Jun 2026",
    score: "CGPA 7.05",
  },
  {
    school: "Deulgaon Raja High School",
    degree: "Higher Secondary (12th)",
    period: "Mar 2021 – Mar 2022",
    score: "70.71%",
  },
  {
    school: "Shri Aundheshwar Vidyalaya",
    degree: "Secondary School (10th)",
    period: "Mar 2019 – Mar 2020",
    score: "91.80%",
  },
];
