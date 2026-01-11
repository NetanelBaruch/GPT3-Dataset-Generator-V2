/*
  Coby Landing Page — React Bits only
  ------------------------------------------------------------
  What this file assumes:
  - You're using React + Tailwind (recommended for TS-TW React Bits variants)
  - You install React Bits components via shadcn/registry (commands below)

  Install the components used in this page:

  1) Spotlight Card
     pnpm dlx shadcn@latest add "https://shadcnregistry.com/r/react-bits/spotlightcard-ts-tw"

  2) Shiny Text
     pnpm dlx shadcn@latest add "https://shadcnregistry.com/r/react-bits/shinytext-ts-tw"

  3) Magnet
     pnpm dlx shadcn@latest add "https://shadcnregistry.com/r/react-bits/magnet-ts-tw"

  4) Noise (optional but recommended)
     pnpm dlx shadcn@latest add "https://shadcnregistry.com/r/react-bits/noise-ts-tw"

  5) Counter (optional)
     pnpm dlx shadcn@latest add "https://shadcnregistry.com/r/react-bits/counter-js-tw"

  After installation, adjust the import paths below to match where shadcn places the files.
  (Common default: @/components/ui/<component-name>)

  Notes
  - This landing page is intentionally "Stripe-clean": high trust, low noise.
  - Every section answers: What changed? So what? What do I do?
*/

import React, { useMemo, useState } from "react";

// Adjust these imports to your local shadcn install paths.
import SpotlightCard from "@/components/ui/spotlight-card";
import ShinyText from "@/components/ui/shiny-text";
import Magnet from "@/components/ui/magnet";
import Noise from "@/components/ui/noise";
import Counter from "@/components/ui/counter";

type TabKey = "home" | "alerts" | "automations" | "brief";

const Icon = {
  Bolt: (props: React.SVGProps<SVGSVGElement>) => (
    <svg viewBox="0 0 24 24" fill="none" {...props}>
      <path
        d="M13 2L3 14h7l-1 8 12-14h-7l-1-6Z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
    </svg>
  ),
  Shield: (props: React.SVGProps<SVGSVGElement>) => (
    <svg viewBox="0 0 24 24" fill="none" {...props}>
      <path
        d="M12 2 20 6v7c0 5-3.4 9.4-8 10-4.6-.6-8-5-8-10V6l8-4Z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path
        d="M9.5 12.2 11.2 14l3.5-4"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  ),
  Slack: (props: React.SVGProps<SVGSVGElement>) => (
    <svg viewBox="0 0 24 24" fill="none" {...props}>
      <path
        d="M8.4 13.2a1.6 1.6 0 1 1-3.2 0 1.6 1.6 0 0 1 3.2 0Zm0 0V8.4a1.6 1.6 0 0 0-3.2 0v4.8"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path
        d="M10.8 8.4a1.6 1.6 0 1 1 0-3.2 1.6 1.6 0 0 1 0 3.2Zm0 0h4.8a1.6 1.6 0 0 0 0-3.2h-4.8"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path
        d="M15.6 10.8a1.6 1.6 0 1 1 3.2 0 1.6 1.6 0 0 1-3.2 0Zm0 0v4.8a1.6 1.6 0 0 0 3.2 0v-4.8"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path
        d="M13.2 15.6a1.6 1.6 0 1 1 0 3.2 1.6 1.6 0 0 1 0-3.2Zm0 0H8.4a1.6 1.6 0 0 0 0 3.2h4.8"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  ),
  Chart: (props: React.SVGProps<SVGSVGElement>) => (
    <svg viewBox="0 0 24 24" fill="none" {...props}>
      <path
        d="M4 19V5"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <path
        d="M4 19h16"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <path
        d="M7 15l3-4 3 2 4-6"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  ),
};

function cx(...classes: Array<string | false | undefined | null>) {
  return classes.filter(Boolean).join(" ");
}

function Pill({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-neutral-200/70 bg-white/70 px-3 py-1 text-xs font-medium text-neutral-700 shadow-sm backdrop-blur">
      {children}
    </span>
  );
}

function PrimaryButton({
  children,
  href,
}: {
  children: React.ReactNode;
  href: string;
}) {
  return (
    <a
      href={href}
      className="inline-flex items-center justify-center rounded-xl bg-neutral-900 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-neutral-400"
    >
      {children}
    </a>
  );
}

function SecondaryButton({
  children,
  href,
}: {
  children: React.ReactNode;
  href: string;
}) {
  return (
    <a
      href={href}
      className="inline-flex items-center justify-center rounded-xl border border-neutral-200 bg-white px-4 py-2 text-sm font-semibold text-neutral-900 shadow-sm transition hover:bg-neutral-50 focus:outline-none focus:ring-2 focus:ring-neutral-300"
    >
      {children}
    </a>
  );
}

