"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Heart,
  MapPin,
  Search,
  ShieldCheck,
  Sparkles,
  Star,
} from "lucide-react";

const SPECIALTIES = ["Cardiology", "Neurology", "Pediatrics", "Dermatology"];
const CITIES = ["Dhaka", "Chattogram", "Sylhet"];

const FEATURED_DOCTORS = [
  {
    id: "dr-farhana",
    name: "Dr. Farhana Rahman",
    specialty: "Pediatrics",
    city: "Chattogram",
    fee: "৳1,000 / visit",
    rating: "4.9",
    initials: "FR",
  },
  {
    id: "dr-tanvir",
    name: "Dr. Tanvir Ahmed",
    specialty: "Cardiology",
    city: "Dhaka",
    fee: "৳1,500 / visit",
    rating: "4.8",
    initials: "TA",
  },
  {
    id: "dr-mehnaz",
    name: "Dr. Mehnaz Chowdhury",
    specialty: "Dermatology",
    city: "Sylhet",
    fee: "৳1,200 / visit",
    rating: "4.9",
    initials: "MC",
  },
];

type TabKey = "doctors" | "triage" | "metrics";

export function Hero() {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [city, setCity] = useState("");
  const [activeTab, setActiveTab] = useState<TabKey>("doctors");
  const [doctorIdx, setDoctorIdx] = useState(0);

  const doctor = FEATURED_DOCTORS[doctorIdx];

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const params = new URLSearchParams();
    if (query.trim()) params.set("q", query.trim());
    if (city.trim()) params.set("city", city.trim());
    router.push(`/doctors${params.toString() ? `?${params.toString()}` : ""}`);
  }

  return (
    <section className="relative overflow-hidden border-b border-[var(--border-subtle)] bg-[var(--bg-alt)]">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-14 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8 lg:py-20">
        <div className="lg:col-span-7">
          <div className="inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card)] px-3.5 py-1.5 text-xs font-medium text-[var(--text-heading)]">
            <ShieldCheck className="h-3.5 w-3.5 text-[var(--btn-primary-bg)]" />
            <span>BMDC-Verified Doctors • Guaranteed Time Slots</span>
          </div>

          <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-[var(--text-heading)] sm:text-5xl lg:text-[3.35rem] lg:leading-[1.08]">
            Smart Care Routing &amp;{" "}
            <span className="relative inline-block">
              Instant Slot Booking
              <span
                aria-hidden="true"
                className="absolute inset-x-0 bottom-1 h-1 rounded-full bg-[var(--btn-primary-bg)]/50"
              />
            </span>
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-[var(--text-body)] sm:text-lg">
            Compare verified specialists across departments, book confirmed
            in-person or video visits, get AI triage guidance, and check out
            with transparent clinic pricing.
          </p>

          <form
            onSubmit={handleSubmit}
            className="mt-8 flex flex-col gap-2 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-2 shadow-sm backdrop-blur-md sm:flex-row sm:items-center"
          >
            <div className="flex flex-1 items-center gap-2.5 px-3 py-2">
              <Search className="h-4 w-4 shrink-0 text-[var(--text-body)]" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search specialty, condition, or doctor..."
                className="w-full bg-transparent text-sm text-[var(--text-heading)] outline-none placeholder:text-[var(--text-body)]/70"
              />
            </div>

            <div className="hidden h-7 w-px bg-[var(--border-subtle)] sm:block" />

            <div className="flex flex-1 items-center gap-2.5 px-3 py-2 sm:max-w-[195px]">
              <MapPin className="h-4 w-4 shrink-0 text-[var(--text-body)]" />
              <input
                type="text"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                placeholder="City (e.g. Dhaka)"
                className="w-full bg-transparent text-sm text-[var(--text-heading)] outline-none placeholder:text-[var(--text-body)]/70"
              />
            </div>

            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[var(--btn-primary-bg)] px-5 py-3 text-sm font-semibold text-[var(--btn-primary-text)] transition hover:opacity-90"
            >
              <span>Find Specialist</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </form>

          <div className="mt-5 flex flex-wrap items-center gap-2">
            <span className="text-xs font-medium text-[var(--text-body)]">
              Popular:
            </span>
            {SPECIALTIES.map((item) => (
              <Link
                key={item}
                href={`/doctors?department=${encodeURIComponent(item)}`}
                className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card)] px-3 py-1 text-xs font-medium text-[var(--text-heading)] transition hover:bg-[var(--bg-card-highlight)]"
              >
                {item}
              </Link>
            ))}
            {CITIES.map((item) => (
              <Link
                key={item}
                href={`/doctors?city=${encodeURIComponent(item)}`}
                className="inline-flex items-center gap-1 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card)] px-3 py-1 text-xs font-medium text-[var(--text-body)] transition hover:bg-[var(--bg-card-highlight)] hover:text-[var(--text-heading)]"
              >
                <MapPin className="h-3 w-3" />
                {item}
              </Link>
            ))}
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-medium">
            <Link
              href="/ai-assistant"
              className="inline-flex items-center gap-1.5 text-[var(--text-heading)] underline-offset-4 hover:underline"
            >
              <Sparkles className="h-3.5 w-3.5 text-[var(--btn-primary-bg)]" />
              Unsure which specialist? Try AID 24-7 Triage
            </Link>
            <span className="hidden text-[var(--border-subtle)] sm:inline">
              •
            </span>
            <span className="inline-flex items-center gap-1.5 text-[var(--text-body)]">
              <ShieldCheck className="h-3.5 w-3.5 text-[var(--btn-primary-bg)]" />
              SSLCommerz Verified Checkout
            </span>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-6 shadow-sm backdrop-blur-md">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-wider text-[var(--text-body)] uppercase">
                  <span className="h-2 w-2 rounded-full bg-[var(--btn-primary-bg)]" />
                  Live Telehealth Network
                </p>
                <h2 className="mt-1 text-xl font-bold text-[var(--text-heading)]">
                  Instant Care Coordination
                </h2>
              </div>
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card-highlight)] text-[var(--text-heading)]">
                <Heart className="h-5 w-5" />
              </div>
            </div>

            <div className="mt-5 grid grid-cols-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-1 text-xs font-medium">
              {(
                [
                  { id: "doctors", label: "Live Doctors" },
                  { id: "triage", label: "Quick AI Triage" },
                  { id: "metrics", label: "Trust Metrics" },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`rounded-lg py-2 transition ${
                    activeTab === tab.id
                      ? "bg-[var(--bg-card-highlight)] font-semibold text-[var(--text-heading)]"
                      : "text-[var(--text-body)] hover:text-[var(--text-heading)]"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="mt-5 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card-highlight)] p-4">
              {activeTab === "doctors" && (
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[var(--btn-primary-bg)] text-sm font-bold text-[var(--btn-primary-text)]">
                        {doctor.initials}
                      </div>
                      <div>
                        <p className="text-sm font-bold text-[var(--text-heading)]">
                          {doctor.name}
                        </p>
                        <p className="text-xs text-[var(--text-body)]">
                          {doctor.specialty} • {doctor.city}
                        </p>
                        <p className="mt-0.5 text-xs font-semibold text-[var(--text-heading)]">
                          {doctor.fee}
                        </p>
                      </div>
                    </div>
                    <span className="inline-flex items-center gap-1 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card)] px-2 py-0.5 text-xs font-semibold text-[var(--text-heading)]">
                      <Star className="h-3 w-3 fill-current" />
                      {doctor.rating}
                    </span>
                  </div>

                  <div className="mt-4 flex items-center justify-between">
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        aria-label="Previous doctor"
                        onClick={() =>
                          setDoctorIdx((prev) =>
                            prev === 0 ? FEATURED_DOCTORS.length - 1 : prev - 1,
                          )
                        }
                        className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-card)] p-1.5 text-[var(--text-heading)] transition hover:bg-[var(--bg-canvas)]"
                      >
                        <ChevronLeft className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        aria-label="Next doctor"
                        onClick={() =>
                          setDoctorIdx(
                            (prev) => (prev + 1) % FEATURED_DOCTORS.length,
                          )
                        }
                        className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-card)] p-1.5 text-[var(--text-heading)] transition hover:bg-[var(--bg-canvas)]"
                      >
                        <ChevronRight className="h-4 w-4" />
                      </button>
                    </div>
                    <Link
                      href={`/doctors/${doctor.id}`}
                      className="inline-flex items-center gap-1.5 rounded-xl bg-[var(--btn-primary-bg)] px-4 py-2 text-xs font-semibold text-[var(--btn-primary-text)] transition hover:opacity-90"
                    >
                      Book Slot
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              )}

              {activeTab === "triage" && (
                <div className="space-y-3">
                  <p className="text-xs leading-relaxed text-[var(--text-body)]">
                    Describe symptoms and duration to get an instant department
                    recommendation before booking.
                  </p>
                  <Link
                    href="/ai-assistant"
                    className="inline-flex items-center gap-1.5 rounded-xl bg-[var(--btn-primary-bg)] px-4 py-2 text-xs font-semibold text-[var(--btn-primary-text)] transition hover:opacity-90"
                  >
                    <Sparkles className="h-3.5 w-3.5" />
                    Launch Triage
                  </Link>
                </div>
              )}

              {activeTab === "metrics" && (
                <div className="grid grid-cols-2 gap-3 text-center">
                  <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-3">
                    <p className="text-lg font-bold text-[var(--text-heading)]">
                      12,400+
                    </p>
                    <p className="text-[11px] text-[var(--text-body)]">
                      Confirmed Visits
                    </p>
                  </div>
                  <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-3">
                    <p className="text-lg font-bold text-[var(--text-heading)]">
                      98.6%
                    </p>
                    <p className="text-[11px] text-[var(--text-body)]">
                      Patient Rating
                    </p>
                  </div>
                </div>
              )}
            </div>

            <div className="mt-5 flex items-center justify-between gap-3 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-4">
              <div>
                <p className="text-xs font-bold text-[var(--text-heading)]">
                  Are you a licensed specialist?
                </p>
                <p className="mt-0.5 text-[11px] leading-snug text-[var(--text-body)]">
                  Manage daily slots, patient queues, and digital prescriptions.
                </p>
              </div>
              <Link
                href="/register"
                className="shrink-0 rounded-xl bg-[var(--btn-primary-bg)] px-3.5 py-2 text-xs font-semibold text-[var(--btn-primary-text)] transition hover:opacity-90"
              >
                Join Now
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
