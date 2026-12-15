export interface ContactForm {
  name: string;
  email: string;
  subject: string;
  message: string;
  website: string; // honeypot: real users never see or fill this
}

export const limits = { name: 100, email: 150, subject: 200, message: 5000 } as const;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validate(f: ContactForm): Partial<Record<keyof ContactForm, string>> {
  const e: Partial<Record<keyof ContactForm, string>> = {};
  if (!f.name.trim()) e.name = "Please tell me your name.";
  else if (f.name.length > limits.name) e.name = `Keep it under ${limits.name} characters.`;
  if (!f.email.trim()) e.email = "I need an email to reply to.";
  else if (!EMAIL_RE.test(f.email.trim()) || f.email.length > limits.email) e.email = "That email doesn't look right.";
  if (!f.subject.trim()) e.subject = "Add a short subject.";
  else if (f.subject.length > limits.subject) e.subject = `Keep it under ${limits.subject} characters.`;
  if (f.message.trim().length < 10) e.message = "Write at least a sentence (10+ characters).";
  else if (f.message.length > limits.message) e.message = `Keep it under ${limits.message} characters.`;
  return e;
}

export const apiUrl = (import.meta.env.VITE_API_URL ?? "").replace(/\/+$/, "");

export async function sendContact(f: ContactForm): Promise<string> {
  const ctrl = new AbortController();
  // The free backend host can take a while to wake up.
  const timer = setTimeout(() => ctrl.abort(), 60000);
  try {
    const res = await fetch(`${apiUrl}/api/contact`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: f.name.trim(),
        email: f.email.trim(),
        subject: f.subject.trim(),
        message: f.message.trim(),
        website: f.website,
      }),
      signal: ctrl.signal,
    });
    const body = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(body?.message || "The server couldn't accept the message.");
    return body?.message || "Thanks, your message was sent.";
  } finally {
    clearTimeout(timer);
  }
}

export function mailtoHref(to: string, f: Pick<ContactForm, "name" | "subject" | "message">) {
  const body = `${f.message}\n\n${f.name}`;
  return `mailto:${to}?subject=${encodeURIComponent(f.subject)}&body=${encodeURIComponent(body)}`;
}