function MockTag({ label, tone }: { label: string; tone: "ok" | "warn" | "bad" }) {
  const tones: Record<typeof tone, string> = {
    ok: "bg-emerald-50 text-emerald-700 border-emerald-200",
    warn: "bg-amber-50 text-amber-700 border-amber-200",
    bad: "bg-rose-50 text-rose-700 border-rose-200",
  };
  return (
    <span
      className={cx(
        "inline-flex items-center rounded-full border px-2 py-0.5 text-[11px] font-medium",
        tones[tone]
      )}
    >
      {label}
    </span>
  );
}

function SectionHeader({
  eyebrow,
  title,
  subtitle,
}: {
  eyebrow: string;
  title: string;
  subtitle: string;
}) {
  return (
    <div className="mx-auto max-w-3xl text-center">
      <div className="mb-3 flex justify-center">
        <Pill>
          <span className="h-2 w-2 rounded-full bg-emerald-500" />
          {eyebrow}
        </Pill>
      </div>
      <h2 className="text-balance text-3xl font-semibold tracking-tight text-neutral-900 md:text-4xl">
        {title}
      </h2>
      <p className="mt-3 text-balance text-base text-neutral-600 md:text-lg">
        {subtitle}
      </p>
    </div>
  );
}

function MiniMetric({
  label,
  value,
  delta,
  deltaTone,
}: {
  label: string;
  value: string;
  delta: string;
  deltaTone: "ok" | "warn" | "bad";
}) {
  return (
    <div className="rounded-xl border border-neutral-200 bg-white p-3">
      <div className="flex items-center justify-between">
        <div className="text-xs font-medium text-neutral-600">{label}</div>
        <MockTag label={delta} tone={deltaTone} />
      </div>
      <div className="mt-2 text-lg font-semibold text-neutral-900">{value}</div>
      <div className="mt-1 h-1.5 w-full rounded-full bg-neutral-100">
        <div
          className={cx(
            "h-1.5 rounded-full",
            deltaTone === "ok" && "w-[62%] bg-emerald-500",
            deltaTone === "warn" && "w-[45%] bg-amber-500",
            deltaTone === "bad" && "w-[28%] bg-rose-500"
          )}
        />
      </div>
    </div>
  );
}

function MockCobySummary() {
  return (
    <div className="rounded-2xl border border-neutral-200 bg-white p-4 shadow-sm">
      <div className="flex items-start justify-between gap-3">
        <div>
          <div className="text-xs font-semibold text-neutral-900">Coby Summary</div>
          <p className="mt-1 text-sm text-neutral-700">
            Failed payments rose <span className="font-semibold">+18%</span> since yesterday.
            Most of it is <span className="font-semibold">3DS challenges</span> on Visa in EU.
          </p>
        </div>
        <MockTag label="High impact" tone="warn" />
      </div>
      <div className="mt-3 grid gap-2">
        <div className="flex items-center justify-between rounded-xl bg-neutral-50 px-3 py-2">
          <div className="text-xs font-medium text-neutral-700">Estimated revenue at risk</div>
          <div className="text-xs font-semibold text-neutral-900">$4,120 / week</div>
        </div>
        <div className="flex flex-wrap gap-2">
          <span className="rounded-full bg-neutral-100 px-2 py-1 text-[11px] text-neutral-700">
            Driver: Visa • EU
          </span>
          <span className="rounded-full bg-neutral-100 px-2 py-1 text-[11px] text-neutral-700">
            Driver: 3DS
          </span>
          <span className="rounded-full bg-neutral-100 px-2 py-1 text-[11px] text-neutral-700">
            Segment: Subscriptions
          </span>
        </div>
      </div>
      <div className="mt-4 flex flex-wrap gap-2">
        <button className="rounded-xl bg-neutral-900 px-3 py-2 text-xs font-semibold text-white hover:opacity-90">
          Review retries
        </button>
        <button className="rounded-xl border border-neutral-200 bg-white px-3 py-2 text-xs font-semibold text-neutral-900 hover:bg-neutral-50">
          Notify support
        </button>
        <button className="rounded-xl border border-neutral-200 bg-white px-3 py-2 text-xs font-semibold text-neutral-900 hover:bg-neutral-50">
          Create alert rule
        </button>
      </div>
    </div>
  );
}

