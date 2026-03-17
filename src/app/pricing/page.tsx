import type { Metadata } from "next";
import Button from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Pricing",
  description:
    "FLOWEREADY SaaS pricing coming soon. Request early access to our salon training management platform.",
};

export default function PricingPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-black pb-20 pt-24">
        <div className="mx-auto max-w-7xl px-6 text-center lg:px-8">
          <p className="mb-4 text-[12px] font-semibold uppercase tracking-[0.3em] text-gold">
            Pricing
          </p>
          <h1 className="text-4xl font-semibold tracking-tight text-cream sm:text-5xl">
            Simple, transparent pricing
          </h1>
          <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-text-secondary">
            We&apos;re finalizing our SaaS plans. Get on the early access list
            to lock in founding member rates.
          </p>
        </div>
      </section>

      {/* SaaS pricing coming soon */}
      <section className="border-t border-dark-border bg-dark py-28">
        <div className="mx-auto max-w-4xl px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-sm border border-dashed border-gold/30 bg-dark-card p-12 text-center md:p-16">
            {/* Gold glow */}
            <div className="pointer-events-none absolute left-1/2 top-0 -translate-x-1/2">
              <div className="h-[200px] w-[400px] rounded-full bg-gold/[0.04] blur-[80px]" />
            </div>

            <div className="relative">
              <div className="mx-auto mb-6 inline-flex border border-gold/30 bg-gold-muted px-5 py-2 text-[12px] font-semibold uppercase tracking-[0.15em] text-gold">
                Coming Soon
              </div>
              <h2 className="text-3xl font-semibold tracking-tight text-cream">
                SaaS platform pricing
              </h2>
              <p className="mx-auto mt-4 max-w-md text-base leading-relaxed text-text-secondary">
                Monthly and annual plans for salon owners, independent educators,
                and multi-location brands. Founding members get locked-in rates.
              </p>
              <div className="mt-10">
                <Button href="/contact" size="lg">
                  Request Early Access
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Training program pricing context */}
      <section className="border-t border-dark-border bg-black py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="mb-4 text-[12px] font-semibold uppercase tracking-[0.3em] text-gold">
              For Reference
            </p>
            <h2 className="text-3xl font-semibold tracking-tight text-cream">
              Training program tuition
            </h2>
            <p className="mx-auto mt-4 max-w-lg text-base text-text-secondary">
              Here&apos;s what salons typically charge trainees for structured
              assistant programs powered by FLOWEREADY.
            </p>
          </div>

          <div className="mt-16 grid gap-6 md:grid-cols-2">
            {/* Pay in full */}
            <div className="rounded-sm border border-dark-border bg-dark-card p-10">
              <p className="text-[12px] font-semibold uppercase tracking-[0.2em] text-text-muted">
                Pay in Full
              </p>
              <div className="mt-4 flex items-baseline gap-1">
                <span className="text-5xl font-semibold text-cream">
                  $4,500
                </span>
              </div>
              <p className="mt-2 text-sm text-text-muted">
                One-time payment for the full 12-week program
              </p>
              <div className="my-8 h-px bg-dark-border" />
              <ul className="space-y-3">
                {[
                  "Full 12-week structured curriculum",
                  "Dual-axis skill evaluations",
                  "Access to digital handbook",
                  "Floor Ready certification",
                  "Best overall value",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm text-text-secondary">
                    <svg className="mt-0.5 h-4 w-4 shrink-0 text-gold/60" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5" />
                    </svg>
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            {/* Payment plan */}
            <div className="rounded-sm border border-gold/40 bg-dark-card p-10">
              <div className="flex items-center justify-between">
                <p className="text-[12px] font-semibold uppercase tracking-[0.2em] text-gold">
                  Payment Plan
                </p>
                <span className="border border-gold/30 bg-gold-muted px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.1em] text-gold">
                  Most Popular
                </span>
              </div>
              <div className="mt-4 flex items-baseline gap-1">
                <span className="text-5xl font-semibold text-cream">
                  $1,650
                </span>
                <span className="text-base text-text-muted">/month</span>
              </div>
              <p className="mt-2 text-sm text-text-muted">
                3 monthly payments over the course of the program
              </p>
              <div className="my-8 h-px bg-dark-border" />
              <ul className="space-y-3">
                {[
                  "Full 12-week structured curriculum",
                  "Dual-axis skill evaluations",
                  "Access to digital handbook",
                  "Floor Ready certification",
                  "Flexible 3-month payment schedule",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm text-text-secondary">
                    <svg className="mt-0.5 h-4 w-4 shrink-0 text-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5" />
                    </svg>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="border-t border-dark-border bg-dark py-28">
        <div className="mx-auto max-w-3xl px-6 text-center lg:px-8">
          <h2 className="text-3xl font-semibold tracking-tight text-cream">
            Be the first to know when we launch
          </h2>
          <p className="mx-auto mt-4 max-w-md text-base text-text-secondary">
            Request early access and we&apos;ll reach out with founding member
            pricing as soon as the SaaS platform is live.
          </p>
          <div className="mt-10">
            <Button href="/contact" size="lg">
              Request Early Access
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
