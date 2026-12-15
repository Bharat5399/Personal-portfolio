// Every fact on this site comes from the resume (public/resume.pdf),
// the certificate images in src/assets/certificates, or the project repositories.

export const profile = {
  name: "Bharat Rathod",
  firstName: "Bharat",
  role: "Full Stack Developer (MERN)",
  shortRole: "Full Stack Developer",
  location: "Pune, Maharashtra, India",
  email: "bharatrathod.work25@gmail.com",
  resumeUrl: "/resume.pdf",
  // From the resume summary: "Seeking a Full Stack / Backend (Node.js) Developer role."
  openTo: "Open to Full Stack and Backend (Node.js) roles",
  githubUser: "Bharat5399",
  // Repositories shown in the GitHub section (live data, curated order).
  featuredRepos: ["stock-broker-project", "GyanSetu-edu", "Git-Project-", "Personal-portfolio"],
  social: {
    github: "https://github.com/Bharat5399",
    linkedin: "https://www.linkedin.com/in/bharat-rathod-638500376/",
    leetcode: "https://leetcode.com/u/BharatRathod/",
  },
  intro:
    "I'm an Electronics and Telecommunication graduate who moved into software. I build and deploy full-stack web apps with React, Node.js, Express and MongoDB, and I care most about the parts users never see: authentication, payments and data that stays correct.",
} as const;

export const about = {
  paragraphs: [
    "I hold a B.E. in Electronics and Telecommunication Engineering from Marathwada Mitra Mandal's College of Engineering, Pune (2022 to 2026). Alongside my degree I moved into software, and I now focus on full-stack web development and Node.js backends.",
    "Most of what I build is in the MERN stack. I have written REST APIs with JWT authentication and role-based access, integrated Razorpay with server-side signature verification, designed MongoDB schemas for orders, holdings and course enrolment, and deployed everything on Vercel and Render with MongoDB Atlas.",
    "The bugs that taught me the most only showed up in production: CORS on the real domain, environment variables that worked locally but not on the host, and email that would not send from a cloud server. Fixing them taught me to test the deployed app, not just localhost.",
    "Alongside projects I practise data structures and algorithms in C++ (150+ problems on LeetCode and GeeksforGeeks) and I'm building my cloud fundamentals on AWS.",
  ],
  facts: [
    { label: "Degree", value: "B.E. Electronics & Telecommunication" },
    { label: "Graduation", value: "June 2026" },
    { label: "Based in", value: "Pune, India" },
    { label: "Focus", value: "Full Stack · Node.js backend" },
  ],
} as const;
