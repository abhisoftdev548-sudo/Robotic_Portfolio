"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { site } from "@/data/site";

const ENDPOINT = process.env.NEXT_PUBLIC_FORMSPREE_ENDPOINT ?? "";
const FIELDS = [
  { name: "name", label: "Name", placeholder: "Your Name", type: "text", auto: "name" },
  { name: "email", label: "Email", placeholder: "Your Email", type: "email", auto: "email" },
  { name: "subject", label: "Subject", placeholder: "Subject", type: "text", auto: "off" },
  { name: "message", label: "Message", placeholder: "Tell me about your project...", type: "textarea", auto: "off" },
] as const;
type Errors = Partial<Record<string, string>>;

export default function Contact() {
  const [errors, setErrors] = useState<Errors>({});
  const [state, setState] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [problem, setProblem] = useState("");

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (state === "sending") return;
    const form = e.currentTarget;
    const data = new FormData(form);
    const next: Errors = {};
    for (const f of FIELDS) {
      const v = String(data.get(f.name) ?? "").trim();
      if (!v) next[f.name] = `Enter your ${f.label.toLowerCase()}.`;
      else if (f.name === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) next[f.name] = "Enter a valid email, like you@example.com.";
      else if (f.name === "message" && v.length < 10) next[f.name] = "Write at least 10 characters.";
    }
    setErrors(next);
    setState("idle");
    const first = Object.keys(next)[0];
    if (first) return form.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();

    const fail = (msg: string) => { setProblem(msg); setState("error"); };
    if (!ENDPOINT || ENDPOINT.includes("your_form_id"))
      return fail("The contact form isn't set up yet. Please reach out on LinkedIn.");
    setState("sending");
    try {
      const res = await fetch(ENDPOINT, { method: "POST", body: data, headers: { Accept: "application/json" }, signal: AbortSignal.timeout(15000) });
      if (!res.ok) throw new Error();
      form.reset();
      setState("sent");
    } catch {
      fail("Your message didn't send. Check your connection and try again.");
    }
  }

  return (
    <div>
      <div className="grid gap-6">
        <div>
          <a href={site.linkedin} target="_blank" rel="noopener noreferrer" className="btn-ghost">Message me on LinkedIn ↗</a>
        </div>
        <form noValidate onSubmit={submit} className="rounded-xl border border-line bg-card p-6 sm:p-8">
          <div className="grid gap-5 sm:grid-cols-2">
            {FIELDS.map((f) => {
              const err = errors[f.name];
              const props = {
                id: f.name, name: f.name, className: "field", required: true, autoComplete: f.auto, placeholder: f.placeholder,
                "aria-invalid": !!err, "aria-describedby": err ? `${f.name}-error` : undefined,
              };
              return (
                <div key={f.name} className={f.name === "subject" || f.name === "message" ? "sm:col-span-2" : ""}>
                  <label htmlFor={f.name} className="text-sm font-medium">{f.label}</label>
                  {f.type === "textarea" ? <textarea rows={5} {...props} data-lenis-prevent /> : <input type={f.type} {...props} />}
                  {err && <p id={`${f.name}-error`} className="mt-1.5 text-sm text-violet">{err}</p>}
                </div>
              );
            })}
          </div>
          <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
          <motion.button whileTap={{ scale: 0.97 }} type="submit" disabled={state === "sending"} className="btn-primary mt-6 w-full disabled:opacity-60 sm:w-auto">
            {state === "sending" ? "Sending…" : "Send Message"}
          </motion.button>
          <div aria-live="polite">
            {state === "sent" && <p className="mt-4 rounded-xl border border-violet p-4">Message sent. Thank you — I&apos;ll reply by email.</p>}
            {state === "error" && <p className="mt-4 rounded-xl border border-white p-4">{problem}</p>}
          </div>
        </form>
      </div>
    </div>
  );
}
