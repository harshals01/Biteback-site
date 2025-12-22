import AppShell from "@/components/AppShell";
import { Card, SectionTitle, StatCard } from "@/components/ui";

export default function DonorImpactPage() {
  return (
    <AppShell role="donor">
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <SectionTitle
            title="Impact dashboard"
            subtitle="Meals delivered, CO₂ saved, and recognition (UI scaffold)."
          />
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            <StatCard label="Meals delivered" value="—" tone="emerald" />
            <StatCard label="CO₂ saved" value="—" tone="emerald" />
            <StatCard label="Waste prevented" value="—" tone="emerald" />
          </div>

          <div className="mt-4 rounded-3xl bg-black/20 p-6 ring-1 ring-white/10">
            <div className="text-sm font-medium text-white/85">
              Monthly trend
            </div>
            <div className="mt-2 text-sm text-white/60">
              Placeholder for charts and downloadable reports.
            </div>
          </div>
        </Card>

        <Card>
          <SectionTitle title="Rewards" subtitle="Points and CSR badges" />
          <div className="space-y-3">
            <div className="rounded-2xl bg-black/20 p-4 ring-1 ring-white/10">
              <div className="text-xs text-white/60">Points</div>
              <div className="mt-1 text-xl font-semibold text-white">—</div>
            </div>
            <div className="rounded-2xl bg-black/20 p-4 ring-1 ring-white/10">
              <div className="text-xs text-white/60">Badge</div>
              <div className="mt-1 text-sm text-white/70">—</div>
            </div>
            <div className="rounded-2xl bg-black/20 p-4 ring-1 ring-white/10">
              <div className="text-xs text-white/60">Shareable statement</div>
              <div className="mt-1 text-sm text-white/70">
                “We helped reduce waste and serve our community.”
              </div>
            </div>
          </div>
        </Card>
      </div>
    </AppShell>
  );
}
