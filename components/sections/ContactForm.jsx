"use client";

import { useState } from "react";
import { IconArrowRight, IconCheck } from "@/components/ui/Icons";

const PROJECT_TYPES = [
  "Website Design & Development",
  "Mobile App Development",
  "SEO",
  "Email Marketing",
  "Social Media Marketing",
  "Custom Web Application",
  "WordPress Website",
  "UI/UX Design",
  "Something else",
];

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="flex flex-col items-center gap-4 py-10 text-center">
        <span className="flex h-14 w-14 items-center justify-center rounded-full bg-green-100 text-green-600">
          <IconCheck width={22} height={22} />
        </span>
        <h2 className="text-xl font-semibold text-slate">Message sent</h2>
        <p className="max-w-sm text-sm leading-relaxed text-slate-soft">
          Thanks for reaching out. Someone from the Nimbus team will reply within one business
          day.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5">
      <h2 className="text-xl font-semibold text-slate">Tell us about your project</h2>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <Field label="Full name" htmlFor="name">
          <input id="name" name="name" type="text" required placeholder="Jamie Rivera" className="form-input" />
        </Field>
        <Field label="Work email" htmlFor="email">
          <input id="email" name="email" type="email" required placeholder="jamie@company.com" className="form-input" />
        </Field>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <Field label="Company" htmlFor="company">
          <input id="company" name="company" type="text" placeholder="Company name" className="form-input" />
        </Field>
        <Field label="Project type" htmlFor="projectType">
          <select id="projectType" name="projectType" required className="form-input" defaultValue="">
            <option value="" disabled>
              Select a service
            </option>
            {PROJECT_TYPES.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </Field>
      </div>

      <Field label="Project details" htmlFor="message">
        <textarea
          id="message"
          name="message"
          required
          rows={5}
          placeholder="What are you trying to build, and what does success look like?"
          className="form-input resize-none"
        />
      </Field>

      <button
        type="submit"
        className="focus-ring group inline-flex w-fit items-center gap-2 rounded-full bg-slate px-7 py-3.5 text-sm font-medium text-white transition-transform hover:-translate-y-0.5"
      >
        Send message
        <IconArrowRight width={16} height={16} className="transition-transform duration-300 group-hover:translate-x-1" />
      </button>

      <style jsx>{`
        .form-input {
          width: 100%;
          border-radius: 1rem;
          border: 1px solid rgba(30, 36, 51, 0.12);
          background: var(--color-background);
          padding: 0.75rem 1rem;
          font-size: 0.9rem;
          color: var(--color-slate);
        }
        .form-input:focus-visible {
          outline: 2px solid var(--color-sky);
          outline-offset: 2px;
        }
      `}</style>
    </form>
  );
}

function Field({ label, htmlFor, children }) {
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={htmlFor} className="text-sm font-medium text-slate">
        {label}
      </label>
      {children}
    </div>
  );
}
