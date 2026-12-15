import axDashboard from "../assets/projects/axovest-dashboard.webp";
import axOrders from "../assets/projects/axovest-orders.webp";
import axHoldings from "../assets/projects/axovest-holdings.webp";
import axApi from "../assets/projects/axovest-api-docs.webp";
import gsHome from "../assets/projects/gyansetu-home.webp";
import gsAbout from "../assets/projects/gyansetu-about.webp";
import gsSignup from "../assets/projects/gyansetu-signup.webp";
import type { ProjectId } from "./skills";

export interface ProjectLink {
  label: string;
  href: string;
  kind: "github" | "live" | "docs";
}

export interface Project {
  id: ProjectId;
  index: string;
  name: string;
  tagline: string;
  problem: string;
  stack: string[];
  features: string[];
  architecture: { summary: string; layers: { name: string; detail: string }[] };
  contribution: string[];
  links: ProjectLink[];
  note?: string;
  shots: { src: string; alt: string; caption: string }[];
  accent: string;
}

// Facts below come from each repository's README and source code.
export const projects: Project[] = [
  {
    id: "axovest",
    index: "01",
    name: "Axovest",
    tagline: "Stock trading platform with market and limit orders",
    problem:
      "A trading app has to get money right every time. Two orders placed at the same moment must not overspend cash or oversell shares, and the browser must never be able to choose its own price.",
    stack: ["React", "Node.js", "Express 5", "MongoDB", "JWT", "Chart.js", "Swagger", "GitHub Actions"],
    features: [
      "Sign up and log in with bcrypt-hashed passwords and expiring JWTs; each user only ever sees their own data",
      "Market orders fill at a server-decided price; limit orders reserve cash or shares and a matcher fills them when the price crosses",
      "Conditional (atomic) database updates so concurrent orders cannot overspend or oversell",
      "Watchlist with simulated live prices, a per-stock price chart, holdings with P&L, positions, orders and funds",
      "Rate limiting on login and signup, security headers and a central error handler",
      "OpenAPI 3 docs served with Swagger UI, and automated API and UI tests run in GitHub Actions CI",
    ],
    architecture: {
      summary:
        "Three separate apps: a React landing site for signup and login, a React trading dashboard, and an Express API backed by MongoDB. Prices come from a simulated market, so no real money or exchange is involved.",
      layers: [
        { name: "Landing", detail: "React marketing site, signup and login" },
        { name: "Dashboard", detail: "React app, REST calls with a Bearer token" },
        { name: "API", detail: "Express: auth, trading engine, limit-order matcher" },
        { name: "Data", detail: "MongoDB Atlas via Mongoose" },
      ],
    },
    contribution: [
      "Built both React apps (landing site and trading dashboard), the Express API and the MongoDB schemas for users, holdings, positions and orders",
      "Designed the order flow and the limit-order matcher, and wrote tests for the money-related rules",
      "Deployed the API on Render and both frontends on Vercel, and configured CORS and environment variables",
    ],
    links: [
      { label: "Live site", href: "https://stock-broker-project.vercel.app", kind: "live" },
      { label: "Dashboard", href: "https://stock-broker-project-jtqt.vercel.app", kind: "live" },
      { label: "API docs", href: "https://stock-broker-project.onrender.com/api-docs", kind: "docs" },
      { label: "Source code", href: "https://github.com/Bharat5399/stock-broker-project", kind: "github" },
    ],
    note: "Demo project: prices are simulated and all cash is virtual. The free API host sleeps when idle, so the first request can take up to a minute.",
    shots: [
      { src: axDashboard, alt: "Axovest dashboard with watchlist and price chart", caption: "Dashboard with a live price chart" },
      { src: axOrders, alt: "Axovest orders page showing a pending limit order", caption: "Orders, with a pending limit order" },
      { src: axHoldings, alt: "Axovest holdings page with profit and loss", caption: "Holdings and P&L" },
      { src: axApi, alt: "Axovest API documentation in Swagger UI", caption: "API docs (Swagger UI)" },
    ],
    accent: "#8fa2ff",
  },
  {
    id: "gyansetu",
    index: "02",
    name: "GyanSetu",
    tagline: "EdTech course marketplace with payments",
    problem:
      "An online course platform where instructors publish video courses and students pay to learn. The hard part is trust: a student should be enrolled only after a payment the server has verified, and paid videos must stay private.",
    stack: ["React", "Redux Toolkit", "Tailwind CSS", "Node.js", "Express", "MongoDB", "Razorpay", "Cloudinary"],
    features: [
      "Student, Instructor and Admin roles, each with its own dashboard and protected API routes",
      "Razorpay checkout verified on the server: HMAC-SHA256 signature check, then the order is fetched back and matched to the user and courses",
      "Enrolment written in a single MongoDB transaction so a retry or double click cannot enrol twice",
      "OTP email verification at signup (codes expire after 5 minutes), plus password reset",
      "Three-step course builder with video and image uploads to Cloudinary",
      "Instructor dashboard with students and revenue per course; free courses enrol without a payment step",
    ],
    architecture: {
      summary:
        "A React single-page app on Vercel talks to a stateless Express REST API on Render, backed by MongoDB Atlas. Media is stored on Cloudinary, payments go through Razorpay and email is sent with the Brevo API.",
      layers: [
        { name: "Client", detail: "React + Redux SPA on Vercel" },
        { name: "API", detail: "Express modules: auth, course, payment, profile" },
        { name: "Data", detail: "MongoDB Atlas (transactions)" },
        { name: "Services", detail: "Razorpay · Cloudinary · Brevo" },
      ],
    },
    contribution: [
      "Started from the StudyNotion MERN tutorial project and rebuilt it into GyanSetu",
      "Added the admin panel, free-course enrolment, an Order model for sales tracking and a full rebrand",
      "Hardened security: ownership checks, server-side payment verification, private OTPs, rate limiting and input validation",
      "Fixed production-only issues: CORS on the live domain, Cloudinary uploads, and email delivery by moving from SMTP to the Brevo HTTP API",
    ],
    links: [
      { label: "Live demo", href: "https://gyansetu-edu.vercel.app", kind: "live" },
      { label: "Source code", href: "https://github.com/Bharat5399/GyanSetu-edu", kind: "github" },
    ],
    shots: [
      { src: gsHome, alt: "GyanSetu home page", caption: "Home page" },
      { src: gsSignup, alt: "GyanSetu signup page with Student and Instructor tabs", caption: "Signup with role selection" },
      { src: gsAbout, alt: "GyanSetu about page", caption: "About page" },
    ],
    accent: "#f2bf98",
  },
];
