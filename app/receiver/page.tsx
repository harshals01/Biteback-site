import AppShell from "@/components/AppShell";
import { ButtonLink, Card, SectionTitle, StatCard } from "@/components/ui";

export default function ReceiverDashboardPage() {
  return (
    <AppShell role="receiver">
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <SectionTitle
            title="Nearby opportunities"
            subtitle="Map and filters will be connected in the next steps."
          />
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            <StatCard
              label="Nearby listings"
              value="—"
              hint="Awaiting data"
              tone="sky"
            />
            <StatCard
              label="Urgent (expiry soon)"
              value="—"
              hint="Awaiting data"
              tone="sky"
            />
            <StatCard
              label="Active deliveries"
              value="—"
              hint="Awaiting data"
              tone="sky"
            />
          </div>

          <div className="mt-5 flex flex-wrap gap-2">
            <ButtonLink href="/receiver" variant="primary">
              Open map
            </ButtonLink>
            <ButtonLink href="/receiver/requests">My requests</ButtonLink>
            <ButtonLink href="/receiver/reports">Impact reports</ButtonLink>
          </div>
        </Card>

        <Card>
          <SectionTitle title="Quick filters" subtitle="Prototype UI controls" />
          <div className="flex flex-wrap gap-2">
            {["Cooked", "Packaged", "Fresh", "Bakery", "Dry Goods"].map((t) => (
              <span
                key={t}
                className="rounded-full bg-white/[0.06] px-3 py-1.5 text-xs text-white/75 ring-1 ring-white/10"
              >
                {t}
              </span>
            ))}
          </div>
          <div className="mt-4 rounded-2xl bg-black/20 p-4 ring-1 ring-white/10">
            <div className="text-sm font-medium text-white/90">
              Urgency preference
            </div>
            <div className="mt-1 text-sm text-white/60">
              Prioritize listings expiring within a short window.
            </div>
          </div>
        </Card>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-2">
        <Card>
          <SectionTitle
            title="Incoming offers"
            subtitle="Sample list layout (data will come from backend later)."
          />
          <div className="space-y-2">
            {[
              { title: "Mixed meals", meta: "2.4 km • Pickup by 7:30 PM" },
              { title: "Bakery items", meta: "1.1 km • Pickup by 6:45 PM" },
              { title: "Fresh produce", meta: "3.2 km • Pickup by 8:00 PM" },
            ].map((row) => (
              <div
                key={row.title}
                className="flex flex-col gap-2 rounded-2xl bg-black/20 p-4 ring-1 ring-white/10 sm:flex-row sm:items-center sm:justify-between"
              >
                <div>
                  <div className="text-sm font-medium text-white/90">
                    {row.title}
                  </div>
                  <div className="text-sm text-white/60">{row.meta}</div>
                </div>
                <div className="flex gap-2">
                  <button className="rounded-xl bg-white/[0.06] px-3 py-2 text-sm text-white ring-1 ring-white/10 hover:bg-white/[0.08]">
                    Details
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
          <SectionTitle
            title="Delivery coordination"
            subtitle="Track status and generate reports."
          />
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div className="rounded-2xl bg-black/20 p-4 ring-1 ring-white/10">
              <div className="text-xs text-white/60">Next drop ETA</div>
              <div className="mt-1 text-lg font-semibold text-white">—</div>
            </div>
            <div className="rounded-2xl bg-black/20 p-4 ring-1 ring-white/10">
              <div className="text-xs text-white/60">Delivery status</div>
              <div className="mt-1 text-lg font-semibold text-white">—</div>
            </div>
          </div>
          <div className="mt-4 text-sm text-white/60">
            Real-time tracking will be added once maps and delivery workflows are
            integrated.
          </div>
        </Card>
      </div>
    </AppShell>
  );
}
