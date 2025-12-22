import Link from "next/link";
import React from "react";

function cx(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

export function Card({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div
      className={cx(
        "group relative overflow-hidden rounded-3xl p-[1px]",
        "bg-gradient-to-br from-white/15 via-white/5 to-transparent",
        className
      )}
    >
      <div
        className={cx(
          "relative rounded-3xl border border-white/10 bg-white/[0.03] p-5",
          "shadow-[0_1px_0_0_rgba(255,255,255,0.06)_inset] backdrop-blur"
        )}
      >
        <div
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          aria-hidden="true"
        >
          <div className="absolute -top-24 left-1/2 h-44 w-44 -translate-x-1/2 rounded-full bg-white/10 blur-3xl" />
        </div>
        <div className="relative">{children}</div>
      </div>
    </div>
  );
}

export function StatCard({
  label,
  value,
  hint,
  tone = "neutral",
}: {
  label: string;
  value: string;
  hint?: string;
  tone?: "neutral" | "emerald" | "sky" | "fuchsia" | "amber";
}) {
  const toneClass =
    tone === "emerald"
      ? "ring-emerald-400/25 bg-emerald-500/5"
      : tone === "sky"
      ? "ring-sky-400/25 bg-sky-500/5"
      : tone === "fuchsia"
      ? "ring-fuchsia-400/25 bg-fuchsia-500/5"
      : tone === "amber"
      ? "ring-amber-400/25 bg-amber-500/5"
      : "ring-white/10 bg-white/[0.03]";

  return (
    <div className={cx("rounded-2xl p-4 ring-1", toneClass)}>
      <div className="text-xs text-white/60">{label}</div>
      <div className="mt-1 text-2xl font-semibold tracking-tight text-white">
        {value}
      </div>
      {hint ? <div className="mt-1 text-xs text-white/55">{hint}</div> : null}
    </div>
  );
}

export function ButtonLink({
  href,
  children,
  variant = "secondary",
}: {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary";
}) {
  return (
    <Link
      href={href}
      className={cx(
        "inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2 text-sm font-medium transition",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/25",
        variant === "primary"
          ? "bg-white text-neutral-950 hover:bg-white/90"
          : "bg-white/[0.06] text-white ring-1 ring-white/12 hover:bg-white/[0.08]"
      )}
    >
      {children}
    </Link>
  );
}

export function SectionTitle({
  title,
  subtitle,
}: {
  title: string;
  subtitle?: string;
}) {
  return (
    <div className="mb-3">
      <div className="text-sm font-semibold text-white">{title}</div>
      {subtitle ? (
        <div className="mt-1 text-sm leading-relaxed text-white/60">
          {subtitle}
        </div>
      ) : null}
    </div>
  );
}
