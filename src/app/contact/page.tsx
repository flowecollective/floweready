import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Request a demo of FLOWEREADY, the salon training management platform. We'll get back to you within 24 hours.",
};

export default function ContactPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-black pb-20 pt-24">
        <div className="mx-auto max-w-7xl px-6 text-center lg:px-8">
          <p className="mb-4 text-[12px] font-semibold uppercase tracking-[0.3em] text-gold">
            Get In Touch
          </p>
          <h1 className="text-4xl font-semibold tracking-tight text-cream sm:text-5xl">
            Request a demo
          </h1>
          <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-text-secondary">
            Tell us about your salon and training goals. We&apos;ll walk you
            through how FLOWEREADY can structure and streamline your program.
          </p>
        </div>
      </section>

      {/* Form */}
      <section className="border-t border-dark-border bg-dark py-28">
        <div className="mx-auto max-w-2xl px-6 lg:px-8">
          <ContactForm />
        </div>
      </section>
    </>
  );
}
