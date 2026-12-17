import { useState, type ChangeEvent, type FormEvent } from "react";
import { AlertCircle, ArrowUpRight, CheckCircle2, FileDown, Loader2, Mail, Send } from "lucide-react";
import { profile } from "../data/profile";
import { apiUrl, limits, mailtoHref, sendContact, validate, type ContactForm } from "../lib/contact";
import { GithubIcon, LeetcodeIcon, LinkedinIcon, Reveal, SectionHeader, Serif } from "./ui";

const empty: ContactForm = { name: "", email: "", subject: "", message: "", website: "" };
type Status = { kind: "idle" } | { kind: "sending" } | { kind: "sent"; msg: string } | { kind: "error"; msg: string };

export default function Contact() {
  const [form, setForm] = useState<ContactForm>(empty);
  const [errors, setErrors] = useState<Partial<Record<keyof ContactForm, string>>>({});
  const [status, setStatus] = useState<Status>({ kind: "idle" });

  const set = (k: keyof ContactForm) => (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm((f) => ({ ...f, [k]: e.target.value }));
    if (errors[k]) setErrors((er) => ({ ...er, [k]: undefined }));
  };

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    const errs = validate(form);
    setErrors(errs);
    if (Object.keys(errs).length) {
      const first = Object.keys(errs)[0];
      document.getElementById(`cf-${first}`)?.focus();
      return;
    }
    // No backend configured: hand the message to the visitor's email app instead.
    if (!apiUrl) {
      window.location.href = mailtoHref(profile.email, form);
      setStatus({ kind: "sent", msg: "Your email app should open with the message ready to send." });
      return;
    }
    setStatus({ kind: "sending" });
    try {
      const msg = await sendContact(form);
      setStatus({ kind: "sent", msg });
      setForm(empty);
    } catch (err) {
      const aborted = (err as Error).name === "AbortError";
      setStatus({
        kind: "error",
        msg: aborted ? "The server took too long to respond." : (err as Error).message || "Something went wrong.",
      });
    }
  }

  const field = (k: "name" | "email" | "subject", label: string, type = "text", auto?: string) => (
    <div>
      <label htmlFor={`cf-${k}`} className="mb-2 block text-sm text-muted">
        {label}
      </label>
      <input
        id={`cf-${k}`}
        name={k}
        type={type}
        autoComplete={auto}
        value={form[k]}
        onChange={set(k)}
        maxLength={limits[k]}
        aria-invalid={!!errors[k]}
        aria-describedby={errors[k] ? `cf-${k}-err` : undefined}
        className={`w-full rounded-xl border bg-ink/70 px-4 py-3 text-[15px] text-fg placeholder:text-faint outline-none transition-colors focus:border-iris/70 ${
          errors[k] ? "border-red-400/60" : "border-line-strong"
        }`}
      />
      {errors[k] && (
        <p id={`cf-${k}-err`} className="mt-1.5 text-xs text-red-300">
          {errors[k]}
        </p>
      )}
    </div>
  );

  return (
    <section id="contact" data-scene="globe" aria-labelledby="contact-title" className="relative py-24 md:py-32 overflow-hidden">
      <div
        className="pointer-events-none absolute bottom-[-30%] left-1/2 h-[600px] w-[1000px] -translate-x-1/2 rounded-full opacity-30 blur-3xl"
        style={{ background: "radial-gradient(closest-side, rgba(59,130,246,0.22), transparent)" }}
        aria-hidden
      />
      <div className="container-x relative">
        <SectionHeader
          id="contact-title"
          index="07"
          label="Contact"
          title={
            <>
              Let's <Serif>talk.</Serif>
            </>
          }
          lead="I'm looking for Full Stack Developer and Software Engineer roles. Send a message here or email me directly."
        />

        <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <Reveal className="space-y-3">
            <a href={`mailto:${profile.email}`} className="group flex items-center justify-between gap-4 rounded-2xl border border-line bg-panel/50 backdrop-blur-md p-5 transition-colors hover:border-line-strong">
              <span className="flex items-center gap-4 min-w-0">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-line bg-ink text-iris">
                  <Mail size={17} />
                </span>
                <span className="min-w-0">
                  <span className="block text-xs text-faint">Email</span>
                  <span className="block truncate text-[15px]">{profile.email}</span>
                </span>
              </span>
              <ArrowUpRight size={16} className="shrink-0 text-faint transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
            {[
              { href: profile.social.linkedin, label: "LinkedIn", value: "bharat-rathod", Icon: LinkedinIcon },
              { href: profile.social.github, label: "GitHub", value: "Bharat5399", Icon: GithubIcon },
              { href: profile.social.leetcode, label: "LeetCode", value: "BharatRathod", Icon: LeetcodeIcon },
            ].map(({ href, label, value, Icon }) => (
              <a key={label} href={href} target="_blank" rel="noreferrer" className="group flex items-center justify-between gap-4 rounded-2xl border border-line bg-panel/50 backdrop-blur-md p-5 transition-colors hover:border-line-strong">
                <span className="flex items-center gap-4">
                  <span className="grid h-10 w-10 place-items-center rounded-xl border border-line bg-ink text-fg">
                    <Icon size={17} />
                  </span>
                  <span>
                    <span className="block text-xs text-faint">{label}</span>
                    <span className="block text-[15px]">{value}</span>
                  </span>
                </span>
                <ArrowUpRight size={16} className="text-faint transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
            ))}
            <a href={profile.resumeUrl} download="Bharat-Rathod-Resume.pdf" className="btn-primary mt-3 w-full !py-3.5">
              <FileDown size={16} /> Download resume (PDF)
            </a>
          </Reveal>

          <Reveal delay={0.08}>
            <form onSubmit={onSubmit} noValidate className="glass rounded-[24px] p-6 sm:p-8" aria-describedby="cf-status">
              <div className="grid gap-5 sm:grid-cols-2">
                {field("name", "Your name", "text", "name")}
                {field("email", "Your email", "email", "email")}
              </div>
              <div className="mt-5">{field("subject", "Subject")}</div>
              <div className="mt-5">
                <label htmlFor="cf-message" className="mb-2 flex items-center justify-between text-sm text-muted">
                  Message <span className="font-mono text-[11px] text-faint">{form.message.length}/{limits.message}</span>
                </label>
                <textarea
                  id="cf-message"
                  name="message"
                  rows={6}
                  value={form.message}
                  onChange={set("message")}
                  maxLength={limits.message}
                  aria-invalid={!!errors.message}
                  aria-describedby={errors.message ? "cf-message-err" : undefined}
                  className={`w-full resize-y rounded-xl border bg-ink/70 px-4 py-3 text-[15px] text-fg outline-none transition-colors focus:border-iris/70 ${
                    errors.message ? "border-red-400/60" : "border-line-strong"
                  }`}
                />
                {errors.message && (
                  <p id="cf-message-err" className="mt-1.5 text-xs text-red-300">
                    {errors.message}
                  </p>
                )}
              </div>
              {/* Honeypot for bots: hidden from people and screen readers. */}
              <div className="absolute -left-[9999px] h-0 w-0 overflow-hidden" aria-hidden>
                <label htmlFor="cf-website">Website</label>
                <input id="cf-website" name="website" tabIndex={-1} autoComplete="off" value={form.website} onChange={set("website")} />
              </div>

              <div className="mt-6 flex flex-col-reverse items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div id="cf-status" role="status" aria-live="polite" className="text-sm">
                  {status.kind === "sent" && (
                    <span className="inline-flex items-center gap-2 text-mint">
                      <CheckCircle2 size={16} /> {status.msg}
                    </span>
                  )}
                  {status.kind === "error" && (
                    <span className="inline-flex flex-wrap items-center gap-x-2 gap-y-1 text-red-300">
                      <AlertCircle size={16} /> {status.msg}
                      <a href={mailtoHref(profile.email, form)} className="text-fg underline underline-offset-4">
                        Send it by email instead
                      </a>
                    </span>
                  )}
                  {status.kind === "sending" && <span className="text-faint">The server may take up to a minute to wake up.</span>}
                </div>
                <button type="submit" disabled={status.kind === "sending"} className="btn-primary shrink-0 disabled:opacity-60">
                  {status.kind === "sending" ? <Loader2 size={16} className="animate-spin" /> : <Send size={15} />}
                  {status.kind === "sending" ? "Sending" : "Send message"}
                </button>
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
