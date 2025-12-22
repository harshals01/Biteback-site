import AppShell from "@/components/AppShell";
import { ButtonLink, Card, SectionTitle, StatCard } from "@/components/ui";

export default function DonorDashboardPage() {
  return (
    <AppShell role="donor">
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <SectionTitle
            title="Today"
            subtitle="Create a new listing or manage active pickups."
          />
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            <StatCard
              label="Active listings"
              value="—"
              hint="Awaiting data"
              tone="emerald"
            />
            <StatCard
              label="Pending pickups"
              value="—"
              hint="Awaiting data"
              tone="emerald"
            />
            <StatCard
              label="Delivered this week"
              value="—"
              hint="Awaiting data"
              tone="emerald"
            />
          </div>

          <div className="mt-5 flex flex-wrap gap-2">
            <ButtonLink href="/donor/listings/new" variant="primary">
              Create surplus listing
            </ButtonLink>
            <ButtonLink href="/donor/listings">View listings</ButtonLink>
            <ButtonLink href="/donor/impact">Impact dashboard</ButtonLink>
          </div>
        </Card>

        <Card>
          <SectionTitle
            title="Listing Checklist"
            subtitle="A fast, consistent way to reduce waste."
          />
          <ol className="space-y-3 text-sm text-white/70">
            <li className="rounded-2xl bg-black/20 p-3 ring-1 ring-white/10">
              Add food type, quantity, and packaging notes.
            </li>
            <li className="rounded-2xl bg-black/20 p-3 ring-1 ring-white/10">
              Set expiry and pickup window.
            </li>
            <li className="rounded-2xl bg-black/20 p-3 ring-1 ring-white/10">
              Confirm pickup location (GPS).
            </li>
          </ol>
        </Card>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-2">
        <Card>
          <SectionTitle
            title="Active Timeline"
            subtitle="Listed → Picked → Delivered"
          />
          <div className="space-y-2">
            {["Listed", "Picked", "Delivered"].map((s) => (
              <div
                key={s}
                className="flex items-center justify-between rounded-2xl bg-black/20 px-4 py-3 ring-1 ring-white/10"
              >
                <div className="text-sm text-white/80">{s}</div>
                <div className="text-xs text-white/55">—</div>
              </div>
            ))}
          </div>
        </Card>

        <Card>
          <SectionTitle
            title="Rewards & Recognition"
            subtitle="Prototype UI for points and CSR badges."
          />
          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-2xl bg-black/20 p-4 ring-1 ring-white/10">
              <div className="text-xs text-white/60">Points</div>
              <div className="mt-1 text-xl font-semibold text-white">—</div>
            </div>
            <div className="rounded-2xl bg-black/20 p-4 ring-1 ring-white/10">
              <div className="text-xs text-white/60">CSR level</div>
              <div className="mt-1 text-xl font-semibold text-white">—</div>
            </div>
          </div>
        </Card>
      </div>
    </AppShell>
  );
}
