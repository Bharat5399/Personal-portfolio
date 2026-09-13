export const projects = [
  {
    id: "stocktrade",
    name: "StockTrade",
    tagline: "Zerodha-style stock trading platform",
    category: "Full Stack",
    description:
      "A full-stack stock trading platform with a RESTful backend that handles authentication, order placement and portfolio management under concurrent user sessions. MongoDB schemas for holdings, positions and order history are structured to keep the real-time dashboard fast.",
    features: [
      "JWT-based authentication with secure session handling for user trading data",
      "Modular Express.js endpoints for buy/sell order execution, with validation and portfolio calculations built in",
      "MongoDB schemas designed around holdings, positions and order history for fast dashboard reads",
      "Deployed across environments, with CORS and environment configuration resolved for production",
    ],
    stack: ["React.js", "Node.js", "Express.js", "MongoDB", "JWT", "REST APIs"],
    github: "https://github.com/Bharat5399/stock-broker-project",
    live: null,
  },
  {
    id: "gyansetu",
    name: "GyanSetu",
    tagline: "Ed-tech learning platform (StudyNotion rebrand)",
    category: "Full Stack",
    description:
      "A scalable ed-tech platform for course management, enrollment and content delivery, with a Node.js/Express backend and Razorpay handling secure course purchases end to end, including webhook-based payment confirmation.",
    features: [
      "Razorpay payment integration with transaction verification and webhook confirmation",
      "OTP-based email verification on signup via Nodemailer and Google App Password auth",
      "Cloudinary integration for optimized storage and delivery of course media",
      "RESTful API split cleanly across auth, course, payment and profile modules",
      "Backend deployed on Render against MongoDB Atlas, with CORS and environment issues resolved for stable production use",
    ],
    stack: ["React.js", "Node.js", "Express.js", "MongoDB", "Razorpay", "Cloudinary"],
    github: "https://github.com/Bharat5399/GyanSetu-edulive",
    live: "https://gyansetu-edu.vercel.app/",
  },
];
