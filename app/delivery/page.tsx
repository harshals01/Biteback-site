import AppShell from "@/components/AppShell";
import { Card, SectionTitle, StatCard } from "@/components/ui";

export default function DeliveryDashboardPage() {
  return (
    <AppShell role="delivery">
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <SectionTitle
            title="Task queue"
            subtitle="Accept tasks and follow an optimized route (next steps)."
          />
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            <StatCard
              label="Available tasks"
              value="—"
              hint="Awaiting data"
              tone="fuchsia"
            />
            <StatCard
              label="In progress"
              value="—"
              hint="Awaiting data"
              tone="fuchsia"
            />
            <StatCard
              label="Completed today"
              value="—"
              hint="Awaiting data"
              tone="fuchsia"
            />
          </div>

          <div className="mt-5 space-y-2">
            {[
              {
                title: "Pickup: Restaurant A → Drop: Community Kitchen",
                meta: "3 stops • 5.8 km • Urgent",
              },
              { title: "Pickup: Grocery B → Drop: Food Bank", meta: "2 stops • 4.1 km" },
            ].map((t) => (
              <div
                key={t.title}
                className="flex flex-col gap-2 rounded-2xl bg-black/20 p-4 ring-1 ring-white/10 sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="min-w-0">
                  <div className="truncate text-sm font-medium text-white/90">
                    {t.title}
                  </div>
                  <div className="text-sm text-white/60">{t.meta}</div>
                </div>
                <div className="flex gap-2">
                  <button className="rounded-xl bg-white/[0.06] px-3 py-2 text-sm text-white ring-1 ring-white/10 hover:bg-white/[0.08]">
                    View
                  </button>
                  <button className="rounded-xl bg-white px-3 py-2 text-sm font-medium text-neutral-950 hover:bg-white/90">
                    Accept
                  </button>
                </div>
              </div>
            ))}
          </div>
        </Card>

        <Card>
          <SectionTitle title="Safety & SOP" subtitle="Fast checklist" />
          <ul className="space-y-3 text-sm text-white/70">
            <li className="rounded-2xl bg-black/20 p-3 ring-1 ring-white/10">
              Verify packaging integrity before pickup.
            </li>
            <li className="rounded-2xl bg-black/20 p-3 ring-1 ring-white/10">
              Confirm quantity and photo evidence at handoff.
            </li>
            <li className="rounded-2xl bg-black/20 p-3 ring-1 ring-white/10">
              Maintain safe temperature where applicable.
            </li>
          </ul>
        </Card>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-2">
        <Card>
          <SectionTitle
            title="Route preview"
            subtitle="Map and turn-by-turn will be integrated later."
          />
          <div className="rounded-3xl bg-black/20 p-6 ring-1 ring-white/10">
            <div className="text-sm text-white/70">
              Placeholder for route + live tracking UI
            </div>
            <div className="mt-3 grid grid-cols-2 gap-3">
              <div className="rounded-2xl bg-white/[0.04] p-4 ring-1 ring-white/10">
                <div className="text-xs text-white/60">Distance</div>
                <div className="mt-1 text-lg font-semibold text-white">—</div>
              </div>
              <div className="rounded-2xl bg-white/[0.04] p-4 ring-1 ring-white/10">
                <div className="text-xs text-white/60">ETA</div>
                <div className="mt-1 text-lg font-semibold text-white">—</div>
              </div>
            </div>
          </div>
        </Card>

        <Card>
          <SectionTitle
            title="Confirmations"
            subtitle="Pickup and drop confirmations will be enforced."
          />
          <div className="space-y-2">
            {[
              { label: "Pickup confirmed", value: "—" },
              { label: "Drop-off confirmed", value: "—" },
              { label: "Issue reported", value: "—" },
            ].map((r) => (
              <div
                key={r.label}
                className="flex items-center justify-between rounded-2xl bg-black/20 px-4 py-3 ring-1 ring-white/10"
              >
                <div className="text-sm text-white/80">{r.label}</div>
                <div className="text-sm text-white/60">{r.value}</div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </AppShell>
  );
}
