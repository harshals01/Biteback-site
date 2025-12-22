import { ButtonLink, Card } from "@/components/ui";

function RoleTile({
  title,
  subtitle,
  href,
  accent,
}: {
  title: string;
  subtitle: string;
  href: string;
  accent: string;
}) {
  return (
    <Card className="group relative overflow-hidden">
      <div
        className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${accent}`}
        aria-hidden="true"
      />
      <div className="relative">
        <div className="text-lg font-semibold text-white">{title}</div>
        <div className="mt-1 text-sm text-white/65">{subtitle}</div>
        <div className="mt-4">
          <ButtonLink href={href} variant="primary">
            Open dashboard
          </ButtonLink>
        </div>
      </div>
    </Card>
  );
}

export default function Home() {
  return (
    <div className="min-h-screen bg-neutral-950">
      <div className="mx-auto max-w-6xl px-4 py-10 md:py-14">
        <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.03] p-7 shadow-[0_1px_0_0_rgba(255,255,255,0.06)_inset] md:p-10">
          <div
            className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/10 via-transparent to-transparent"
            aria-hidden="true"
          />
          <div className="relative">
            <div className="inline-flex items-center gap-2 rounded-full bg-white/[0.06] px-3 py-1 text-xs text-white/70 ring-1 ring-white/10">
              SFDP • Smart Food Redistribution Platform
            </div>
            <h1 className="mt-4 text-3xl font-semibold tracking-tight text-white md:text-5xl">
              Reduce food waste. Deliver dignity.
            </h1>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-white/65 md:text-base">
              A role-based platform connecting surplus food donors with NGOs and
              communities—built for fast pickup, transparent delivery, and
              measurable impact.
            </p>

            <div className="mt-6 flex flex-wrap gap-2">
              <ButtonLink href="/donor" variant="primary">
                Enter as Donor
              </ButtonLink>
              <ButtonLink href="/receiver">Enter as Receiver</ButtonLink>
              <ButtonLink href="/delivery">Enter as Delivery Partner</ButtonLink>
              <ButtonLink href="/admin">Enter as Admin</ButtonLink>
            </div>
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2">
          <RoleTile
            title="Donors"
            subtitle="List surplus food with pickup windows and track status end-to-end."
            href="/donor"
            accent="from-emerald-500/20 via-lime-400/10 to-transparent"
          />
          <RoleTile
            title="Receivers (NGOs)"
            subtitle="Discover nearby donations, filter by urgency, accept fast, and coordinate delivery."
            href="/receiver"
            accent="from-sky-500/20 via-indigo-400/10 to-transparent"
          />
          <RoleTile
            title="Delivery Partners"
            subtitle="Claim delivery tasks, follow routes, and confirm pickup/drop-off."
            href="/delivery"
            accent="from-fuchsia-500/20 via-purple-400/10 to-transparent"
          />
          <RoleTile
            title="Admin"
            subtitle="Verify organizations, monitor operations, and review platform analytics."
            href="/admin"
            accent="from-amber-500/20 via-orange-400/10 to-transparent"
          />
        </div>

        <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-3">
          <Card>
            <div className="text-sm font-semibold text-white">
              Designed for speed
            </div>
            <div className="mt-2 text-sm text-white/65">
              Clear workflows and mobile-first layouts for high-pressure pickup
              windows.
            </div>
          </Card>
          <Card>
            <div className="text-sm font-semibold text-white">
              Built to scale
            </div>
            <div className="mt-2 text-sm text-white/65">
              City → national rollout with role-based consoles and operational
              oversight.
            </div>
          </Card>
          <Card>
            <div className="text-sm font-semibold text-white">
              Impact-first
            </div>
            <div className="mt-2 text-sm text-white/65">
              Track meals delivered and emissions saved—ready for CSR reporting.
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
