import AppShell from "@/components/AppShell";
import { ButtonLink, Card, SectionTitle } from "@/components/ui";

export default function DonorListingsPage() {
  return (
    <AppShell role="donor">
      <Card>
        <SectionTitle
          title="Listings"
          subtitle="Your surplus food listings (UI scaffold)."
        />
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="text-sm text-white/60">
            Showing placeholder content until backend is connected.
          </div>
          <ButtonLink href="/donor/listings/new" variant="primary">
            New listing
          </ButtonLink>
        </div>

        <div className="mt-4 space-y-2">
          {[
            { name: "Cooked meals", status: "Listed", meta: "Pickup 6:00–7:00 PM" },
            { name: "Bread & pastries", status: "Picked", meta: "ETA to NGO: —" },
            { name: "Vegetables", status: "Delivered", meta: "Delivered: —" },
          ].map((r) => (
            <div
              key={r.name}
              className="flex flex-col gap-2 rounded-2xl bg-black/20 p-4 ring-1 ring-white/10 sm:flex-row sm:items-center sm:justify-between"
            >
              <div>
                <div className="text-sm font-medium text-white/90">{r.name}</div>
                <div className="text-sm text-white/60">{r.meta}</div>
              </div>
              <div className="flex items-center gap-2">
                <span className="rounded-full bg-white/[0.06] px-3 py-1 text-xs text-white/75 ring-1 ring-white/10">
                  {r.status}
                </span>
                <button className="rounded-xl bg-white/[0.06] px-3 py-2 text-sm text-white ring-1 ring-white/10 hover:bg-white/[0.08]">
                  Manage
                </button>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </AppShell>
  );
}
