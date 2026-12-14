"use client";

import { useState } from "react";
import { Mail, CheckCircle2, ExternalLink } from "lucide-react";

export default function ContactPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(`[TallyRio] Inquiry from ${name.trim() || "Visitor"}`);
    const body = encodeURIComponent(
      `Name: ${name.trim()}\nReply Email: ${email.trim()}\n\nMessage:\n${message.trim()}`
    );
    return `mailto:support@tallyrio.com?subject=${subject}&body=${body}`;
  };

  return (
    <div className="mx-auto max-w-2xl px-4 py-12 sm:px-6">
      <h1 className="text-3xl font-extrabold text-[#2c3e50]">Contact TallyRio</h1>
      <p className="mt-2 text-sm text-[#5a6272]">
        Have a suggestion for a new calculator, spotted a tax/fee update, or want an embed widget? Email us directly at{" "}
        <a href="mailto:support@tallyrio.com" className="font-semibold text-[#1b809e] underline">
          support@tallyrio.com
        </a>{" "}
        or compose a pre-filled email below (opens your email app — TallyRio stores zero contact data on servers).
      </p>

      {submitted ? (
        <div className="mt-6 rounded-2xl border border-emerald-200 bg-emerald-50 p-6 text-emerald-950">
          <div className="flex items-center gap-2 font-bold">
            <CheckCircle2 className="h-5 w-5 text-emerald-600" />
            Email Draft Opened!
          </div>
          <p className="mt-2 text-sm">
            Your email client should have opened a pre-filled draft to <strong>support@tallyrio.com</strong>. If it
            didn&apos;t open automatically, click below or copy our address directly:
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            <a
              href={buildMailtoHref()}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#1b809e] px-4 py-2 text-xs font-bold text-white hover:bg-[#18708c]"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              Open Email Draft Again
            </a>
            <button
              type="button"
              onClick={() => setSubmitted(false)}
              className="rounded-lg border border-emerald-300 bg-white px-4 py-2 text-xs font-bold text-emerald-900"
            >
              Edit Message
            </button>
          </div>
        </div>
      ) : (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            window.location.href = buildMailtoHref();
            setSubmitted(true);
          }}
          className="mt-6 space-y-4 rounded-2xl border border-[#dee2e6] bg-white p-6 shadow-sm"
        >
          <div>
            <label className="block text-xs font-semibold text-[#2c3e50]">Your Name</label>
            <input
              required
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Alex Morgan"
              className="mt-1 w-full rounded-lg border border-[#ced4da] px-3 py-2 text-sm"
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
              className="mt-1 w-full rounded-lg border border-[#ced4da] px-3 py-2 text-sm"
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
              className="mt-1 w-full rounded-lg border border-[#ced4da] px-3 py-2 text-sm"
            />
          </div>
          <button
            type="submit"
            className="inline-flex items-center gap-2 rounded-lg bg-[#1b809e] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#18708c] transition"
          >
            <Mail className="h-4 w-4" />
            Open Pre-Filled Email to support@tallyrio.com
          </button>
        </form>
      )}
    </div>
  );
}
