"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import React, { useMemo, useState } from "react";

type Role = "donor" | "receiver" | "delivery" | "admin";

type NavItem = {
  label: string;
  href: string;
};

function cx(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

function Icon({
  name,
  className,
}: {
  name:
    | "menu"
    | "close"
    | "spark"
    | "location"
    | "box"
    | "truck"
    | "shield"
    | "leaf"
    | "chart";
  className?: string;
}) {
  const common = cx("h-5 w-5", className);
  switch (name) {
    case "menu":
      return (
        <svg
          className={common}
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M4 7h16M4 12h16M4 17h16"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      );
    case "close":
      return (
        <svg
          className={common}
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M6 6l12 12M18 6L6 18"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      );
    case "spark":
      return (
        <svg
          className={common}
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M12 2l1.2 4.6L18 8l-4.8 1.4L12 14l-1.2-4.6L6 8l4.8-1.4L12 2Z"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <path
            d="M5 13l.7 2.6L8 16.3l-2.3.7L5 19l-.7-2.6L2 15.6l2.3-.7L5 13Z"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "location":
      return (
        <svg
          className={common}
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M12 21s7-6 7-12a7 7 0 1 0-14 0c0 6 7 12 7 12Z"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <path
            d="M12 12a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z"
            stroke="currentColor"
            strokeWidth="2"
          />
        </svg>
      );
    case "box":
      return (
        <svg
          className={common}
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M21 8.5 12 13 3 8.5M21 8.5 12 4 3 8.5M21 8.5V19a2 2 0 0 1-1.1 1.8L12 24l-7.9-3.2A2 2 0 0 1 3 19V8.5"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path
            d="M12 13v11"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "truck":
      return (
        <svg
          className={common}
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M3 7h11v10H3V7Z"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <path
            d="M14 10h4l3 3v4h-7v-7Z"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <path
            d="M7 20a2 2 0 1 0 0-4 2 2 0 0 0 0 4ZM18 20a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z"
            stroke="currentColor"
            strokeWidth="2"
          />
        </svg>
      );
    case "shield":
      return (
        <svg
          className={common}
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M12 2 20 6v7c0 5-3.5 9-8 9s-8-4-8-9V6l8-4Z"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <path
            d="M9 12l2 2 4-5"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "leaf":
      return (
        <svg
          className={common}
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M20 3s-7 1-11 5-5 11-5 11 7-1 11-5 5-11 5-11Z"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <path
            d="M9 14c3-3 8-6 11-7"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      );
    case "chart":
      return (
        <svg
          className={common}
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M4 19V5M4 19h16"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path
            d="M8 16v-4M12 16V8M16 16v-6"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      );
    default:
      return null;
  }
}

function roleMeta(role: Role) {
  switch (role) {
    case "donor":
      return {
        title: "Donor Console",
        subtitle: "List surplus food. Track pickup and delivery. See impact.",
        accent: "from-emerald-500/20 via-lime-400/10 to-transparent",
        pill: "bg-emerald-400/15 text-emerald-200 ring-1 ring-emerald-400/20",
        icon: <Icon name="leaf" className="text-emerald-200" />,
      };
    case "receiver":
      return {
        title: "Receiver Console",
        subtitle: "Find nearby food. Accept quickly. Coordinate delivery.",
        accent: "from-sky-500/20 via-indigo-400/10 to-transparent",
        pill: "bg-sky-400/15 text-sky-200 ring-1 ring-sky-400/20",
        icon: <Icon name="location" className="text-sky-200" />,
      };
    case "delivery":
      return {
        title: "Delivery Partner Console",
        subtitle: "Accept tasks. Follow routes. Confirm handoffs.",
        accent: "from-fuchsia-500/20 via-purple-400/10 to-transparent",
        pill: "bg-fuchsia-400/15 text-fuchsia-200 ring-1 ring-fuchsia-400/20",
        icon: <Icon name="truck" className="text-fuchsia-200" />,
      };
    case "admin":
      return {
        title: "Admin Console",
        subtitle: "Verify users. Monitor operations. Review analytics.",
        accent: "from-amber-500/20 via-orange-400/10 to-transparent",
        pill: "bg-amber-400/15 text-amber-200 ring-1 ring-amber-400/20",
        icon: <Icon name="shield" className="text-amber-200" />,
      };
  }
}

export default function AppShell({
  role,
  children,
}: {
  role: Role;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const meta = roleMeta(role);

  const nav = useMemo<NavItem[]>(() => {
    const base = `/${role}`;
    if (role === "admin") {
      return [
        { label: "Overview", href: `${base}` },
        { label: "Verifications", href: `${base}/verifications` },
        { label: "Operations", href: `${base}/operations` },
        { label: "Analytics", href: `${base}/analytics` },
      ];
    }
    if (role === "delivery") {
      return [
        { label: "Tasks", href: `${base}` },
        { label: "Route", href: `${base}/route` },
        { label: "History", href: `${base}/history` },
      ];
    }
    if (role === "receiver") {
      return [
        { label: "Nearby Map", href: `${base}` },
        { label: "Requests", href: `${base}/requests` },
        { label: "Deliveries", href: `${base}/deliveries` },
        { label: "Reports", href: `${base}/reports` },
      ];
    }
    return [
      { label: "Dashboard", href: `${base}` },
      { label: "Create Listing", href: `${base}/listings/new` },
      { label: "Listings", href: `${base}/listings` },
      { label: "Impact", href: `${base}/impact` },
    ];
  }, [role]);

  const sidebar = (
    <aside className="flex h-full flex-col">
      <div className="px-4 pt-4">
        <Link
          href="/"
          className="group flex items-center justify-between rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3 backdrop-blur transition hover:bg-white/[0.06]"
        >
          <div className="flex items-center gap-3">
            <div className="grid h-10 w-10 place-items-center rounded-xl bg-white/[0.06] ring-1 ring-white/10">
              <Icon name="spark" className="text-white/90" />
            </div>
            <div className="leading-tight">
              <div className="text-sm font-semibold text-white">SFDP</div>
              <div className="text-xs text-white/60">Smart Redistribution</div>
            </div>
          </div>
          <span
            className={cx(
              "rounded-full px-2.5 py-1 text-[11px] font-medium",
              meta.pill
            )}
          >
            {role.toUpperCase()}
          </span>
        </Link>
      </div>

      <nav className="mt-4 flex-1 space-y-1 px-2">
        {nav.map((item) => {
          const active =
            pathname === item.href ||
            (item.href !== `/${role}` && pathname?.startsWith(item.href));
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className={cx(
                "flex items-center justify-between rounded-xl px-3 py-2 text-sm transition",
                active
                  ? "bg-white/[0.08] text-white ring-1 ring-white/10"
                  : "text-white/70 hover:bg-white/[0.06] hover:text-white"
              )}
            >
              <span>{item.label}</span>
              <span
                className={cx(
                  "h-2 w-2 rounded-full",
                  active ? "bg-white/70" : "bg-transparent"
                )}
                aria-hidden="true"
              />
            </Link>
          );
        })}
      </nav>

      <div className="px-4 pb-4">
        <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
          <div className="flex items-center gap-3">
            <div className="grid h-9 w-9 place-items-center rounded-xl bg-white/[0.06] ring-1 ring-white/10">
              <Icon name="chart" className="text-white/80" />
            </div>
            <div className="min-w-0">
              <div className="text-sm font-medium text-white/90">
                Impact Snapshot
              </div>
              <div className="truncate text-xs text-white/60">
                Prototype UI only (auth + data next)
              </div>
            </div>
          </div>
          <div className="mt-3 grid grid-cols-2 gap-2 text-xs">
            <div className="rounded-xl bg-black/20 px-3 py-2 ring-1 ring-white/10">
              <div className="text-white/60">Meals</div>
              <div className="text-white">—</div>
            </div>
            <div className="rounded-xl bg-black/20 px-3 py-2 ring-1 ring-white/10">
              <div className="text-white/60">CO₂ Saved</div>
              <div className="text-white">—</div>
            </div>
          </div>
        </div>
      </div>
    </aside>
  );

  return (
    <div className="min-h-screen bg-neutral-950">
      {/* Mobile topbar */}
      <div className="sticky top-0 z-40 border-b border-white/10 bg-neutral-950/75 backdrop-blur md:hidden">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
          <button
            type="button"
            onClick={() => setOpen(true)}
            className="inline-flex items-center gap-2 rounded-xl bg-white/[0.06] px-3 py-2 text-sm text-white ring-1 ring-white/10 hover:bg-white/[0.08]"
          >
            <Icon name="menu" />
            Menu
          </button>
          <Link href="/" className="text-sm font-semibold text-white">
            SFDP
          </Link>
          <span className={cx("rounded-full px-2.5 py-1 text-[11px]", meta.pill)}>
            {role.toUpperCase()}
          </span>
        </div>
      </div>

      {/* Mobile drawer */}
      {open && (
        <div className="fixed inset-0 z-50 md:hidden" role="dialog" aria-modal>
          <div
            className="absolute inset-0 bg-black/60"
            onClick={() => setOpen(false)}
          />
          <div className="absolute inset-y-0 left-0 w-[86%] max-w-sm border-r border-white/10 bg-neutral-950">
            <div className="flex items-center justify-between px-4 py-3">
              <div className="text-sm font-semibold text-white">Navigation</div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="rounded-xl bg-white/[0.06] p-2 text-white ring-1 ring-white/10 hover:bg-white/[0.08]"
              >
                <Icon name="close" />
              </button>
            </div>
            {sidebar}
          </div>
        </div>
      )}

      <div className="mx-auto grid max-w-6xl grid-cols-1 md:grid-cols-[260px_1fr]">
        {/* Desktop sidebar */}
        <div className="sticky top-0 hidden h-screen border-r border-white/10 bg-neutral-950 md:block">
          {sidebar}
        </div>

        {/* Main */}
        <main className="p-4 md:p-8">
          <header
            className={cx(
              "relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] p-6",
              "shadow-[0_1px_0_0_rgba(255,255,255,0.06)_inset]"
            )}
          >
            <div
              className={cx(
                "pointer-events-none absolute inset-0 bg-gradient-to-br",
                meta.accent
              )}
              aria-hidden="true"
            />
            <div className="relative flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
              <div className="flex items-start gap-3">
                <div className="grid h-11 w-11 place-items-center rounded-2xl bg-white/[0.06] ring-1 ring-white/10">
                  {meta.icon}
                </div>
                <div>
                  <h1 className="text-xl font-semibold text-white">
                    {meta.title}
                  </h1>
                  <p className="mt-1 max-w-2xl text-sm text-white/65">
                    {meta.subtitle}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap gap-2">
                <Link
                  href="/"
                  className="rounded-xl bg-white/[0.06] px-4 py-2 text-sm text-white ring-1 ring-white/10 hover:bg-white/[0.08]"
                >
                  Switch role
                </Link>
                <button
                  type="button"
                  className="rounded-xl bg-white px-4 py-2 text-sm font-medium text-neutral-950 hover:bg-white/90"
                >
                  Primary action
                </button>
              </div>
            </div>
          </header>

          <section className="mt-6">{children}</section>
        </main>
      </div>
    </div>
  );
}
