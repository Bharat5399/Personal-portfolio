import awsImg from "../assets/certificates/aws-cloud-practitioner.webp";
import oracleImg from "../assets/certificates/oracle-oci-ai.webp";
import dsaImg from "../assets/certificates/dsa-supreme.webp";
import msftImg from "../assets/certificates/microsoft-genai.webp";
import udemyImg from "../assets/certificates/udemy-ai-basics.webp";
import deloitteImg from "../assets/certificates/deloitte-data-analytics.webp";

export interface Certification {
  title: string;
  org: string;
  date: string;
  type: string;
  image: string;
}

// Titles are copied from the certificate images themselves.
export const certifications: Certification[] = [
  {
    title: "OCI 2025 Certified AI Foundations Associate",
    org: "Oracle",
    date: "Sep 2025",
    type: "Certification",
    image: oracleImg,
  },
  {
    title: "AWS Cloud Practitioner Essentials",
    org: "AWS Training & Certification",
    date: "Aug 2026",
    type: "Course completion",
    image: awsImg,
  },
  {
    title: "DSA Supreme 4.0",
    org: "CodeHelp",
    date: "Nov 2025",
    type: "Course completion",
    image: dsaImg,
  },
  {
    title: "Introduction to Generative AI and Agents",
    org: "Microsoft Learn",
    date: "Aug 2026",
    type: "Course completion",
    image: msftImg,
  },
  {
    title: "Introduction to AI: Basics of Artificial Intelligence",
    org: "Udemy",
    date: "Aug 2026",
    type: "Course completion",
    image: udemyImg,
  },
  {
    title: "Data Analytics Job Simulation",
    org: "Deloitte (via Forage)",
    date: "Apr 2026",
    type: "Virtual experience",
    image: deloitteImg,
  },
];

// From the resume.
export const achievements = [
  {
    title: "Best Student of the Year",
    detail: "Awarded a scholarship for academic excellence.",
  },
  {
    title: "150+ DSA problems solved",
    detail: "In C++, on LeetCode and GeeksforGeeks.",
  },
  {
    title: "IEEE-sponsored paper presentation",
    detail: "Presented a smart-helmet safety system at IGNITE-2026, Pune.",
  },
];
