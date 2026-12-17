// Every fact on this site comes from Bharat's own brief (Dec 2026), the resume
// (public/resume.pdf), the certificate images in src/assets/certificates, or the
// project repositories. Nothing here is invented.

export const profile = {
  name: "Bharat Rathod",
  firstName: "Bharat",
  role: "Electronics & Telecommunication Engineer | Full Stack Developer | Software Engineer",
  heroRole: "Electronics Engineer | Full Stack Developer",
  tagline: "Building Intelligent Digital Experiences.",
  location: "Pune, Maharashtra, India",
  email: "bharatrathod.work25@gmail.com",
  resumeUrl: "/resume.pdf",
  openTo: "Open to Full Stack and Software Engineer roles",
  githubUser: "Bharat5399",
  // Repositories shown in the GitHub section (live data, curated order).
  featuredRepos: ["stock-broker-project", "GyanSetu-edu", "Morya-Photography", "Personal-portfolio"],
  social: {
    github: "https://github.com/Bharat5399",
    linkedin: "https://www.linkedin.com/in/bharat-rathod-638500376/",
    leetcode: "https://leetcode.com/u/BharatRathod/",
  },
} as const;

export const story = {
  paragraphs: [
    "I started my education in my hometown in Buldhana district, Maharashtra. I finished school in my village, did my higher secondary at Deulgaon Raja, and then moved to Pune for engineering.",
    "Studying Electronics and Telecommunication, with Honours in Data Science, got me interested in both sides of technology: the hardware that senses the world and the software that makes sense of it.",
    "Today I focus on full stack development, problem solving, software engineering and cloud technologies, building real applications that people can use.",
  ],
  facts: [
    { label: "Degree", value: "B.E. Electronics & Telecommunication" },
    { label: "Honours", value: "Data Science" },
    { label: "University", value: "SPPU · 2022 – 2026" },
    { label: "Based in", value: "Pune, India" },
  ],
} as const;
