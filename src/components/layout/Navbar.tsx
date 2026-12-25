"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { HeartPulse } from "lucide-react";
import { ThemeToggle } from "./ThemeToggle";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Find Specialists", href: "/doctors" },
  { label: "Clinics & Departments", href: "/departments" },
  { label: "How It Works", href: "/how-it-works" },
  { label: "AI Health Assistant", href: "/ai-assistant" },
];

export function Navbar() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--border-subtle)] bg-[var(--bg-canvas)]/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="group flex items-center gap-2.5 text-[var(--text-heading)]"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card-highlight)] shadow-sm transition group-hover:border-[#2563EB]/50 dark:group-hover:border-[#8FD3FF]/50">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5 text-[#2563EB] dark:text-[#8FD3FF]"
              aria-hidden="true"
            >
              {/* Medical Cross Frame */}
              <path
                d="M9 3h6v6h6v6h-6v6H9v-6H3V9h6V3Z"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinejoin="round"
                className="opacity-35"
              />
              {/* Heartbeat Pulse Line */}
              <path
                d="M4.5 12h3.2l1.8-3.8 3 7.6 2-4.8 1.3 1h3.7"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>
          <span className="text-sm font-semibold tracking-[0.18em] uppercase">
            AID 24-7
          </span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((item) => {
            const active =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-lg px-3 py-1.5 text-sm transition ${
                  active
                    ? "bg-[var(--bg-card-highlight)] font-medium text-[var(--text-heading)]"
                    : "text-[var(--text-body)] hover:bg-[var(--bg-card)] hover:text-[var(--text-heading)]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2.5">
          <ThemeToggle />
          <Link
            href="/login"
            className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card)] px-4 py-1.5 text-sm font-medium text-[var(--text-heading)] transition hover:bg-[var(--bg-card-highlight)]"
          >
            Login
          </Link>
          <Link
            href="/register"
            className="rounded-full bg-[var(--btn-primary-bg)] px-4 py-1.5 text-sm font-semibold text-[var(--btn-primary-text)] transition hover:opacity-90"
          >
            Register
          </Link>
        </div>
      </div>
    </header>
  );
}
