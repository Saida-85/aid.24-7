import Link from "next/link";
import {
  Activity,
  BellRing,
  ClipboardList,
  Clock,
  LayoutGrid,
  ShieldCheck,
} from "lucide-react";

const CAPABILITIES = [
  {
    title: "CLINICAL TRIAGE",
    description:
      "Review symptoms, vitals, and prior notes in one structured intake view.",
    icon: Activity,
    highlighted: true,
  },
  {
    title: "RISK SIGNALS",
    description:
      "Flag urgent red-flag patterns early so patients reach care without delay.",
    icon: BellRing,
    highlighted: false,
  },
  {
    title: "CARE TIMELINE",
    description:
      "Compare lab history and past visits side by side for clearer follow-ups.",
    icon: Clock,
    highlighted: false,
  },
  {
    title: "SLOT GUARD",
    description:
      "Prevent double-bookings with atomic consultation scheduling across clinics.",
    icon: ShieldCheck,
    highlighted: false,
  },
  {
    title: "PROTOCOL NOTES",
    description:
      "Surface department-aware guidance to support faster clinician decisions.",
    icon: ClipboardList,
    highlighted: false,
  },
  {
    title: "LIVE WORKSPACE",
    description:
      "Track queues, prescriptions, and payouts from a single role-based hub.",
    icon: LayoutGrid,
    highlighted: false,
  },
];

export default function HomePage() {
  return (
    <main>
      {/* Hero + Luminous Beam */}
      <section className="relative overflow-hidden px-4 pt-20 pb-24 text-center sm:px-6 lg:px-8">
        <p className="text-xs font-medium tracking-[0.28em] text-[var(--text-body)] uppercase">
          Your Round-the-Clock
        </p>
        <h1 className="mx-auto mt-4 max-w-4xl text-4xl font-light tracking-[0.14em] text-[var(--text-heading)] uppercase sm:text-6xl">
          AID 24-7 Care
        </h1>
        <p className="mx-auto mt-3 text-sm tracking-[0.26em] text-[var(--text-body)] uppercase">
          Virtual Triage &amp; Booking
        </p>

        <div className="mt-8 flex justify-center">
          <Link
            href="/ai-assistant"
            className="rounded-full bg-[var(--btn-primary-bg)] px-6 py-2.5 text-sm font-semibold text-[var(--btn-primary-text)] transition hover:opacity-90"
          >
            Start Triage
          </Link>
        </div>

        <div
          aria-hidden="true"
          className="aid-beam pointer-events-none mx-auto mt-10 h-56 w-full max-w-5xl rounded-full"
        />
      </section>

      {/* Alternate Section + 6 Capability Cards */}
      <section className="border-t border-[var(--border-subtle)] bg-[var(--bg-alt)] px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-center text-2xl font-light tracking-[0.16em] text-[var(--text-heading)] uppercase sm:text-3xl">
            Faster Context for Better Recovery
          </h2>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {CAPABILITIES.map(
              ({ title, description, icon: Icon, highlighted }) => (
                <div
                  key={title}
                  className={`rounded-xl border border-[var(--border-subtle)] p-6 backdrop-blur-md transition ${
                    highlighted
                      ? "bg-[var(--bg-card-highlight)]"
                      : "bg-[var(--bg-card)]"
                  }`}
                >
                  <Icon className="h-5 w-5 text-[#2563EB] dark:text-[#8FD3FF]" />
                  <h3 className="mt-4 text-xs font-semibold tracking-[0.18em] text-[var(--text-heading)] uppercase">
                    {title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--text-body)]">
                    {description}
                  </p>
                </div>
              ),
            )}
          </div>
        </div>
      </section>
    </main>
  );
}
