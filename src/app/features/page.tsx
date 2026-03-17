import type { Metadata } from "next";
import Button from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Features",
  description:
    "Explore FLOWEREADY's dual-axis skill tracking, smart scheduling, progress dashboards, and digital handbook for salon training programs.",
};

const traineeFeatures = [
  {
    title: "Skill Progression Dashboard",
    description:
      "Trainees see exactly where they stand on every skill. The dual-axis model shows both technique quality and timing speed, so there\u2019s never any guessing about what to work on next.",
  },
  {
    title: "Practice Timer",
    description:
      "Built-in timing tools help trainees track their speed on each service. As they practice, the system captures progress toward timing benchmarks automatically.",
  },
  {
    title: "Schedule View",
    description:
      "See upcoming training sessions, floor time, and educator check-ins all in one calendar. No more confusion about where to be and when.",
  },
  {
    title: "Digital Handbook",
    description:
      "Access the full training handbook from any device. Standards, protocols, product knowledge, and expectations are always just a tap away.",
  },
  {
    title: "Tuition Tracking",
    description:
      "Trainees can see their tuition balance, payment history, and upcoming payment schedule. Full transparency, no awkward conversations.",
  },
];

const educatorFeatures = [
  {
    title: "Cohort Management",
    description:
      "Manage multiple trainees across cohorts. See who\u2019s on track, who needs extra support, and where the program stands as a whole.",
  },
  {
    title: "Skill Evaluation",
    description:
      "Evaluate trainee skills with a structured rubric across both technique and timing axes. Each assessment feeds directly into the trainee\u2019s progression record.",
  },
  {
    title: "Coaching Notes",
    description:
      "Attach notes to individual evaluations and training sessions. Build a coaching history that tracks not just scores, but context and growth over time.",
  },
  {
    title: "SMS Notifications",
    description:
      "Send schedule reminders, session confirmations, and program updates directly to trainees via SMS. Keep everyone aligned without chasing people down.",
  },
  {
    title: "Progress Overview",
    description:
      "A bird\u2019s-eye view of your entire program. See aggregate skill levels, identify common gaps, and make data-informed decisions about curriculum adjustments.",
  },
];

const techniqueStages = [
  { stage: "Not Started", description: "Skill has not been introduced yet" },
  { stage: "Learning", description: "Understanding theory and fundamentals" },
  { stage: "Mannequin", description: "Practicing on mannequin heads" },
  { stage: "Model", description: "Working on live models with supervision" },
  { stage: "Floor Ready", description: "Cleared to perform independently" },
];

const timingStages = [
  { stage: "Not Started", description: "No timing data captured yet" },
  { stage: "Building", description: "Learning the steps, speed is secondary" },
  { stage: "On Pace", description: "Approaching target time windows" },
  { stage: "Competent", description: "Consistently hitting time benchmarks" },
  { stage: "Floor Ready", description: "Speed meets professional standards" },
];

export default function FeaturesPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-black pb-20 pt-24">
        <div className="mx-auto max-w-7xl px-6 text-center lg:px-8">
          <p className="mb-4 text-[12px] font-semibold uppercase tracking-[0.3em] text-gold">
            Platform Features
          </p>
          <h1 className="text-4xl font-semibold tracking-tight text-cream sm:text-5xl">
            Everything your training program needs
          </h1>
          <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-text-secondary">
            Two perspectives, one platform. FLOWEREADY gives trainees and
            educators the tools they need to make training structured,
            transparent, and effective.
          </p>
        </div>
      </section>

      {/* For Trainees */}
      <section className="border-t border-dark-border bg-dark py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mb-16">
            <p className="mb-3 text-[12px] font-semibold uppercase tracking-[0.3em] text-gold">
              Trainee Experience
            </p>
            <h2 className="text-3xl font-semibold tracking-tight text-cream">
              For trainees
            </h2>
            <p className="mt-4 max-w-lg text-base text-text-secondary">
              Clear visibility into their own progress, schedule, and
              expectations. No more wondering if they&apos;re on track.
            </p>
          </div>

          <div className="stagger grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {traineeFeatures.map((feature) => (
              <div
                key={feature.title}
                className="rounded-sm border border-dark-border bg-dark-card p-8 transition-all duration-300 hover:border-gold/20"
              >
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

      {/* For Educators */}
      <section className="border-t border-dark-border bg-black py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mb-16">
            <p className="mb-3 text-[12px] font-semibold uppercase tracking-[0.3em] text-gold">
              Educator Experience
            </p>
            <h2 className="text-3xl font-semibold tracking-tight text-cream">
              For educators
            </h2>
            <p className="mt-4 max-w-lg text-base text-text-secondary">
              Tools to manage cohorts, evaluate skills with structure, and keep
              your program running smoothly.
            </p>
          </div>

          <div className="stagger grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {educatorFeatures.map((feature) => (
              <div
                key={feature.title}
                className="rounded-sm border border-dark-border bg-dark-card p-8 transition-all duration-300 hover:border-gold/20"
              >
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

      {/* Dual-axis model */}
      <section className="border-t border-dark-border bg-dark py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="mb-4 text-[12px] font-semibold uppercase tracking-[0.3em] text-gold">
              The FLOWEREADY Model
            </p>
            <h2 className="text-3xl font-semibold tracking-tight text-cream sm:text-4xl">
              Dual-axis skill progression
            </h2>
            <p className="mx-auto mt-6 max-w-lg text-base leading-relaxed text-text-secondary">
              Every skill is evaluated on two independent axes. A trainee
              might have great technique but need more speed, or vice versa.
              Both must reach Floor Ready for certification.
            </p>
          </div>

          <div className="mt-20 grid gap-6 md:grid-cols-2">
            {/* Technique axis */}
            <div className="rounded-sm border border-dark-border bg-dark-card p-10">
              <h3 className="mb-8 text-[12px] font-semibold uppercase tracking-[0.2em] text-gold">
                Technique Axis
              </h3>
              <div className="space-y-5">
                {techniqueStages.map((item, i) => (
                  <div key={item.stage} className="flex items-start gap-4">
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center border border-gold/30 bg-gold-muted text-xs font-semibold text-gold">
                      {i + 1}
                    </div>
                    <div>
                      <p className="font-medium text-cream">{item.stage}</p>
                      <p className="text-sm text-text-muted">
                        {item.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Timing axis */}
            <div className="rounded-sm border border-dark-border bg-dark-card p-10">
              <h3 className="mb-8 text-[12px] font-semibold uppercase tracking-[0.2em] text-gold">
                Timing Axis
              </h3>
              <div className="space-y-5">
                {timingStages.map((item, i) => (
                  <div key={item.stage} className="flex items-start gap-4">
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center border border-gold/30 bg-gold-muted text-xs font-semibold text-gold">
                      {i + 1}
                    </div>
                    <div>
                      <p className="font-medium text-cream">{item.stage}</p>
                      <p className="text-sm text-text-muted">
                        {item.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="border-t border-dark-border bg-black py-28">
        <div className="mx-auto max-w-3xl px-6 text-center lg:px-8">
          <h2 className="text-3xl font-semibold tracking-tight text-cream">
            See FLOWEREADY in action
          </h2>
          <p className="mx-auto mt-4 max-w-md text-base text-text-secondary">
            Book a walkthrough and see how FLOWEREADY can structure your salon&apos;s
            training program.
          </p>
          <div className="mt-10">
            <Button href="/contact" size="lg">
              Get a Demo
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