function TabsMock() {
  const [tab, setTab] = useState<TabKey>("home");

  const tabs = useMemo(
    () =>
      [
        {
          key: "home" as const,
          label: "Coby Home",
          hint: "Daily check in 2 minutes",
        },
        {
          key: "alerts" as const,
          label: "Alerts",
          hint: "Triage: what happened + impact",
        },
        {
          key: "automations" as const,
          label: "Automations",
          hint: "Safe workflows with guardrails",
        },
        {
          key: "brief" as const,
          label: "Daily Brief",
          hint: "Slack + email preview",
        },
      ],
    []
  );

  return (
    <div className="rounded-3xl border border-neutral-200 bg-white/70 p-4 shadow-sm backdrop-blur">
      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div>
          <div className="text-xs font-semibold text-neutral-900">Product surfaces</div>
          <div className="mt-1 text-sm text-neutral-600">
            Designed to feel like an ops teammate — not another dashboard.
          </div>
        </div>
        <div className="flex flex-wrap gap-2">
          {tabs.map((t) => (
            <button
              key={t.key}
              onClick={() => setTab(t.key)}
              className={cx(
                "rounded-xl px-3 py-2 text-xs font-semibold transition",
                tab === t.key
                  ? "bg-neutral-900 text-white"
                  : "border border-neutral-200 bg-white text-neutral-900 hover:bg-neutral-50"
              )}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-4 grid gap-4 md:grid-cols-[1.2fr_.8fr]">
        <SpotlightCard className="rounded-2xl border border-neutral-200 bg-white p-4">
          <div className="flex items-start justify-between gap-4">
            <div>
              <div className="text-sm font-semibold text-neutral-900">{tabs.find((x) => x.key === tab)?.label}</div>
              <div className="mt-1 text-sm text-neutral-600">{tabs.find((x) => x.key === tab)?.hint}</div>
            </div>
            <span className="rounded-full border border-neutral-200 bg-neutral-50 px-2 py-1 text-[11px] font-medium text-neutral-700">
              MVP-ready
            </span>
          </div>

          <div className="mt-4 rounded-2xl border border-neutral-200 bg-neutral-50 p-4">
            {tab === "home" && (
              <div className="grid gap-3">
                <div className="grid gap-2 md:grid-cols-3">
                  <MiniMetric label="Auth rate" value="92.8%" delta="-1.2%" deltaTone="warn" />
                  <MiniMetric label="Failed payments" value="143" delta="+18%" deltaTone="warn" />
                  <MiniMetric label="Disputes" value="9" delta="+3" deltaTone="bad" />
                </div>
                <MockCobySummary />
              </div>
            )}

            {tab === "alerts" && (
              <div className="grid gap-3">
                <div className="flex items-center justify-between">
                  <div className="text-sm font-semibold text-neutral-900">Alerts feed</div>
                  <MockTag label="3 open" tone="warn" />
                </div>
                <div className="grid gap-2">
                  {[0, 1, 2].map((i) => (
                    <div
                      key={i}
                      className="flex items-start justify-between gap-3 rounded-2xl border border-neutral-200 bg-white px-3 py-3"
                    >
                      <div>
                        <div className="text-xs font-semibold text-neutral-900">
                          {i === 0
                            ? "Auth rate dropped"
                            : i === 1
                              ? "Failed payments spike"
                              : "Disputes rising"}
                        </div>
                        <div className="mt-1 text-xs text-neutral-600">
                          {i === 0
                            ? "Last 2 hours • EU"
                            : i === 1
                              ? "Since yesterday • Subscription renewals"
                              : "Past 7 days • High-value orders"}
                        </div>
                      </div>
                      <div className="flex flex-col items-end gap-2">
                        <MockTag
                          label={i === 2 ? "Sev: High" : i === 1 ? "Sev: Medium" : "Sev: Medium"}
                          tone={i === 2 ? "bad" : "warn"}
                        />
                        <span className="text-[11px] font-medium text-neutral-600">Needs review</span>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="rounded-2xl border border-neutral-200 bg-white p-4">
                  <div className="text-xs font-semibold text-neutral-900">Coby hypothesis (ranked)</div>
                  <div className="mt-2 grid gap-2">
                    <div className="flex items-center justify-between rounded-xl bg-neutral-50 px-3 py-2">
                      <span className="text-xs text-neutral-700">Visa + 3DS challenges increased</span>
                      <span className="text-xs font-semibold text-neutral-900">78%</span>
                    </div>
                    <div className="flex items-center justify-between rounded-xl bg-neutral-50 px-3 py-2">
                      <span className="text-xs text-neutral-700">New retry schedule underperforming</span>
                      <span className="text-xs font-semibold text-neutral-900">54%</span>
                    </div>
                    <div className="flex items-center justify-between rounded-xl bg-neutral-50 px-3 py-2">
                      <span className="text-xs text-neutral-700">Billing address mismatch (EU)</span>
                      <span className="text-xs font-semibold text-neutral-900">41%</span>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {tab === "automations" && (
              <div className="grid gap-3">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-sm font-semibold text-neutral-900">Workflow Builder v1</div>
                    <div className="mt-1 text-xs text-neutral-600">
                      Trigger → (optional) conditions → actions → approval mode → audit log
                    </div>
                  </div>
                  <MockTag label="Approve mode" tone="ok" />
                </div>
                <div className="grid gap-2 md:grid-cols-2">
                  <div className="rounded-2xl border border-neutral-200 bg-white p-4">
                    <div className="text-xs font-semibold text-neutral-900">Trigger</div>
                    <div className="mt-2 rounded-xl bg-neutral-50 px-3 py-2 text-xs text-neutral-700">
                      Failed payments &gt; 120 / day
                    </div>
                    <div className="mt-3 text-xs font-semibold text-neutral-900">Conditions (optional)</div>
                    <div className="mt-2 rounded-xl bg-neutral-50 px-3 py-2 text-xs text-neutral-700">
                      Only if MRR &gt; $10k
                    </div>
                  </div>
                  <div className="rounded-2xl border border-neutral-200 bg-white p-4">
                    <div className="text-xs font-semibold text-neutral-900">Actions</div>
                    <div className="mt-2 grid gap-2">
                      <div className="rounded-xl bg-neutral-50 px-3 py-2 text-xs text-neutral-700">
                        Notify Slack #payments-alerts
                      </div>
                      <div className="rounded-xl bg-neutral-50 px-3 py-2 text-xs text-neutral-700">
                        Email finance@company.com
                      </div>
                      <div className="rounded-xl bg-neutral-50 px-3 py-2 text-xs text-neutral-700">
                        (Soon) Pause retries for risky segment
                      </div>
                    </div>
                    <div className="mt-3 flex gap-2">
                      <button className="rounded-xl bg-neutral-900 px-3 py-2 text-xs font-semibold text-white hover:opacity-90">
                        Test automation
                      </button>
                      <button className="rounded-xl border border-neutral-200 bg-white px-3 py-2 text-xs font-semibold text-neutral-900 hover:bg-neutral-50">
                        View audit log
                      </button>
                    </div>
                  </div>
                </div>
                <div className="rounded-2xl border border-neutral-200 bg-white p-4">
                  <div className="text-xs font-semibold text-neutral-900">Guardrails</div>
                  <ul className="mt-2 list-disc space-y-1 pl-4 text-xs text-neutral-700">
                    <li>Approval mode by default (toggle to Auto only when safe).</li>
                    <li>Every action logged: what Coby did vs what you did.</li>
                    <li>Dry-run test with sample payload before enabling.</li>
                  </ul>
                </div>
              </div>
            )}

            {tab === "brief" && (
              <div className="grid gap-3">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-sm font-semibold text-neutral-900">Daily Brief</div>
                    <div className="mt-1 text-xs text-neutral-600">Schedule + preview your message (Slack/Email).</div>
                  </div>
                  <MockTag label="9:00 AM" tone="ok" />
                </div>
                <div className="rounded-2xl border border-neutral-200 bg-white p-4">
                  <div className="flex items-center gap-2">
                    <Icon.Slack className="h-5 w-5 text-neutral-800" />
                    <div className="text-xs font-semibold text-neutral-900">Preview: #ops</div>
                  </div>
                  <div className="mt-3 rounded-2xl bg-neutral-50 p-3">
                    <div className="text-xs font-semibold text-neutral-900">Coby — Daily Brief</div>
                    <div className="mt-1 text-xs text-neutral-700">
                      • Auth rate: <span className="font-semibold">-1.2%</span> (EU, Visa)
                      <br />
                      • Failed payments: <span className="font-semibold">+18%</span> (3DS)
                      <br />
                      • Disputes: <span className="font-semibold">+3</span> (high-value orders)
                      <br />
                      <span className="text-neutral-600">Suggested next step:</span> Review retries → create alert rule.
                    </div>
                  </div>
                  <div className="mt-3 flex flex-wrap gap-2">
                    <button className="rounded-xl border border-neutral-200 bg-white px-3 py-2 text-xs font-semibold text-neutral-900 hover:bg-neutral-50">
                      Change schedule
                    </button>
                    <button className="rounded-xl bg-neutral-900 px-3 py-2 text-xs font-semibold text-white hover:opacity-90">
                      Save brief
                    </button>
                  </div>
                </div>
                <div className="rounded-2xl border border-neutral-200 bg-white p-4">
                  <div className="text-xs font-semibold text-neutral-900">Trust & permissions</div>
                  <p className="mt-1 text-xs text-neutral-700">
                    Coby will clearly show what data it can access and why — and it will never take irreversible actions
                    without your explicit approval.
                  </p>
                </div>
              </div>
            )}
          </div>
        </SpotlightCard>

        <div className="grid gap-4">
          <SpotlightCard className="rounded-2xl border border-neutral-200 bg-white p-4">
            <div className="text-xs font-semibold text-neutral-900">The promise</div>
            <div className="mt-2 space-y-2 text-sm text-neutral-700">
              <p>
                <span className="font-semibold">Detect</span> what matters.
              </p>
              <p>
                <span className="font-semibold">Explain</span> it in plain English.
              </p>
              <p>
                <span className="font-semibold">Recommend</span> actions with guardrails.
              </p>
              <p>
                <span className="font-semibold">Execute</span> safely — approve or automate.
              </p>
            </div>
          </SpotlightCard>

          <SpotlightCard className="rounded-2xl border border-neutral-200 bg-white p-4">
            <div className="text-xs font-semibold text-neutral-900">Coby voice</div>
            <div className="mt-2 rounded-2xl bg-neutral-50 p-3 text-xs text-neutral-700">
              "Hey — auth rate dipped in the last 2 hours. It's mostly Visa + 3DS in EU. If it continues, you'll
              likely see ~${""}1.8k/day in failed renewals. Want me to post a heads-up in Slack and open an alert rule?"
            </div>
          </SpotlightCard>

          <SpotlightCard className="rounded-2xl border border-neutral-200 bg-white p-4">
            <div className="text-xs font-semibold text-neutral-900">Built for merchants</div>
            <ul className="mt-2 list-disc space-y-1 pl-4 text-xs text-neutral-700">
              <li>Works with limited data (degrades gracefully).</li>
              <li>Low tolerance for complexity: clear defaults.</li>
              <li>Always answers: What changed? So what? What do I do?</li>
            </ul>
          </SpotlightCard>
        </div>
      </div>
    </div>
  );
}

export default function CobyLandingPage() {
  const year = new Date().getFullYear();

  return (
    <div className="min-h-screen bg-neutral-50 text-neutral-900">
      {/* Subtle animated film grain */}
      <div className="pointer-events-none fixed inset-0 opacity-40">
        <Noise />
      </div>

      {/* Top nav */}
      <header className="sticky top-0 z-30 border-b border-neutral-200/60 bg-white/70 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
          <a href="#top" className="flex items-center gap-2">
            <div className="grid h-9 w-9 place-items-center rounded-xl bg-neutral-900 text-white">
              <span className="text-sm font-semibold">C</span>
            </div>
            <div className="leading-tight">
              <div className="text-sm font-semibold">Coby</div>
              <div className="text-[11px] text-neutral-500">Stripe Ops Teammate</div>
            </div>
          </a>

          <nav className="hidden items-center gap-5 text-sm text-neutral-700 md:flex">
            <a className="hover:text-neutral-900" href="#how">
              How it works
            </a>
            <a className="hover:text-neutral-900" href="#surfaces">
              Product
            </a>
            <a className="hover:text-neutral-900" href="#pricing">
              Usage & Plan
            </a>
            <a className="hover:text-neutral-900" href="#faq">
              FAQ
            </a>
          </nav>

          <div className="flex items-center gap-2">
            <Magnet>
              <SecondaryButton href="#pricing">See pricing</SecondaryButton>
            </Magnet>
            <Magnet>
              <PrimaryButton href="#cta">Request access</PrimaryButton>
            </Magnet>
          </div>
        </div>
      </header>

      {/* Hero */}
      <main id="top" className="relative">
        <section className="mx-auto max-w-6xl px-4 pt-14 md:pt-20">
          <div className="grid items-center gap-10 md:grid-cols-[1.1fr_.9fr]">
            <div>
              <div className="mb-4 flex flex-wrap gap-2">
                <Pill>
                  <Icon.Shield className="h-4 w-4" />
                  High-trust, Stripe-native
                </Pill>
                <Pill>
                  <Icon.Bolt className="h-4 w-4" />
                  Proactive insights + actions
                </Pill>
              </div>

              <h1 className="text-balance text-4xl font-semibold tracking-tight md:text-6xl">
                Meet Coby — your{" "}
                <span className="inline-flex items-center">
                  <ShinyText text="Stripe Ops Teammate" className="text-neutral-900" speed={3.2} />
                </span>
              </h1>

              <p className="mt-5 max-w-xl text-balance text-base text-neutral-600 md:text-lg">
                Coby detects what changed (auth rate, volume, failed payments, disputes), explains why it matters in
                plain English, and recommends the safest next step — with approvals, guardrails, and a clear audit log.
              </p>

              <div className="mt-7 flex flex-wrap gap-3">
                <Magnet>
                  <PrimaryButton href="#cta">Get early access</PrimaryButton>
                </Magnet>
                <Magnet>
                  <SecondaryButton href="#surfaces">See the product</SecondaryButton>
                </Magnet>
              </div>

              <div className="mt-7 grid gap-3 sm:grid-cols-3">
                <SpotlightCard className="rounded-2xl border border-neutral-200 bg-white p-4">
                  <div className="text-xs font-semibold text-neutral-900">30 seconds</div>
                  <div className="mt-1 text-xs text-neutral-600">Understand value fast</div>
                </SpotlightCard>
                <SpotlightCard className="rounded-2xl border border-neutral-200 bg-white p-4">
                  <div className="text-xs font-semibold text-neutral-900">2 minutes</div>
                  <div className="mt-1 text-xs text-neutral-600">Diagnose & act</div>
                </SpotlightCard>
                <SpotlightCard className="rounded-2xl border border-neutral-200 bg-white p-4">
                  <div className="text-xs font-semibold text-neutral-900">Guardrails</div>
                  <div className="mt-1 text-xs text-neutral-600">Approve vs Auto</div>
                </SpotlightCard>
              </div>
            </div>

            <div className="relative">
              <SpotlightCard className="rounded-3xl border border-neutral-200 bg-white p-5 shadow-sm">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-xs font-semibold text-neutral-900">Today in payments ops</div>
                    <div className="mt-1 text-xs text-neutral-600">Coby's 2-minute daily check</div>
                  </div>
                  <MockTag label="Live" tone="ok" />
                </div>
                <div className="mt-4 grid gap-3">
                  <div className="grid gap-2 md:grid-cols-2">
                    <MiniMetric label="Auth rate" value="92.8%" delta="-1.2%" deltaTone="warn" />
                    <MiniMetric label="Failed payments" value="143" delta="+18%" deltaTone="warn" />
                  </div>
                  <MockCobySummary />
                </div>
              </SpotlightCard>

              <div className="pointer-events-none absolute -bottom-6 -left-6 hidden h-28 w-28 rounded-full bg-emerald-500/20 blur-2xl md:block" />
              <div className="pointer-events-none absolute -top-6 -right-6 hidden h-28 w-28 rounded-full bg-indigo-500/20 blur-2xl md:block" />
            </div>
          </div>
        </section>

        {/* How it works */}
        <section id="how" className="mx-auto mt-16 max-w-6xl px-4 md:mt-24">
          <SectionHeader
            eyebrow="Product philosophy"
            title="Not a dashboard. A teammate."
            subtitle="Coby's job is to notice operational changes, translate them into decisions, and help you execute safely — without turning your day into 'investigation mode.'"
          />

          <div className="mt-10 grid gap-4 md:grid-cols-5">
            {["Detect", "Explain", "Recommend", "Execute", "Learn"].map((step, idx) => (
              <SpotlightCard
                key={step}
                className="rounded-2xl border border-neutral-200 bg-white p-4"
              >
                <div className="text-xs font-semibold text-neutral-900">
                  <span className="mr-2 inline-flex h-6 w-6 items-center justify-center rounded-lg bg-neutral-900 text-[11px] font-bold text-white">
                    {idx + 1}
                  </span>
                  {step}
                </div>
                <div className="mt-2 text-xs text-neutral-600">
                  {step === "Detect" && "Spikes, dips, anomalies and emerging risks."}
                  {step === "Explain" && "Plain-English summary + likely drivers."}
                  {step === "Recommend" && "Ranked actions with impact estimates."}
                  {step === "Execute" && "Approve mode by default + audit log."}
                  {step === "Learn" && "Track outcomes and tune thresholds."}
                </div>
              </SpotlightCard>
            ))}
          </div>

          <div className="mt-6 grid gap-4 md:grid-cols-3">
            <SpotlightCard className="rounded-2xl border border-neutral-200 bg-white p-5">
              <div className="flex items-start gap-3">
                <div className="grid h-9 w-9 place-items-center rounded-xl bg-neutral-900 text-white">
                  <Icon.Chart className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-sm font-semibold">Job A — Daily check</div>
                  <p className="mt-1 text-sm text-neutral-600">
                    "What changed since yesterday and what should I do?"
                  </p>
                  <div className="mt-3 rounded-2xl bg-neutral-50 p-3 text-xs text-neutral-700">
                    Coby flags the top 1–3 changes, estimates impact, and offers the next safest action.
                  </div>
                </div>
              </div>
            </SpotlightCard>

            <SpotlightCard className="rounded-2xl border border-neutral-200 bg-white p-5">
              <div className="flex items-start gap-3">
                <div className="grid h-9 w-9 place-items-center rounded-xl bg-neutral-900 text-white">
                  <Icon.Bolt className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-sm font-semibold">Job B — Something went wrong</div>
                  <p className="mt-1 text-sm text-neutral-600">
                    "Disputes spiked / auth dropped — why, impact, what now?"
                  </p>
                  <div className="mt-3 rounded-2xl bg-neutral-50 p-3 text-xs text-neutral-700">
                    Hypotheses ranked by confidence, top drivers, and an action checklist.
                  </div>
                </div>
              </div>
            </SpotlightCard>

            <SpotlightCard className="rounded-2xl border border-neutral-200 bg-white p-5">
              <div className="flex items-start gap-3">
                <div className="grid h-9 w-9 place-items-center rounded-xl bg-neutral-900 text-white">
                  <Icon.Shield className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-sm font-semibold">Job C — Prevent it again</div>
                  <p className="mt-1 text-sm text-neutral-600">
                    "Create an automation: alert Slack + optional actions."
                  </p>
                  <div className="mt-3 rounded-2xl bg-neutral-50 p-3 text-xs text-neutral-700">
                    A workflow builder that feels powerful — with guardrails and an audit log.
                  </div>
                </div>
              </div>
            </SpotlightCard>
          </div>
        </section>

        {/* Product surfaces (mock) */}
        <section id="surfaces" className="mx-auto mt-16 max-w-6xl px-4 md:mt-24">
          <SectionHeader
            eyebrow="MVP scope"
            title="Core surfaces you'll use every week"
            subtitle="Coby Home for your daily check, Alerts for triage, Automations to prevent repeats, and Daily Brief to keep your team aligned in Slack or email."
          />

          <div className="mt-10">
            <TabsMock />
          </div>
        </section>

        {/* Usage + Pricing */}
        <section id="pricing" className="mx-auto mt-16 max-w-6xl px-4 md:mt-24">
          <SectionHeader
            eyebrow="Usage + plan"
            title="Usage-based, so it scales with you"
            subtitle="Track 'Coby hours' (or usage units) transparently. You'll always know what actions consumed usage, and you'll get upgrade prompts only when it makes sense."
          />

          <div className="mt-10 grid gap-4 md:grid-cols-3">
            <SpotlightCard className="rounded-2xl border border-neutral-200 bg-white p-6">
              <div className="text-sm font-semibold">Starter</div>
              <div className="mt-1 text-sm text-neutral-600">For early teams</div>
              <div className="mt-5 text-3xl font-semibold">$49</div>
              <div className="text-xs text-neutral-500">/ month + usage</div>
              <ul className="mt-4 space-y-2 text-sm text-neutral-700">
                <li>• Daily brief + basic alerts</li>
                <li>• Drilldowns + actions (approve)</li>
                <li>• Slack integration</li>
              </ul>
              <div className="mt-6">
                <Magnet>
                  <PrimaryButton href="#cta">Request access</PrimaryButton>
                </Magnet>
              </div>
            </SpotlightCard>

            <SpotlightCard className="rounded-2xl border border-neutral-200 bg-neutral-900 p-6 text-white">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-sm font-semibold">Growth</div>
                  <div className="mt-1 text-sm text-white/70">Most popular</div>
                </div>
                <span className="rounded-full bg-white/10 px-2 py-1 text-[11px] font-medium">Recommended</span>
              </div>
              <div className="mt-5 text-3xl font-semibold">$149</div>
              <div className="text-xs text-white/70">/ month + usage</div>
              <ul className="mt-4 space-y-2 text-sm text-white/80">
                <li>• Advanced alert rules</li>
                <li>• Automations v1 (approve + auto)</li>
                <li>• Audit/history + test runs</li>
              </ul>
              <div className="mt-6">
                <Magnet>
                  <a
                    href="#cta"
                    className="inline-flex items-center justify-center rounded-xl bg-white px-4 py-2 text-sm font-semibold text-neutral-900 shadow-sm transition hover:opacity-90"
                  >
                    Get early access
                  </a>
                </Magnet>
              </div>
            </SpotlightCard>

            <SpotlightCard className="rounded-2xl border border-neutral-200 bg-white p-6">
              <div className="text-sm font-semibold">Scale</div>
              <div className="mt-1 text-sm text-neutral-600">For high volume</div>
              <div className="mt-5 text-3xl font-semibold">Custom</div>
              <div className="text-xs text-neutral-500">SLA + controls</div>
              <ul className="mt-4 space-y-2 text-sm text-neutral-700">
                <li>• Multi-workspace Slack routing</li>
                <li>• Permission scopes + SSO</li>
                <li>• Custom workflows + support</li>
              </ul>
              <div className="mt-6">
                <Magnet>
                  <SecondaryButton href="#cta">Talk to us</SecondaryButton>
                </Magnet>
              </div>
            </SpotlightCard>
          </div>

          <div className="mt-6 grid gap-4 md:grid-cols-2">
            <SpotlightCard className="rounded-2xl border border-neutral-200 bg-white p-6">
              <div className="text-sm font-semibold">Usage snapshot</div>
              <p className="mt-2 text-sm text-neutral-600">
                Example: this month you used <span className="font-semibold text-neutral-900">14.2</span> Coby hours.
              </p>
              <div className="mt-4 flex items-end gap-4">
                <div className="rounded-2xl bg-neutral-50 p-4">
                  <div className="text-xs font-medium text-neutral-600">Hours used</div>
                  <div className="mt-1 text-3xl font-semibold text-neutral-900">
                    <Counter from={0} to={14.2} decimals={1} />
                  </div>
                </div>
                <div className="text-sm text-neutral-700">
                  <div className="font-semibold">What consumes usage</div>
                  <ul className="mt-2 list-disc space-y-1 pl-4 text-sm text-neutral-600">
                    <li>Deep drilldowns (drivers + cohorts)</li>
                    <li>Generating briefs/alerts summaries</li>
                    <li>Automation test runs</li>
                  </ul>
                </div>
              </div>
            </SpotlightCard>

            <SpotlightCard className="rounded-2xl border border-neutral-200 bg-white p-6">
              <div className="text-sm font-semibold">Trust, by default</div>
              <p className="mt-2 text-sm text-neutral-600">
                Clear permissions, explicit actions, and a built-in audit trail.
              </p>
              <div className="mt-4 grid gap-2">
                <div className="rounded-2xl bg-neutral-50 p-3 text-sm text-neutral-700">
                  <span className="font-semibold">Approve mode:</span> Coby recommends actions — you confirm.
                </div>
                <div className="rounded-2xl bg-neutral-50 p-3 text-sm text-neutral-700">
                  <span className="font-semibold">Auto mode:</span> Only for actions you explicitly whitelist.
                </div>
                <div className="rounded-2xl bg-neutral-50 p-3 text-sm text-neutral-700">
                  <span className="font-semibold">Audit log:</span> "What Coby did" vs "what you did."
                </div>
              </div>
            </SpotlightCard>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="mx-auto mt-16 max-w-6xl px-4 pb-20 md:mt-24">
          <SectionHeader
            eyebrow="FAQ"
            title="Questions merchants ask before they trust an ops agent"
            subtitle="We designed Coby to earn trust with clarity, control, and a clean Stripe-native experience."
          />

          <div className="mt-10 grid gap-4 md:grid-cols-2">
            {[
              {
                q: "Does Coby take actions automatically?",
                a: "By default, no. Coby starts in Approve mode. You can enable Auto mode only for specific whitelisted actions, with logs and test runs.",
              },
              {
                q: "What if you don't have enough data to explain the root cause?",
                a: "Coby degrades gracefully: it will show top drivers when available, and otherwise present best-effort hypotheses with confidence and the next safest action.",
              },
              {
                q: "How do alerts work in Slack?",
                a: "You'll choose a default channel and a schedule. Alerts include what happened, impact, likely drivers, and suggested actions — with links back into Stripe.",
              },
              {
                q: "How is usage measured?",
                a: "Usage is tied to compute-heavy tasks (deep drilldowns, brief generation, automation test runs). You'll always see what consumed usage and why.",
              },
            ].map((item) => (
              <SpotlightCard
                key={item.q}
                className="rounded-2xl border border-neutral-200 bg-white p-6"
              >
                <div className="text-sm font-semibold">{item.q}</div>
                <p className="mt-2 text-sm text-neutral-600">{item.a}</p>
              </SpotlightCard>
            ))}
          </div>

          {/* CTA */}
          <div id="cta" className="mt-10 rounded-3xl border border-neutral-200 bg-white p-6 md:p-10">
            <div className="grid items-center gap-6 md:grid-cols-[1.2fr_.8fr]">
              <div>
                <div className="text-2xl font-semibold">Ready to have a payments ops brain?</div>
                <p className="mt-2 text-neutral-600">
                  Get early access to Coby inside Stripe — and be first in line for Slack + email briefs.
                </p>
                <div className="mt-5 flex flex-wrap gap-3">
                  <Magnet>
                    <PrimaryButton href="mailto:hello@coby.so?subject=Coby%20Early%20Access">
                      Email for access
                    </PrimaryButton>
                  </Magnet>
                  <Magnet>
                    <SecondaryButton href="#surfaces">Review the MVP UX</SecondaryButton>
                  </Magnet>
                </div>
              </div>
              <SpotlightCard className="rounded-2xl border border-neutral-200 bg-neutral-50 p-5">
                <div className="text-xs font-semibold text-neutral-900">What you'll get</div>
                <ul className="mt-2 list-disc space-y-1 pl-4 text-sm text-neutral-700">
                  <li>Daily brief + anomaly detection</li>
                  <li>Alerts feed + drilldowns + actions</li>
                  <li>Automation builder v1 (guardrails)</li>
                  <li>Usage tracking + clear permissions</li>
                </ul>
              </SpotlightCard>
            </div>
          </div>

          <footer className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-neutral-200/60 pt-6 text-sm text-neutral-500 md:flex-row">
            <div>© {year} Coby. All rights reserved.</div>
            <div className="flex items-center gap-4">
              <a className="hover:text-neutral-900" href="#top">
                Back to top
              </a>
              <a className="hover:text-neutral-900" href="mailto:hello@coby.so">
                Contact
              </a>
            </div>
          </footer>
        </section>
      </main>
    </div>
  );
}
