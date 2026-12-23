"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  HeartPulse,
  MapPin,
  Search,
  ShieldCheck,
  Sparkles,
  Star,
} from "lucide-react";

const POPULAR_DEPARTMENTS = [
  "Cardiology",
  "Neurology",
  "Pediatrics",
  "Dermatology",
];

const POPULAR_CITIES = ["Dhaka", "Chattogram", "Sylhet"];

const PREVIEW_DOCTORS = [
  {
    id: "doc-1",
    name: "Dr. Farhana Rahman",
    specialty: "Pediatrics",
    city: "Chattogram",
    fee: "৳1,000",
    rating: "4.9",
    initials: "FR",
  },
  {
    id: "doc-2",
    name: "Dr. Tanvir Ahmed",
    specialty: "Cardiology",
    city: "Dhaka",
    fee: "৳1,500",
    rating: "4.8",
    initials: "TA",
  },
  {
    id: "doc-3",
    name: "Dr. Mehnaz Chowdhury",
    specialty: "Dermatology",
    city: "Sylhet",
    fee: "৳1,200",
    rating: "4.9",
    initials: "MC",
  },
];

type PreviewTab = "doctors" | "triage" | "metrics";

export function Hero() {
  const router = useRouter();
  const prefersReducedMotion = useReducedMotion();

  const [query, setQuery] = useState("");
  const [city, setCity] = useState("");
  const [activeTab, setActiveTab] = useState<PreviewTab>("doctors");
  const [docIndex, setDocIndex] = useState(0);

  const activeDoctor = PREVIEW_DOCTORS[docIndex];

  function handleSearch(e: React.FormEvent) {
    e.preventDefault();
    const params = new URLSearchParams();
    if (query.trim()) params.set("q", query.trim());
    if (city.trim()) params.set("city", city.trim());
    router.push(`/doctors${params.toString() ? `?${params.toString()}` : ""}`);
  }

  function handleNextDoctor() {
    setDocIndex((prev) => (prev + 1) % PREVIEW_DOCTORS.length);
  }

  function handlePrevDoctor() {
    setDocIndex((prev) => (prev === 0 ? PREVIEW_DOCTORS.length - 1 : prev - 1));
  }

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-teal-50/70 via-white to-slate-50/60 dark:from-slate-950 dark:via-slate-950 dark:to-slate-900">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-14 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8 lg:py-20">
        {/* Left Column */}
        <motion.div
          initial={
            prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 14 }
          }
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="lg:col-span-7"
        >
          {/* Trust Badge */}
          <div className="inline-flex items-center gap-2 rounded-full border border-teal-200 bg-teal-100/70 px-3.5 py-1.5 text-xs font-medium text-teal-800 dark:border-teal-800/60 dark:bg-teal-950/60 dark:text-teal-300">
            <ShieldCheck className="h-3.5 w-3.5" />
            <span>BMDC-Verified Doctors • Guaranteed Time Slots</span>
          </div>

          {/* Headline */}
          <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl lg:text-[3.4rem] lg:leading-[1.1] dark:text-white">
            Trusted Medical Care &{" "}
            <span className="relative inline-block text-teal-600 dark:text-teal-400">
              Effortless Appointments
              <span
                aria-hidden="true"
                className="absolute inset-x-0 bottom-1 h-1 rounded-full bg-teal-400/70 dark:bg-teal-500/60"
              />
            </span>
          </h1>

          {/* Subtitle */}
          <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-300">
            Compare verified specialists across departments, book confirmed
            in-person or video consultations in seconds, and get AI-guided
            symptom direction before you visit.
          </p>

          {/* Dual Search Bar */}
          <form
            onSubmit={handleSearch}
            className="mt-8 flex flex-col gap-2 rounded-2xl border border-slate-200 bg-white p-2 shadow-lg shadow-slate-200/60 sm:flex-row sm:items-center dark:border-slate-800 dark:bg-slate-900 dark:shadow-none"
          >
            <div className="flex flex-1 items-center gap-2.5 px-3 py-2">
              <Search className="h-4 w-4 shrink-0 text-slate-400" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Specialty, symptom, or doctor name..."
                className="w-full bg-transparent text-sm text-slate-900 outline-none placeholder:text-slate-400 dark:text-white"
              />
            </div>

            <div className="hidden h-7 w-px bg-slate-200 sm:block dark:bg-slate-800" />

            <div className="flex flex-1 items-center gap-2.5 px-3 py-2 sm:max-w-[200px]">
              <MapPin className="h-4 w-4 shrink-0 text-slate-400" />
              <input
                type="text"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                placeholder="City (e.g. Dhaka)"
                className="w-full bg-transparent text-sm text-slate-900 outline-none placeholder:text-slate-400 dark:text-white"
              />
            </div>

            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-teal-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-teal-700"
            >
              <span>Search Care</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </form>

          {/* Popular Chips */}
          <div className="mt-5 flex flex-wrap items-center gap-2">
            <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
              Popular:
            </span>
            {POPULAR_DEPARTMENTS.map((dept) => (
              <Link
                key={dept}
                href={`/doctors?department=${encodeURIComponent(dept)}`}
                className="rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-medium text-slate-700 transition hover:border-teal-400 hover:text-teal-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-teal-600"
              >
                {dept}
              </Link>
            ))}
            {POPULAR_CITIES.map((c) => (
              <Link
                key={c}
                href={`/doctors?city=${encodeURIComponent(c)}`}
                className="inline-flex items-center gap-1 rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-medium text-slate-600 transition hover:border-teal-400 hover:text-teal-700 dark:border-slate-800 dark:bg-slate-900/70 dark:text-slate-300"
              >
                <MapPin className="h-3 w-3" />
                {c}
              </Link>
            ))}
          </div>

          {/* Bottom Helper Links */}
          <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-medium">
            <Link
              href="/ai-assistant"
              className="inline-flex items-center gap-1.5 text-teal-700 transition hover:text-teal-800 dark:text-teal-400"
            >
              <Sparkles className="h-3.5 w-3.5" />
              Not sure who to see? Ask our AI Health Assistant
            </Link>
            <span className="hidden text-slate-300 sm:inline dark:text-slate-700">
              •
            </span>
            <span className="inline-flex items-center gap-1.5 text-slate-600 dark:text-slate-400">
              <ShieldCheck className="h-3.5 w-3.5 text-teal-600 dark:text-teal-400" />
              Secure SSLCommerz Checkout
            </span>
          </div>
        </motion.div>

        {/* Right Column — Interactive Preview Card */}
        <motion.div
          initial={
            prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 18 }
          }
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.08 }}
          className="lg:col-span-5"
        >
          <div className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-xl shadow-slate-200/60 dark:border-slate-800 dark:bg-slate-900 dark:shadow-none">
            {/* Card Header */}
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-teal-700 dark:text-teal-400">
                  <span className="h-2 w-2 rounded-full bg-teal-500" />
                  Live Care Network
                </p>
                <h2 className="mt-1 text-xl font-bold text-slate-900 dark:text-white">
                  Book in Minutes
                </h2>
              </div>
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-teal-50 text-teal-600 dark:bg-teal-950/70 dark:text-teal-400">
                <HeartPulse className="h-5 w-5" />
              </div>
            </div>

            {/* Tabs */}
            <div className="mt-5 grid grid-cols-3 rounded-xl bg-slate-100 p-1 text-xs font-medium dark:bg-slate-800">
              {(
                [
                  { id: "doctors", label: "Top Doctors" },
                  { id: "triage", label: "AI Triage" },
                  { id: "metrics", label: "Trust Stats" },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`rounded-lg py-2 transition ${
                    activeTab === tab.id
                      ? "bg-white text-teal-700 shadow-sm dark:bg-slate-900 dark:text-teal-400"
                      : "text-slate-600 hover:text-slate-900 dark:text-slate-300"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Tab Content */}
            <div className="mt-5 rounded-2xl border border-slate-100 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-950/60">
              {activeTab === "doctors" && (
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-teal-600 text-sm font-bold text-white">
                        {activeDoctor.initials}
                      </div>
                      <div>
                        <p className="text-sm font-bold text-slate-900 dark:text-white">
                          {activeDoctor.name}
                        </p>
                        <p className="text-xs text-slate-500 dark:text-slate-400">
                          {activeDoctor.specialty} • {activeDoctor.city}
                        </p>
                        <p className="mt-0.5 text-xs font-semibold text-teal-700 dark:text-teal-400">
                          {activeDoctor.fee} / consultation
                        </p>
                      </div>
                    </div>
                    <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-2 py-0.5 text-xs font-semibold text-amber-700 dark:bg-amber-950/60 dark:text-amber-300">
                      <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                      {activeDoctor.rating}
                    </span>
                  </div>

                  <div className="mt-4 flex items-center justify-between">
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={handlePrevDoctor}
                        aria-label="Previous doctor"
                        className="rounded-lg border border-slate-200 bg-white p-1.5 text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300"
                      >
                        <ChevronLeft className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={handleNextDoctor}
                        aria-label="Next doctor"
                        className="rounded-lg border border-slate-200 bg-white p-1.5 text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300"
                      >
                        <ChevronRight className="h-4 w-4" />
                      </button>
                    </div>
                    <Link
                      href={`/doctors/${activeDoctor.id}`}
                      className="inline-flex items-center gap-1.5 rounded-xl bg-teal-600 px-4 py-2 text-xs font-semibold text-white transition hover:bg-teal-700"
                    >
                      View Slots
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              )}

              {activeTab === "triage" && (
                <div className="space-y-3">
                  <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                    Describe your symptoms to get instant guidance on which
                    specialist department to book next.
                  </p>
                  <Link
                    href="/ai-assistant"
                    className="inline-flex items-center gap-1.5 rounded-xl bg-teal-600 px-4 py-2 text-xs font-semibold text-white transition hover:bg-teal-700"
                  >
                    <Sparkles className="h-3.5 w-3.5" />
                    Start AI Triage
                  </Link>
                </div>
              )}

              {activeTab === "metrics" && (
                <div className="grid grid-cols-2 gap-3 text-center">
                  <div className="rounded-xl bg-white p-3 dark:bg-slate-900">
                    <p className="text-lg font-bold text-teal-700 dark:text-teal-400">
                      10,000+
                    </p>
                    <p className="text-[11px] text-slate-500">Consultations</p>
                  </div>
                  <div className="rounded-xl bg-white p-3 dark:bg-slate-900">
                    <p className="text-lg font-bold text-teal-700 dark:text-teal-400">
                      98.4%
                    </p>
                    <p className="text-[11px] text-slate-500">Satisfaction</p>
                  </div>
                </div>
              )}
            </div>

            {/* Specialist CTA Banner */}
            <div className="mt-5 flex items-center justify-between gap-3 rounded-2xl bg-teal-50/90 p-4 dark:bg-teal-950/40">
              <div>
                <p className="text-xs font-bold text-slate-900 dark:text-white">
                  Practicing physician or clinic?
                </p>
                <p className="mt-0.5 text-[11px] leading-snug text-slate-600 dark:text-slate-300">
                  Manage schedules, queues, and digital prescriptions in one
                  workspace.
                </p>
              </div>
              <Link
                href="/register"
                className="shrink-0 rounded-xl bg-teal-600 px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-teal-700"
              >
                Join Us
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
