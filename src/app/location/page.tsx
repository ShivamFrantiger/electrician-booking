"use client";

import { Check, LocateFixed, MapPin, Plus } from "lucide-react";
import { useEffect, useState } from "react";
import { Sheet } from "@/components/Sheet";
import { PageHeader, SearchBar, useGoBack } from "@/components/ui";
import { actions, useApp } from "@/context/AppContext";
import { CITY, suggestions } from "@/data/locations";
import type { Address } from "@/types";

export default function LocationPage() {
  const { addresses, addressId, address } = useApp();
  const back = useGoBack();
  const [query, setQuery] = useState("");
  const [adding, setAdding] = useState(false);
  const [locating, setLocating] = useState(false);
  const q = query.trim().toLowerCase();
  const match = (a: Address) => `${a.label} ${a.line}`.toLowerCase().includes(q);
  const saved = addresses.filter(match);
  const others = suggestions.filter((s) => !addresses.some((a) => a.id === s.id) && match(s));

  const choose = (a: Address) => {
    actions.selectAddress(a);
    back();
  };

  useEffect(() => {
    if (!locating) return;
    const t = setTimeout(() => {
      setLocating(false);
      actions.selectAddress(suggestions[1]);
    }, 1200);
    return () => clearTimeout(t);
  }, [locating]);

  const row = (a: Address) => (
    <li key={a.id}>
      <button type="button" onClick={() => choose(a)} className="flex w-full items-start gap-3 py-3.5 text-left">
        <MapPin className="mt-0.5 size-5 shrink-0 text-muted" />
        <span className="min-w-0 flex-1">
          <span className="block text-sm font-bold">{a.label}</span>
          <span className="block text-sm text-muted">{a.line}</span>
        </span>
        {a.id === addressId && <Check className="size-5 shrink-0 text-brand" aria-label="Selected" />}
      </button>
    </li>
  );

  return (
    <div className="mx-auto max-w-2xl">
      <PageHeader title="Select location" />
      <p className="mb-4 rounded-xl bg-brand-soft p-3 text-sm"><span className="font-bold">Current location:</span> {address.line}</p>
      <SearchBar value={query} onChange={setQuery} placeholder="Search for an address or locality" />
      <div className="my-3 flex flex-wrap gap-2">
        <button type="button" className="btn-secondary" disabled={locating} onClick={() => setLocating(true)}>
          <LocateFixed className="size-4" /> {locating ? "Locating…" : "Use current location"}
        </button>
        <button type="button" className="btn-secondary" onClick={() => setAdding(true)}>
          <Plus className="size-4" /> Add new address
        </button>
      </div>
      {saved.length > 0 && (
        <>
          <h2 className="mt-5 text-sm font-bold">Saved addresses</h2>
          <ul className="divide-y divide-line">{saved.map(row)}</ul>
        </>
      )}
      {others.length > 0 && (
        <>
          <h2 className="mt-5 text-sm font-bold">Suggested localities</h2>
          <ul className="divide-y divide-line">{others.map(row)}</ul>
        </>
      )}
      {saved.length + others.length === 0 && <p className="py-10 text-center text-sm text-muted">No matches. Add it as a new address.</p>}

      <Sheet open={adding} onClose={() => setAdding(false)} title="Add new address">
        <form
          className="space-y-3"
          onSubmit={(e) => {
            e.preventDefault();
            const f = new FormData(e.currentTarget);
            const get = (k: string) => String(f.get(k)).trim();
            const area = get("area");
            setAdding(false);
            choose({ id: `addr-${Date.now()}`, label: get("label"), area, line: `${get("house")}, ${area}, ${CITY}, Himachal Pradesh 175001` });
          }}
        >
          <label className="block text-sm font-semibold">Flat, building and street
            <input name="house" required pattern=".*\S.*" className="field mt-1 font-normal" />
          </label>
          <label className="block text-sm font-semibold">Locality
            <select name="area" className="field mt-1 font-normal">{suggestions.map((s) => <option key={s.id}>{s.area}</option>)}</select>
          </label>
          <label className="block text-sm font-semibold">Save as
            <select name="label" className="field mt-1 font-normal">{["Home", "Work", "Other"].map((l) => <option key={l}>{l}</option>)}</select>
          </label>
          <button type="submit" className="btn-primary w-full">Save and use this address</button>
        </form>
      </Sheet>
    </div>
  );
}
