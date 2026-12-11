"use client";

import { useState } from "react";
import { Mail, CheckCircle2 } from "lucide-react";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <div className="mx-auto max-w-2xl px-4 py-12 sm:px-6">
      <h1 className="text-3xl font-extrabold text-slate-900">Contact TallyRio</h1>
      <p className="mt-2 text-sm text-slate-600">
        Have a suggestion for a new calculator, spotted a fee update, or want to report a bug? Reach us directly at{" "}
        <a href="mailto:support@tallyrio.com" className="font-semibold text-teal-700 underline">
          support@tallyrio.com
        </a>{" "}
        or use the form below.
      </p>

      {submitted ? (
        <div className="mt-6 rounded-2xl border border-emerald-200 bg-emerald-50 p-6 text-emerald-900">
          <div className="flex items-center gap-2 font-bold">
            <CheckCircle2 className="h-5 w-5 text-emerald-600" />
            Message Ready!
          </div>
          <p className="mt-2 text-sm">
            Thank you for reaching out. For fastest response, you can also email us directly at <strong>support@tallyrio.com</strong>.
          </p>
        </div>
      ) : (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            setSubmitted(true);
          }}
          className="mt-6 space-y-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
        >
          <div>
            <label className="block text-xs font-semibold text-slate-700">Your Name</label>
            <input required type="text" placeholder="Alex Morgan" className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm" />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700">Email Address</label>
            <input required type="email" placeholder="alex@example.com" className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm" />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700">Message / Calculator Request</label>
            <textarea required rows={4} placeholder="Tell us which calculator or feature you'd like to see..." className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm" />
          </div>
          <button
            type="submit"
            className="inline-flex items-center gap-2 rounded-xl bg-teal-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-teal-800 transition"
          >
            <Mail className="h-4 w-4" />
            Send Message
          </button>
        </form>
      )}
    </div>
  );
}
