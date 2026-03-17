import Button from "@/components/ui/Button";

const features = [
  {
    title: "Skill Tracking",
    description:
      "Dual-axis progression model tracks both technique quality and timing speed. Watch trainees grow from Learning to Floor Ready.",
  },
  {
    title: "Smart Scheduling",
    description:
      "Coordinate training sessions alongside salon floor time. Trainees and educators always know what\u2019s next.",
  },
  {
    title: "Progress Dashboard",
    description:
      "Real-time visibility into every trainee\u2019s journey. Educators see cohort-level insights; trainees see their own growth.",
  },
  {
    title: "Digital Handbook",
    description:
      "Your program handbook lives inside the platform. Standards, protocols, and expectations \u2014 all in one searchable place.",
  },
];

const stats = [
  { value: "12-Week", label: "Structured Programs" },
  { value: "Dual-Axis", label: "Skill Tracking" },
  { value: "Floor Ready", label: "Certification" },
  { value: "Real-Time", label: "Progress Visibility" },
];

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-black">
        {/* Decorative dot pattern — inspired by logo */}
        <div className="pointer-events-none absolute inset-0 opacity-[0.03]">
          <div
            className="h-full w-full"
            style={{
              backgroundImage: "radial-gradient(circle, #ceaa75 1px, transparent 1px)",
              backgroundSize: "32px 32px",
            }}
          />
        </div>

        {/* Gold radial glow behind hero text */}
        <div className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
          <div className="h-[600px] w-[800px] rounded-full bg-gold/[0.04] blur-[120px]" />
        </div>

        <div className="relative mx-auto max-w-7xl px-6 pb-32 pt-28 md:pb-40 md:pt-36 lg:px-8">
          <div className="mx-auto max-w-4xl text-center">
            <p className="mb-8 text-[12px] font-semibold uppercase tracking-[0.3em] text-gold">
              Salon Training Management
            </p>
            <h1 className="text-5xl font-semibold leading-[1.1] tracking-tight text-cream sm:text-6xl md:text-7xl lg:text-8xl">
              Structure the{" "}
              <span className="text-gold-gradient">bloom</span>
            </h1>
            <p className="mx-auto mt-8 max-w-2xl text-lg leading-relaxed text-text-secondary md:text-xl">
              FLOWEREADY gives salon owners and educators the tools to run
              structured training programs, evaluate skill progression, and
              know exactly when each trainee is floor ready.
            </p>
            <div className="mt-12 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
              <Button href="/contact" size="lg">
                Get a Demo
              </Button>
              <Button href="/features" variant="secondary" size="lg">
                See How It Works
              </Button>
            </div>
          </div>
        </div>

        {/* Bottom fade line */}
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-dark-border to-transparent" />
      </section>

      {/* Features preview */}
      <section className="bg-dark py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="mb-4 text-[12px] font-semibold uppercase tracking-[0.3em] text-gold">
              Everything You Need
            </p>
            <h2 className="text-3xl font-semibold tracking-tight text-cream sm:text-4xl">
              One platform for your entire training program
            </h2>
          </div>

          <div className="stagger mt-20 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((feature) => (
              <div
                key={feature.title}
                className="group rounded-sm border border-dark-border bg-dark-card p-8 transition-all duration-300 hover:border-gold/20 hover:bg-dark-hover"
              >
                <div className="mb-5 flex h-10 w-10 items-center justify-center border border-gold/30 bg-gold-muted">
                  <div className="h-2 w-2 rounded-full bg-gold" />
                </div>
                <h3 className="mb-3 text-base font-semibold text-cream">
                  {feature.title}
                </h3>
                <p className="text-sm leading-relaxed text-text-muted">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Social proof / stats */}
      <section className="border-y border-dark-border bg-black py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="mb-4 text-[12px] font-semibold uppercase tracking-[0.3em] text-gold">
              Built Different
            </p>
            <h2 className="text-3xl font-semibold tracking-tight text-cream sm:text-4xl">
              Built by a salon, for salons
            </h2>
            <p className="mx-auto mt-6 max-w-lg text-base leading-relaxed text-text-secondary">
              FLOWEREADY was born inside a real training program. Every feature
              exists because a salon owner or educator needed it on the floor.
            </p>
          </div>

          <div className="mt-20 grid gap-px overflow-hidden rounded-sm border border-dark-border bg-dark-border sm:grid-cols-2 lg:grid-cols-4">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="bg-dark-card p-10 text-center"
              >
                <p className="text-2xl font-semibold text-gold md:text-3xl">
                  {stat.value}
                </p>
                <p className="mt-2 text-[13px] uppercase tracking-[0.1em] text-text-muted">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="bg-dark py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-sm border border-dark-border bg-dark-card px-8 py-20 text-center md:px-16">
            {/* Background gold glow */}
            <div className="pointer-events-none absolute left-1/2 top-0 -translate-x-1/2">
              <div className="h-[300px] w-[500px] rounded-full bg-gold/[0.06] blur-[100px]" />
            </div>

            <div className="relative">
              <h2 className="text-3xl font-semibold tracking-tight text-cream sm:text-4xl">
                Ready to elevate your training program?
              </h2>
              <p className="mx-auto mt-6 max-w-lg text-base leading-relaxed text-text-secondary">
                Join salon owners who are building structured, trackable training
                programs that develop confident, floor-ready stylists.
              </p>
              <div className="mt-10">
                <Button href="/contact" size="lg">
                  Get a Demo
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
