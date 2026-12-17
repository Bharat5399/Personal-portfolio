// Every fact on this site comes from Bharat's own brief (Dec 2026), the resume
// (public/resume.pdf), the certificate images in src/assets/certificates, or the
// project repositories. Nothing here is invented.

export const profile = {
  name: "Bharat Rathod",
  firstName: "Bharat",
  role: "Electronics & Telecommunication Engineer | Full Stack Developer | Software Engineer",
  heroRole: "Full Stack Developer | Software Engineer",
  tagline: "Building Intelligent Digital Experiences.",
  location: "Pune, Maharashtra, India",
  email: "bharatrathod.work25@gmail.com",
  resumeUrl: "/resume.pdf",
  openTo: "Open to Full Stack and Software Engineer roles",
  githubUser: "Bharat5399",
  // Repositories shown in the GitHub section (live data, curated order).
  featuredRepos: ["stock-broker-project", "GyanSetu-edu", "Git-Project-", "Personal-portfolio"],
  social: {
    github: "https://github.com/Bharat5399",
    linkedin: "https://www.linkedin.com/in/bharat-rathod-638500376/",
    leetcode: "https://leetcode.com/u/BharatRathod/",
  },
} as const;

export const story = {
  paragraphs: [
    "I'm a Full Stack Developer who builds and deploys web applications end to end with React, Node.js, Express and MongoDB: from the database schema and REST API to the interface and the cloud deployment.",
    "My B.E. in Electronics and Telecommunication, with Honours in Data Science, gave me a strong base in problem solving, data and how systems fit together. I now apply that to software engineering.",
    "I care about clean APIs, secure authentication and data that stays correct, and I test what I ship on the live deployment, not just on localhost. Right now I'm growing my skills in cloud and DevOps.",
  ],
  facts: [
    { label: "Focus", value: "Full Stack Development" },
    { label: "Degree", value: "B.E. E&TC · SPPU, 2026" },
    { label: "Honours", value: "Data Science" },
    { label: "Based in", value: "Pune, India" },
  ],
} as const;
