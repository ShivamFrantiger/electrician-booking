"use client";

import { SlidersHorizontal } from "lucide-react";
import { useState } from "react";
import { ElectricianCard } from "@/components/cards";
import { Sheet } from "@/components/Sheet";
import { EmptyState, PageHeader, SearchBar } from "@/components/ui";
import { useApp } from "@/context/AppContext";
import { electricians } from "@/data/electricians";
import { getService } from "@/data/services";
import type { Electrician } from "@/types";
import { hasSlotOn, nextDays } from "@/utils";

const SORTS: Record<string, { label: string; compare: (a: Electrician, b: Electrician) => number }> = {
  nearest: { label: "Nearest", compare: (a, b) => a.distance - b.distance },
  rating: { label: "Top rated", compare: (a, b) => b.rating - a.rating || b.reviews - a.reviews },
  price: { label: "Price: low to high", compare: (a, b) => a.rate - b.rate },
};
const WHEN = [["any", "Any time"], ["0", "Today"], ["1", "Tomorrow"]];
const RATES = [[0, "Any rate"], [200, "Up to ₹200"], [250, "Up to ₹250"], [300, "Up to ₹300"]] as const;

export default function ListingPage() {
  const { bookings, draft, address } = useApp();
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState("nearest");
  const [when, setWhen] = useState("any");
  const [maxRate, setMaxRate] = useState(0);
  const [filtering, setFiltering] = useState(false);

  const days = nextDays(2);
  const q = query.trim().toLowerCase();
  const list = electricians
    .filter((e) => `${e.name} ${e.skills.join(" ")}`.toLowerCase().includes(q))
    .filter((e) => !maxRate || e.rate <= maxRate)
    .filter((e) => when === "any" || hasSlotOn(e, days[Number(when)], bookings))
    .sort(SORTS[sort].compare);
  const active = Number(when !== "any") + Number(maxRate > 0);
  const reset = () => { setQuery(""); setWhen("any"); setMaxRate(0); };

  const chip = (key: string | number, label: string, on: boolean, onClick: () => void) => (
    <button key={key} type="button" aria-pressed={on} className={`chip ${on ? "chip-on" : ""}`} onClick={onClick}>{label}</button>
  );
  const filters = (
    <div className="space-y-5">
      <fieldset>
        <legend className="mb-2 text-sm font-bold">Availability</legend>
        <div className="flex flex-wrap gap-2">{WHEN.map(([v, label]) => chip(v, label, when === v, () => setWhen(v)))}</div>
      </fieldset>
      <fieldset>
        <legend className="mb-2 text-sm font-bold">Hourly rate</legend>
        <div className="flex flex-wrap gap-2">{RATES.map(([v, label]) => chip(v, label, maxRate === v, () => setMaxRate(v)))}</div>
      </fieldset>
    </div>
  );

  return (
    <div>
      <PageHeader title="Electricians near you" />
      <p className="-mt-2 mb-4 text-sm text-muted">{getService(draft.serviceId)?.name ?? "All services"} · {address.area}</p>
      <div className="grid gap-6 lg:grid-cols-[260px_1fr]">
        <aside className="card sticky top-24 hidden self-start p-4 lg:block">
          <h2 className="mb-4 font-bold">Filters</h2>
          {filters}
          {active > 0 && <button type="button" onClick={reset} className="mt-4 text-sm font-semibold text-brand">Clear all</button>}
        </aside>
        <div className="min-w-0">
          <SearchBar value={query} onChange={setQuery} placeholder="Search by name or skill" />
          <div className="no-scrollbar my-3 flex gap-2 overflow-x-auto">
            <button type="button" className={`chip inline-flex items-center gap-1.5 lg:hidden ${active ? "chip-on" : ""}`} onClick={() => setFiltering(true)}>
              <SlidersHorizontal className="size-4" /> Filters{active > 0 && ` (${active})`}
            </button>
            {Object.entries(SORTS).map(([key, s]) => chip(key, s.label, sort === key, () => setSort(key)))}
          </div>
          <p className="mb-3 text-sm text-muted" aria-live="polite">{list.length} electrician{list.length !== 1 && "s"} found</p>
          {list.length ? (
            <div className="grid gap-4 md:grid-cols-2">{list.map((e) => <ElectricianCard key={e.id} electrician={e} />)}</div>
          ) : (
            <EmptyState title="No electricians match" text="Try a different time, rate or search term." action="Reset filters" onClick={reset} />
          )}
        </div>
      </div>
      <Sheet open={filtering} onClose={() => setFiltering(false)} title="Filters">
        {filters}
        <div className="mt-6 grid grid-cols-2 gap-2">
          <button type="button" className="btn-secondary" onClick={reset}>Clear all</button>
          <button type="button" className="btn-primary" onClick={() => setFiltering(false)}>Show {list.length} results</button>
        </div>
      </Sheet>
    </div>
  );
}
