import oracleImg from "../assets/certificates/oracle-oci-ai.webp";
import msftImg from "../assets/certificates/microsoft-genai.webp";
import deloitteImg from "../assets/certificates/deloitte-data-analytics.webp";
import awsImg from "../assets/certificates/aws-cloud-practitioner.webp";
import dsaImg from "../assets/certificates/dsa-supreme.webp";
import udemyImg from "../assets/certificates/udemy-ai-basics.webp";

export interface Certification {
  title: string;
  org: string;
  date: string;
  type: string;
  image: string;
}

// The three certifications Bharat highlights. Titles are copied from the certificate images.
export const certifications: Certification[] = [
  {
    title: "OCI 2025 Certified AI Foundations Associate",
    org: "Oracle",
    date: "Sep 2025",
    type: "Generative AI",
    image: oracleImg,
  },
  {
    title: "Introduction to Generative AI and Agents",
    org: "Microsoft Learn",
    date: "Aug 2026",
    type: "Generative AI",
    image: msftImg,
  },
  {
    title: "Data Analytics Job Simulation",
    org: "Deloitte (via Forage)",
    date: "Apr 2026",
    type: "Data Analytics",
    image: deloitteImg,
  },
];

// Course completions that were already on the site, each with its certificate image.
export const courses: Certification[] = [
  { title: "AWS Cloud Practitioner Essentials", org: "AWS Training & Certification", date: "Aug 2026", type: "Course", image: awsImg },
  { title: "DSA Supreme 4.0 (C++)", org: "CodeHelp", date: "Nov 2025", type: "Course", image: dsaImg },
  { title: "Introduction to AI", org: "Udemy", date: "Aug 2026", type: "Course", image: udemyImg },
];
