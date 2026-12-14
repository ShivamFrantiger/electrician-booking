"use client";

import { FileCheck2, Upload } from "lucide-react";
import { useLayoutEffect, useState } from "react";
import { partnerActions } from "@/context/PartnerContext";
import type { Registration } from "@/types/partner";
import { SLOT_GROUPS, timeLabel } from "@/utils";
import { Field, digits } from "./fields";
import { DAYS } from "./validate";

const ID_TYPES: Record<string, { pattern: RegExp; max: number }> = {
  Aadhaar: { pattern: /^\d{12}$/, max: 12 },
  PAN: { pattern: /^[A-Z]{5}\d{4}[A-Z]$/, max: 10 },
  "Voter ID": { pattern: /^[A-Z]{3}\d{7}$/, max: 10 },
};

function FileField({ label, value, accept, onChange }: { label: string; value: string; accept: string; onChange: (name: string) => void }) {
  const Icon = value ? FileCheck2 : Upload;
  return (
    <label className="card flex cursor-pointer items-center gap-3 p-3 focus-within:border-brand">
      <Icon className={`size-5 shrink-0 ${value ? "text-emerald-700" : "text-brand"}`} />
      <span className="min-w-0">
        <span className="block text-sm font-semibold">{label}</span>
        <span className="block truncate text-xs text-muted">{value || "Choose a file"}</span>
      </span>
      <input type="file" accept={accept} className="sr-only" onChange={(e) => e.target.files?.[0] && onChange(e.target.files[0].name)} />
    </label>
  );
}

export function DocumentsStep({ r }: { r: Registration }) {
  const d = r.docs;
  const edit = (patch: Partial<Registration["docs"]>) => partnerActions.edit("docs", patch);
  const [number, setNumber] = useState("");
  useLayoutEffect(() => () => setNumber(""), []);

  return (
    <div className="space-y-4">
      <label className="block">
        <span className="mb-1.5 block text-sm font-semibold">ID type</span>
        <select value={d.idType} onChange={(e) => { setNumber(""); edit({ idType: e.target.value, idLast4: "" }); }} className="field min-h-12">
          {Object.keys(ID_TYPES).map((t) => <option key={t}>{t}</option>)}
        </select>
      </label>
      <Field label={`${d.idType} number`} autoComplete="off" value={number}
        placeholder={d.idLast4 ? `Saved: •••• ${d.idLast4}` : ""}
        hint="Demo: use a made-up number. Only the last 4 characters are saved."
        onChange={(e) => {
          const { pattern, max } = ID_TYPES[d.idType];
          const next = e.target.value.toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, max);
          setNumber(next);
          edit({ idLast4: pattern.test(next) ? next.slice(-4) : "" });
        }} />
      <FileField label="Your photo" accept="image/*" value={d.photo} onChange={(photo) => edit({ photo })} />
      <FileField label={`${d.idType} copy`} accept="image/*,.pdf" value={d.idProof} onChange={(idProof) => edit({ idProof })} />
      <FileField label="Electrical licence or ITI certificate (optional)" accept="image/*,.pdf" value={d.licence} onChange={(licence) => edit({ licence })} />
      <p className="text-xs text-muted">Files are not uploaded anywhere. The demo only remembers their names.</p>
    </div>
  );
}

export function AvailabilityStep({ r }: { r: Registration }) {
  const set = (day: number, times?: string[]) => {
    const slots = { ...r.slots };
    if (times) slots[day] = times;
    else delete slots[day];
    partnerActions.set({ slots });
  };
  const all = SLOT_GROUPS.flatMap((g) => g.times);

  return (
    <div className="space-y-3">
      <p className="text-sm text-muted">Turn on the days you work and pick your one-hour slots. This repeats every week.</p>
      {DAYS.map((name, day) => {
        const times = r.slots[day];
        return (
          <div key={name} className="card p-4">
            <label className="flex cursor-pointer items-center justify-between font-semibold">
              {name}
              <span className="flex items-center gap-2 text-sm font-medium text-muted">
                {times ? `${times.length} ${times.length === 1 ? "slot" : "slots"}` : "Day off"}
                <input type="checkbox" aria-label={`Work on ${name}`} checked={Boolean(times)} onChange={(e) => set(day, e.target.checked ? [] : undefined)} className="size-5 accent-brand" />
              </span>
            </label>
            {times && (
              <div className="mt-3 space-y-3">
                {SLOT_GROUPS.map((g) => (
                  <div key={g.label}>
                    <p className="mb-1.5 text-xs font-semibold text-muted">{g.label}</p>
                    <div className="flex flex-wrap gap-2">
                      {g.times.map((t) => {
                        const on = times.includes(t);
                        return (
                          <button key={t} type="button" aria-pressed={on} onClick={() => set(day, on ? times.filter((x) => x !== t) : [...times, t].sort())} className={`chip ${on ? "chip-on" : ""}`}>
                            {timeLabel(t)}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))}
                <div className="flex flex-wrap gap-4 text-sm font-semibold text-brand">
                  <button type="button" onClick={() => set(day, all)}>Select all</button>
                  <button type="button" disabled={!times.length} className="disabled:opacity-40" onClick={() => partnerActions.set({ slots: Object.fromEntries(Object.keys(r.slots).map((k) => [k, times])) })}>
                    Copy to all working days
                  </button>
                </div>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

export function BankStep({ r }: { r: Registration }) {
  const b = r.bank;
  const edit = (patch: Partial<Registration["bank"]>) => partnerActions.edit("bank", patch);
  const [account, setAccount] = useState("");
  const [again, setAgain] = useState("");
  useLayoutEffect(() => () => {
    setAccount("");
    setAgain("");
  }, []);

  const change = (first: string, second: string) => {
    setAccount(first);
    setAgain(second);
    edit({ last4: first.length >= 9 && first === second ? first.slice(-4) : "" });
  };
  const saved = b.last4 ? `Saved: •••• ${b.last4}` : "";

  return (
    <div className="space-y-4">
      <p className="text-sm text-muted">Your earnings are paid to this account. Demo: use made-up details.</p>
      <Field label="Account holder name" value={b.holder} onChange={(e) => edit({ holder: e.target.value })} />
      <Field label="Account number" type="password" inputMode="numeric" autoComplete="off" placeholder={saved} value={account} onChange={(e) => change(digits(e.target.value, 18), again)} />
      <Field label="Confirm account number" inputMode="numeric" autoComplete="off" placeholder={saved} value={again} onChange={(e) => change(account, digits(e.target.value, 18))}
        hint={again && account !== again ? "The account numbers do not match." : "9 to 18 digits. Only the last 4 are saved."} />
      <Field label="IFSC code" autoComplete="off" placeholder="SBIN0001234" value={b.ifsc} onChange={(e) => edit({ ifsc: e.target.value.toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 11) })} />
    </div>
  );
}
