import { Router } from "express";
import Contact from "../models/Contact.js";

const router = Router();

const EMAIL_RE = /^\S+@\S+\.\S+$/;

router.post("/", async (req, res) => {
  try {
    const { name, email, subject, message } = req.body ?? {};

    const errors = {};
    if (!name || !String(name).trim()) errors.name = "Name is required.";
    if (!email || !String(email).trim()) errors.email = "Email is required.";
    else if (!EMAIL_RE.test(String(email).trim())) errors.email = "Enter a valid email.";
    if (!subject || !String(subject).trim()) errors.subject = "Subject is required.";
    if (!message || !String(message).trim()) errors.message = "Message can't be empty.";

    if (Object.keys(errors).length > 0) {
      return res.status(400).json({ message: "Please fix the highlighted fields.", errors });
    }

    const contact = await Contact.create({
      name: String(name).trim(),
      email: String(email).trim(),
      subject: String(subject).trim(),
      message: String(message).trim(),
    });

    return res.status(201).json({
      message: "Message received — thanks for reaching out.",
      id: contact._id,
    });
  } catch (err) {
    console.error("Contact submission error:", err);
    return res.status(500).json({ message: "Something went wrong on our end. Please try again shortly." });
  }
});

// Simple listing endpoint (unauthenticated for now) so Bharat can check messages.
// Consider protecting this with an auth check before sharing the URL publicly.
router.get("/", async (_req, res) => {
  try {
    const contacts = await Contact.find().sort({ createdAt: -1 }).limit(100);
    res.json(contacts);
  } catch (err) {
    console.error("Contact fetch error:", err);
    res.status(500).json({ message: "Could not load messages." });
  }
});

export default router;
