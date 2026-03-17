"use client";

import { useState, type FormEvent } from "react";

const teamSizes = ["1-5", "6-10", "11-20", "20+"];

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="rounded-sm border border-dark-border bg-dark-card p-12 text-center">
        <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center border border-gold/30 bg-gold-muted">
          <svg className="h-8 w-8 text-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5" />
          </svg>
        </div>
        <h2 className="text-2xl font-semibold text-cream">
          Thanks for reaching out
        </h2>
        <p className="mx-auto mt-4 max-w-sm text-base text-text-secondary">
          We&apos;ll get back to you within 24 hours to schedule your demo
          walkthrough.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-sm border border-dark-border bg-dark-card p-8 md:p-12"
    >
      <div className="space-y-6">
        {/* Name */}
        <div>
          <label
            htmlFor="name"
            className="mb-2 block text-[13px] font-medium uppercase tracking-[0.05em] text-text-secondary"
          >
            Your name
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            className="w-full border border-dark-border bg-dark px-4 py-3 text-cream placeholder:text-text-muted focus:border-gold focus:outline-none"
            placeholder="Jane Smith"
          />
        </div>

        {/* Email */}
        <div>
          <label
            htmlFor="email"
            className="mb-2 block text-[13px] font-medium uppercase tracking-[0.05em] text-text-secondary"
          >
            Email address
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            className="w-full border border-dark-border bg-dark px-4 py-3 text-cream placeholder:text-text-muted focus:border-gold focus:outline-none"
            placeholder="jane@yoursalon.com"
          />
        </div>

        {/* Salon name */}
        <div>
          <label
            htmlFor="salon"
            className="mb-2 block text-[13px] font-medium uppercase tracking-[0.05em] text-text-secondary"
          >
            Salon name
          </label>
          <input
            id="salon"
            name="salon"
            type="text"
            required
            className="w-full border border-dark-border bg-dark px-4 py-3 text-cream placeholder:text-text-muted focus:border-gold focus:outline-none"
            placeholder="Studio Bloom"
          />
        </div>

        {/* Team size */}
        <div>
          <label
            htmlFor="teamSize"
            className="mb-2 block text-[13px] font-medium uppercase tracking-[0.05em] text-text-secondary"
          >
            Team size
          </label>
          <select
            id="teamSize"
            name="teamSize"
            required
            className="w-full appearance-none border border-dark-border bg-dark px-4 py-3 text-cream focus:border-gold focus:outline-none"
          >
            <option value="">Select team size</option>
            {teamSizes.map((size) => (
              <option key={size} value={size}>
                {size} people
              </option>
            ))}
          </select>
        </div>

        {/* Message */}
        <div>
          <label
            htmlFor="message"
            className="mb-2 block text-[13px] font-medium uppercase tracking-[0.05em] text-text-secondary"
          >
            Tell us about your training goals
          </label>
          <textarea
            id="message"
            name="message"
            rows={4}
            className="w-full border border-dark-border bg-dark px-4 py-3 text-cream placeholder:text-text-muted focus:border-gold focus:outline-none"
            placeholder="What does your current training look like? What are you hoping to improve?"
          />
        </div>
      </div>

      <button
        type="submit"
        className="mt-8 w-full bg-gold px-8 py-4 text-[13px] font-semibold uppercase tracking-[0.1em] text-black transition-all duration-200 hover:bg-gold-light active:bg-gold-dark"
      >
        Request a Demo
      </button>

      <p className="mt-4 text-center text-xs text-text-muted">
        We&apos;ll get back to you within 24 hours. No spam, ever.
      </p>
    </form>
  );
}
