import { useEffect, useRef, useState } from "react";
import { z } from "zod";
import { EMAIL } from "./content";

const schema = z.object({
  name: z.string().trim().min(1, "Enter your name").max(100, "Keep your name under 100 characters"),
  email: z.string().trim().email("Enter an email like you@business.com").max(255, "That email is too long"),
  phone: z.string().trim().max(20, "Keep the phone number under 20 characters").optional().or(z.literal("")),
  message: z.string().trim().min(1, "Tell me a little about your business").max(2000, "Keep the message under 2,000 characters"),
});

type Fields = { name: string; email: string; phone: string; message: string };
const empty: Fields = { name: "", email: "", phone: "", message: "" };

const ContactForm = ({ draft }: { draft: string }) => {
  const [form, setForm] = useState<Fields>({ ...empty, message: draft });
  const [errors, setErrors] = useState<Partial<Fields>>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "fallback">("idle");
  const lastDraft = useRef(draft);

  // Keep the pre-written message in step with the storefront until the visitor edits it.
  useEffect(() => {
    setForm((f) => (f.message === lastDraft.current ? { ...f, message: draft } : f));
    lastDraft.current = draft;
  }, [draft]);

  const set = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
    setErrors((x) => ({ ...x, [name]: undefined }));
  };

  const mailto = `mailto:${EMAIL}?subject=${encodeURIComponent(`Website inquiry from ${form.name}`)}&body=${encodeURIComponent(
    `${form.message}\n\nName: ${form.name}\nEmail: ${form.email}${form.phone ? `\nPhone: ${form.phone}` : ""}`
  )}`;

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const result = schema.safeParse(form);
    if (!result.success) {
      const next: Partial<Fields> = {};
      result.error.errors.forEach((x) => {
        const key = x.path[0] as keyof Fields;
        next[key] ??= x.message;
      });
      setErrors(next);
      document.getElementById(`f-${Object.keys(next)[0]}`)?.focus();
      return;
    }
    setStatus("sending");
    try {
      const { supabase } = await import("@/integrations/supabase/client");
      const { error } = await supabase.functions.invoke("send-contact-email", { body: form });
      if (error) throw error;
      setStatus("sent");
    } catch (err) {
      console.error("Contact form failed:", err);
      // Open the visitor's email app with everything filled in, so no lead is lost.
      setStatus("fallback");
      window.location.href = mailto;
    }
  };

  if (status === "sent") {
    return (
      <div className="form form-done" role="status">
        <h3>Message sent</h3>
        <p>Thanks, {form.name.trim().split(" ")[0]}. I'll reply to {form.email.trim()} within 48 hours.</p>
      </div>
    );
  }

  const field = (key: keyof Fields, label: string, props: React.InputHTMLAttributes<HTMLInputElement>) => (
    <div className="field">
      <label htmlFor={`f-${key}`}>{label}</label>
      <input id={`f-${key}`} name={key} value={form[key]} onChange={set} aria-invalid={!!errors[key]} aria-describedby={errors[key] ? `e-${key}` : undefined} {...props} />
      {errors[key] && <p className="field-error" id={`e-${key}`}>{errors[key]}</p>}
    </div>
  );

  return (
    <form className="form" onSubmit={submit} noValidate>
      {field("name", "Your name", { autoComplete: "name" })}
      <div className="field-pair">
        {field("email", "Email", { type: "email", autoComplete: "email" })}
        {field("phone", "Phone (optional)", { type: "tel", autoComplete: "tel" })}
      </div>
      <div className="field">
        <label htmlFor="f-message">Message</label>
        <textarea id="f-message" name="message" rows={5} value={form.message} onChange={set} aria-invalid={!!errors.message} aria-describedby={errors.message ? "e-message" : undefined} />
        {errors.message && <p className="field-error" id="e-message">{errors.message}</p>}
      </div>
      <button className="btn" type="submit" disabled={status === "sending"}>
        {status === "sending" ? "Sending…" : "Send message"}
      </button>
      {status === "fallback" && (
        <p className="field-error" role="alert">
          The form didn't go through. Your email app should open with the message ready to send. If it doesn't, <a href={mailto}>email it to me here</a>.
        </p>
      )}
    </form>
  );
};

export default ContactForm;
