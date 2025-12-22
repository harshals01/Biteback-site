import AppShell from "@/components/AppShell";
import { Card, SectionTitle } from "@/components/ui";

export default function DonorNewListingPage() {
  return (
    <AppShell role="donor">
      <Card>
        <SectionTitle
          title="Create listing"
          subtitle="Form UI scaffold (data + validation will come later)."
        />

        <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
          {[
            { label: "Food type", placeholder: "e.g., Cooked meals, Bakery items" },
            { label: "Quantity", placeholder: "e.g., 30 servings" },
            { label: "Expiry time", placeholder: "e.g., Today 8:00 PM" },
            { label: "Pickup window", placeholder: "e.g., 6:00–7:00 PM" },
            { label: "Pickup location (GPS)", placeholder: "Will be captured via Maps later" },
            { label: "Packaging notes", placeholder: "Allergen info, storage, etc." },
          ].map((f) => (
            <div
              key={f.label}
              className="rounded-2xl bg-black/20 p-4 ring-1 ring-white/10"
            >
              <div className="text-xs font-medium text-white/70">{f.label}</div>
              <div className="mt-2 rounded-xl bg-white/[0.04] px-3 py-2 text-sm text-white/60 ring-1 ring-white/10">
                {f.placeholder}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-6 flex flex-wrap gap-2">
          <button className="rounded-xl bg-white px-4 py-2 text-sm font-medium text-neutral-950 hover:bg-white/90">
            Publish listing
          </button>
          <button className="rounded-xl bg-white/[0.06] px-4 py-2 text-sm text-white ring-1 ring-white/10 hover:bg-white/[0.08]">
            Save draft
          </button>
        </div>
      </Card>
    </AppShell>
  );
}
