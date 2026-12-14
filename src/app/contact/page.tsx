"use client";

import { useState } from "react";
import { Mail, CheckCircle2, AlertCircle, Loader2 } from "lucide-react";

export default function ContactPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (honeypot) return; // bot trap
    if (message.trim().length < 5) {
      setStatus("error");
      setErrorMsg("Please enter a brief message (at least 5 characters).");
      return;
    }

    setStatus("sending");
    setErrorMsg("");

    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: "9acae0a6-0e05-42fb-bb2c-300520b6aecb",
          subject: `[TallyRio Contact] Message from ${name.trim()}`,
          from_name: "TallyRio Contact Form",
          name: name.trim(),
          email: email.trim(),
          message: message.trim(),
          botcheck: honeypot,
        }),
      });

      const data = await res.json().catch(() => ({}));
      if (res.ok && data.success) {
        setStatus("sent");
        setName("");
        setEmail("");
        setMessage("");
      } else {
        throw new Error(data.message || "Could not send message right now.");
      }
    } catch (err) {
      setStatus("error");
      setErrorMsg(
        err instanceof Error
          ? err.message
          : "Could not deliver automatically right now. Please email us directly at support@tallyrio.com."
      );
    }
  };

  return (
    <div className="mx-auto max-w-2xl px-4 py-12 sm:px-6">
      <h1 className="text-3xl font-extrabold text-[#2c3e50]">Contact TallyRio</h1>
      <p className="mt-2 text-sm text-[#5a6272]">
        Have a suggestion for a new calculator, spotted a tax/fee update, or want an embed widget? Send us a message
        directly below or email{" "}
        <a href="mailto:support@tallyrio.com" className="font-semibold text-[#1b809e] underline">
          support@tallyrio.com
        </a>.
      </p>

      {status === "sent" ? (
        <div className="mt-6 rounded-2xl border border-emerald-200 bg-emerald-50 p-6 text-emerald-950">
          <div className="flex items-center gap-2 font-bold">
            <CheckCircle2 className="h-5 w-5 text-emerald-600" />
            Message Sent Successfully!
          </div>
          <p className="mt-2 text-sm">
            Thank you for reaching out. Your message has been delivered to <strong>support@tallyrio.com</strong> and we
            will reply as soon as possible.
          </p>
          <button
            type="button"
            onClick={() => setStatus("idle")}
            className="mt-4 rounded-lg border border-emerald-300 bg-white px-4 py-2 text-xs font-bold text-emerald-900 hover:bg-emerald-100"
          >
            Send Another Message
          </button>
        </div>
      ) : (
        <form
          onSubmit={handleSubmit}
          className="mt-6 space-y-4 rounded-2xl border border-[#dee2e6] bg-white p-6 shadow-sm"
        >
          {/* Hidden anti-spam honeypot field */}
          <input
            type="text"
            name="_honey"
            value={honeypot}
            onChange={(e) => setHoneypot(e.target.value)}
            tabIndex={-1}
            autoComplete="off"
            aria-hidden="true"
            className="hidden"
          />

          {status === "error" && (
            <div className="flex items-start gap-2 rounded-lg border border-rose-200 bg-rose-50 p-3 text-xs text-rose-800">
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-600" />
              <span>{errorMsg}</span>
            </div>
          )}

          <div>
            <label className="block text-xs font-semibold text-[#2c3e50]">Your Name</label>
            <input
              required
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Alex Morgan"
              className="mt-1 w-full rounded-lg border border-[#ced4da] px-3 py-2 text-sm focus:border-[#1b809e] focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#2c3e50]">Email Address</label>
            <input
              required
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="alex@example.com"
              className="mt-1 w-full rounded-lg border border-[#ced4da] px-3 py-2 text-sm focus:border-[#1b809e] focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#2c3e50]">Message / Calculator Request</label>
            <textarea
              required
              rows={4}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Tell us which calculator or rate update you'd like to see..."
              className="mt-1 w-full rounded-lg border border-[#ced4da] px-3 py-2 text-sm focus:border-[#1b809e] focus:outline-none"
            />
          </div>
          <button
            type="submit"
            disabled={status === "sending"}
            className="inline-flex items-center gap-2 rounded-lg bg-[#1b809e] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#18708c] disabled:opacity-60 transition"
          >
            {status === "sending" ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Sending...
              </>
            ) : (
              <>
                <Mail className="h-4 w-4" />
                Send Message
              </>
            )}
          </button>
        </form>
      )}
    </div>
  );
}
