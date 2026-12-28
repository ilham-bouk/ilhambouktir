import { useState } from "react";
import { Loader2, Send } from "lucide-react";
import { site } from "../../data/site.js";
import Button from "../ui/Button.jsx";

const ENDPOINT = "https://api.web3forms.com/submit";
const KEY = import.meta.env.VITE_WEB3FORMS_KEY;

const fieldClass =
  "mt-2 block w-full rounded-md border border-border bg-surface-2 px-3 py-2.5 text-text transition hover:border-brand";

const projectTypes = [...site.services.map((s) => s.title), "Something else"];

export default function ContactForm() {
  const [status, setStatus] = useState("idle"); // idle | sending | success | error
  const [message, setMessage] = useState("");

  function handleChange() {
    if (status === "success" || status === "error") {
      setStatus("idle");
      setMessage("");
    }
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (status === "sending") return;

    const form = e.currentTarget;
    if (!KEY) {
      setStatus("error");
      setMessage(
        `The form is not configured yet. Please email me at ${site.email}.`
      );
      return;
    }

    const data = Object.fromEntries(new FormData(form));
    setStatus("sending");
    setMessage("Sending your message…");

    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 15000);

    try {
      const res = await fetch(ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          ...data,
          project_type: data.project_type || "Not specified",
          access_key: KEY,
          subject: `New message from ${data.name} (portfolio)`,
          from_name: "Portfolio contact form",
        }),
        signal: controller.signal,
      });
      const json = await res.json();

      if (!res.ok || !json.success) throw new Error(json.message);

      form.reset();
      setStatus("success");
      setMessage("Thank you! Your message was sent, and I'll reply soon.");
    } catch {
      setStatus("error");
      setMessage(
        `Something went wrong, and your message was not sent. Please try again or email me at ${site.email}.`
      );
    } finally {
      clearTimeout(timer);
    }
  }

  const sending = status === "sending";

  const tone =
    status === "error"
      ? "text-red-700 dark:text-red-400"
      : status === "success"
        ? "text-green-700 dark:text-green-400"
        : "text-muted";

  return (
    <form
      onSubmit={handleSubmit}
      onChange={handleChange}
      className="rounded-xl border border-border bg-bg p-6 shadow-sm sm:p-8"
    >
      {/* Honeypot */}
      <input
        type="checkbox"
        name="botcheck"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="hidden"
      />

      <p className="mb-5 text-sm text-muted">Name, email and message are required.</p>

      <div className="space-y-5">
        <label className="block font-semibold">
          Name
          <input
            type="text"
            name="name"
            required
            maxLength={100}
            autoComplete="name"
            className={fieldClass}
          />
        </label>

        <label className="block font-semibold">
          Email
          <input
            type="email"
            name="email"
            required
            maxLength={254}
            autoComplete="email"
            className={fieldClass}
          />
        </label>

        <label className="block font-semibold">
          Project type (optional)
          <select name="project_type" defaultValue="" className={fieldClass}>
            <option value="">Choose one</option>
            {projectTypes.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </label>

        <label className="block font-semibold">
          Message
          <textarea
            name="message"
            required
            rows={6}
            maxLength={5000}
            className={`${fieldClass} resize-y`}
          />
        </label>
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-4">
        <Button type="submit" aria-disabled={sending}>
          {sending ? (
            <Loader2
              aria-hidden="true"
              size={18}
              className="motion-safe:animate-spin"
            />
          ) : (
            <Send aria-hidden="true" size={18} />
          )}
          {sending ? "Sending…" : "Send message"}
        </Button>

        <p
          role="status"
          aria-live="polite"
          className={`flex-1 font-semibold ${tone}`}
        >
          {status !== "idle" && message}
        </p>
      </div>
    </form>
  );
}