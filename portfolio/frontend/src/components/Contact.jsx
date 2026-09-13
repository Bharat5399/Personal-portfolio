import { useState } from "react";
import { motion } from "framer-motion";
import { Code2, Mail, Loader2, CheckCircle2, AlertCircle } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./BrandIcons";
import axios from "axios";
import { profile } from "../data/profile";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

const initialForm = { name: "", email: "", subject: "", message: "" };

export default function Contact() {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | loading | success | error
  const [errorMsg, setErrorMsg] = useState("");

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = "Name is required.";
    if (!form.email.trim()) e.email = "Email is required.";
    else if (!/^\S+@\S+\.\S+$/.test(form.email)) e.email = "Enter a valid email.";
    if (!form.subject.trim()) e.subject = "Subject is required.";
    if (!form.message.trim()) e.message = "Message can't be empty.";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleChange = (field) => (ev) => {
    setForm((f) => ({ ...f, [field]: ev.target.value }));
  };

  const handleSubmit = async (ev) => {
    ev.preventDefault();
    if (!validate()) return;
    setStatus("loading");
    setErrorMsg("");
    try {
      await axios.post(`${API_URL}/api/contact`, form);
      setStatus("success");
      setForm(initialForm);
    } catch (err) {
      setStatus("error");
      setErrorMsg(
        err?.response?.data?.message || "Something went wrong sending your message. Please try again."
      );
    }
  };

  const inputClass = (field) =>
    `w-full rounded-lg bg-[var(--color-bg-panel)] border px-4 py-3 text-[var(--color-text)] placeholder:text-[var(--color-text-faint)] focus:outline-none transition-colors ${
      errors[field]
        ? "border-red-500/60"
        : "border-[var(--color-border)] focus:border-[var(--color-accent)]"
    }`;

  return (
    <section id="contact" className="py-24 md:py-32 border-t border-[var(--color-border)]">
      <div className="container grid md:grid-cols-[0.9fr_1.1fr] gap-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="font-[var(--font-display)] font-semibold text-3xl md:text-4xl mb-4">
            Let's build something together.
          </h2>
          <p className="text-[var(--color-text-muted)] leading-relaxed max-w-md mb-10">
            Have an opportunity, project or idea? I'd love to connect.
          </p>

          <div className="flex flex-col gap-4">
            <a
              href={`mailto:${profile.email}`}
              className="inline-flex items-center gap-3 text-[var(--color-text-muted)] hover:text-[var(--color-text)] transition-colors"
            >
              <Mail size={18} /> {profile.email}
            </a>
            <a
              href={profile.social.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-3 text-[var(--color-text-muted)] hover:text-[var(--color-text)] transition-colors"
            >
              <GithubIcon size={18} /> GitHub
            </a>
            <a
              href={profile.social.linkedin}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-3 text-[var(--color-text-muted)] hover:text-[var(--color-text)] transition-colors"
            >
              <LinkedinIcon size={18} /> LinkedIn
            </a>
            <a
              href={profile.social.leetcode}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-3 text-[var(--color-text-muted)] hover:text-[var(--color-text)] transition-colors"
            >
              <Code2 size={18} /> LeetCode
            </a>
          </div>
        </motion.div>

        <motion.form
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, delay: 0.1 }}
          onSubmit={handleSubmit}
          noValidate
          className="flex flex-col gap-5"
        >
          <div className="grid sm:grid-cols-2 gap-5">
            <div>
              <label htmlFor="name" className="block text-sm text-[var(--color-text-muted)] mb-2">
                Name
              </label>
              <input
                id="name"
                type="text"
                value={form.name}
                onChange={handleChange("name")}
                className={inputClass("name")}
                placeholder="Your name"
                aria-invalid={!!errors.name}
                aria-describedby={errors.name ? "name-error" : undefined}
              />
              {errors.name && (
                <p id="name-error" className="text-red-400 text-xs mt-1.5">
                  {errors.name}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="email" className="block text-sm text-[var(--color-text-muted)] mb-2">
                Email
              </label>
              <input
                id="email"
                type="email"
                value={form.email}
                onChange={handleChange("email")}
                className={inputClass("email")}
                placeholder="you@example.com"
                aria-invalid={!!errors.email}
                aria-describedby={errors.email ? "email-error" : undefined}
              />
              {errors.email && (
                <p id="email-error" className="text-red-400 text-xs mt-1.5">
                  {errors.email}
                </p>
              )}
            </div>
          </div>

          <div>
            <label htmlFor="subject" className="block text-sm text-[var(--color-text-muted)] mb-2">
              Subject
            </label>
            <input
              id="subject"
              type="text"
              value={form.subject}
              onChange={handleChange("subject")}
              className={inputClass("subject")}
              placeholder="What's this about?"
              aria-invalid={!!errors.subject}
              aria-describedby={errors.subject ? "subject-error" : undefined}
            />
            {errors.subject && (
              <p id="subject-error" className="text-red-400 text-xs mt-1.5">
                {errors.subject}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="message" className="block text-sm text-[var(--color-text-muted)] mb-2">
              Message
            </label>
            <textarea
              id="message"
              rows={5}
              value={form.message}
              onChange={handleChange("message")}
              className={inputClass("message")}
              placeholder="Tell me a bit about it..."
              aria-invalid={!!errors.message}
              aria-describedby={errors.message ? "message-error" : undefined}
            />
            {errors.message && (
              <p id="message-error" className="text-red-400 text-xs mt-1.5">
                {errors.message}
              </p>
            )}
          </div>

          <button
            type="submit"
            disabled={status === "loading"}
            className="inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 font-medium text-[#0a0c11] transition-transform hover:scale-[1.02] disabled:opacity-60 disabled:hover:scale-100"
            style={{ background: "linear-gradient(100deg, var(--color-accent), var(--color-accent-violet))" }}
          >
            {status === "loading" && <Loader2 size={18} className="animate-spin" />}
            {status === "loading" ? "Sending..." : "Send message"}
          </button>

          {status === "success" && (
            <p className="flex items-center gap-2 text-sm text-[var(--color-status)]">
              <CheckCircle2 size={16} /> Message sent — thanks for reaching out, I'll get back to you soon.
            </p>
          )}
          {status === "error" && (
            <p className="flex items-center gap-2 text-sm text-red-400">
              <AlertCircle size={16} /> {errorMsg}
            </p>
          )}
        </motion.form>
      </div>
    </section>
  );
}
