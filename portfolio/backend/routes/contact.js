import { Router } from "express";
import { rateLimit } from "express-rate-limit";
import Contact from "../models/Contact.js";

const router = Router();

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const LIMITS = { name: 100, email: 150, subject: 200, message: 5000 };

// 5 messages per IP every 15 minutes is plenty for a real person.
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 5,
  standardHeaders: "draft-7",
  legacyHeaders: false,
  message: { message: "Too many messages from this network. Please try again later or email me directly." },
});

export function validateContact(body) {
  const clean = {};
  const errors = {};
  for (const key of Object.keys(LIMITS)) {
    const value = typeof body?.[key] === "string" ? body[key].trim() : "";
    clean[key] = value;
    if (!value) errors[key] = "This field is required.";
    else if (value.length > LIMITS[key]) errors[key] = `Must be ${LIMITS[key]} characters or fewer.`;
  }
  if (clean.email && !errors.email && !EMAIL_RE.test(clean.email)) errors.email = "Enter a valid email.";
  if (clean.message && !errors.message && clean.message.length < 10) errors.message = "Message is too short.";
  return { clean, errors };
}

router.post("/", limiter, async (req, res, next) => {
  try {
    // Honeypot: bots fill the hidden "website" field. Pretend success and store nothing.
    if (typeof req.body?.website === "string" && req.body.website.trim() !== "") {
      return res.status(201).json({ message: "Thanks, your message was sent." });
    }

    const { clean, errors } = validateContact(req.body);
    if (Object.keys(errors).length > 0) {
      return res.status(400).json({ message: "Please fix the highlighted fields.", errors });
    }

    await Contact.create(clean);
    return res.status(201).json({ message: "Thanks, your message was sent. I'll reply by email." });
  } catch (err) {
    return next(err);
  }
});

// Note: there is intentionally no GET route. Read messages in MongoDB Atlas,
// so visitors' names and emails are never exposed publicly.

export default router;
