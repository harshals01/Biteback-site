import AppShell from "@/components/AppShell";
import { ButtonLink, Card, SectionTitle, StatCard } from "@/components/ui";

export default function AdminDashboardPage() {
  return (
    <AppShell role="admin">
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <SectionTitle
            title="Operations overview"
            subtitle="Monitor platform activity and enforce trust & safety."
          />
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            <StatCard
              label="New verifications"
              value="—"
              hint="Awaiting data"
              tone="amber"
            />
            <StatCard
              label="Active deliveries"
              value="—"
              hint="Awaiting data"
              tone="amber"
            />
            <StatCard
              label="Incidents"
              value="—"
              hint="Awaiting data"
              tone="amber"
            />
          </div>

          <div className="mt-5 flex flex-wrap gap-2">
            <ButtonLink href="/admin/verifications" variant="primary">
              Review verifications
            </ButtonLink>
            <ButtonLink href="/admin/operations">View operations</ButtonLink>
            <ButtonLink href="/admin/analytics">Analytics</ButtonLink>
          </div>
        </Card>

        <Card>
          <SectionTitle title="Trust & Compliance" subtitle="Prototype checklist" />
          <div className="space-y-3 text-sm text-white/70">
            <div className="rounded-2xl bg-black/20 p-3 ring-1 ring-white/10">
              Validate NGO documents and service areas.
            </div>
            <div className="rounded-2xl bg-black/20 p-3 ring-1 ring-white/10">
              Monitor expiry handling and cold-chain notes.
            </div>
            <div className="rounded-2xl bg-black/20 p-3 ring-1 ring-white/10">
              Audit delivery confirmations and disputes.
            </div>
          </div>
        </Card>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-2">
        <Card>
          <SectionTitle
            title="Recent activity"
            subtitle="Sample table layout (data later)."
          />
          <div className="overflow-hidden rounded-2xl ring-1 ring-white/10">
            <div className="grid grid-cols-[1.2fr_.8fr_.8fr] gap-0 bg-white/[0.04] px-4 py-3 text-xs font-medium text-white/70">
              <div>Event</div>
              <div>Status</div>
              <div className="text-right">Time</div>
            </div>
            {[
              { e: "NGO verification submitted", s: "Pending", t: "—" },
              { e: "Donation accepted", s: "In progress", t: "—" },
              { e: "Delivery completed", s: "Success", t: "—" },
            ].map((row) => (
              <div
                key={row.e}
                className="grid grid-cols-[1.2fr_.8fr_.8fr] gap-0 border-t border-white/10 bg-black/20 px-4 py-3 text-sm"
              >
                <div className="text-white/85">{row.e}</div>
                <div className="text-white/60">{row.s}</div>
                <div className="text-right text-white/55">{row.t}</div>
              </div>
            ))}
          </div>
        </Card>

        <Card>
          <SectionTitle
            title="Reporting"
            subtitle="Exportable reports and dashboards will be wired up next."
          />
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div className="rounded-2xl bg-black/20 p-4 ring-1 ring-white/10">
              <div className="text-xs text-white/60">Meals delivered</div>
              <div className="mt-1 text-xl font-semibold text-white">—</div>
            </div>
            <div className="rounded-2xl bg-black/20 p-4 ring-1 ring-white/10">
              <div className="text-xs text-white/60">CO₂ saved</div>
              <div className="mt-1 text-xl font-semibold text-white">—</div>
            </div>
            <div className="rounded-2xl bg-black/20 p-4 ring-1 ring-white/10 sm:col-span-2">
              <div className="text-xs text-white/60">Notes</div>
              <div className="mt-1 text-sm text-white/65">
                Once auth + database are implemented, this section will pull real
                metrics and support export workflows.
              </div>
            </div>
          </div>
        </Card>
      </div>
    </AppShell>
  );
}
