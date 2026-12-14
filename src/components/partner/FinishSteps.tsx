"use client";

import { CircleCheck, CreditCard, Landmark, Smartphone } from "lucide-react";
import Link from "next/link";
import { useEffect, useLayoutEffect, useState } from "react";
import { partnerActions } from "@/context/PartnerContext";
import { getService } from "@/data/services";
import type { PayMethod, Registration } from "@/types/partner";
import { money, timeLabel } from "@/utils";
import { DAYS, FEE } from "./validate";

function Summary({ title, step, rows }: { title: string; step?: number; rows: [string, string][] }) {
  return (
    <section className="card p-4">
      <div className="mb-2 flex justify-between">
        <h2 className="font-bold">{title}</h2>
        {step !== undefined && <button type="button" onClick={() => partnerActions.set({ step })} className="text-sm font-semibold text-brand">Edit</button>}
      </div>
      <dl className="space-y-1.5 text-sm">
        {rows.map(([k, v]) => (
          <div key={k} className="flex justify-between gap-4">
            <dt className="text-muted">{k}</dt>
            <dd className="min-w-0 text-right font-medium break-words">{v || "Not provided"}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

const schedule = (r: Registration): [string, string][] =>
  DAYS.map((name, day) => [name, r.slots[day]?.map(timeLabel).join(", ") ?? "Day off"]);

export function ReviewStep({ r }: { r: Registration }) {
  const { personal: p, work: w, docs: d, bank: b } = r;
  return (
    <div className="space-y-3">
      <Summary title="Personal details" step={1} rows={[["Name", p.name], ["Mobile", `+91 ${r.mobile}`], ["Email", p.email], ["Date of birth", p.dob], ["Address", `${p.address}, ${p.locality} ${p.pin}`]]} />
      <Summary title="Work profile" step={2} rows={[["Experience", `${w.experience} years`], ["Rate", `${money(Number(w.rate))} per hour`], ["Skills", w.skills.map((s) => getService(s)?.short).join(", ")], ["Areas", w.areas.join(", ")], ["About", w.bio]]} />
      <Summary title="Documents" step={3} rows={[[d.idType, `•••• ${d.idLast4}`], ["Photo", d.photo], ["ID copy", d.idProof], ["Licence", d.licence]]} />
      <Summary title="Weekly availability" step={4} rows={schedule(r)} />
      <Summary title="Bank account" step={5} rows={[["Holder", b.holder], ["Account", `•••• ${b.last4}`], ["IFSC", b.ifsc]]} />
      <label className="flex cursor-pointer items-start gap-3 py-2 text-sm">
        <input type="checkbox" checked={r.terms} onChange={(e) => partnerActions.set({ terms: e.target.checked })} className="mt-0.5 size-5 shrink-0 accent-brand" />
        I confirm these details are correct and accept the partner terms, including a background check.
      </label>
    </div>
  );
}

const METHODS: { id: PayMethod; icon: typeof CreditCard }[] = [
  { id: "UPI", icon: Smartphone },
  { id: "Card", icon: CreditCard },
  { id: "Net banking", icon: Landmark },
];

export function PaymentStep() {
  const [method, setMethod] = useState<PayMethod>("UPI");
  const [paying, setPaying] = useState(false);
  useLayoutEffect(() => () => setPaying(false), []);
  useEffect(() => {
    if (!paying) return;
    const t = setTimeout(() => {
      const stamp = Date.now().toString().slice(-8);
      partnerActions.set({ payment: { method, reference: `DEMO${stamp}`, applicationId: `VLT-E-${stamp.slice(-6)}`, paidAt: new Date().toISOString() } });
      window.scrollTo(0, 0);
    }, 1500);
    return () => clearTimeout(t);
  }, [paying, method]);

  return (
    <div className="space-y-4">
      <div className="card flex items-center justify-between p-4">
        <span>
          <span className="block font-semibold">Registration fee</span>
          <span className="text-sm text-muted">One-time</span>
        </span>
        <span className="text-2xl font-bold">{money(FEE)}</span>
      </div>
      <fieldset disabled={paying} className="space-y-2">
        <legend className="mb-1.5 text-sm font-semibold">Pay using</legend>
        {METHODS.map(({ id, icon: Icon }) => (
          <label key={id} className={`card flex cursor-pointer items-center gap-3 p-4 ${method === id ? "border-brand! bg-brand-soft" : ""}`}>
            <Icon className="size-5 text-brand" />
            <span className="flex-1 font-semibold">{id}</span>
            <input type="radio" name="method" checked={method === id} onChange={() => setMethod(id)} className="size-5 accent-brand" />
          </label>
        ))}
      </fieldset>
      <button type="button" disabled={paying} onClick={() => setPaying(true)} className="btn-primary min-h-12 w-full">
        {paying ? "Processing payment…" : `Pay ${money(FEE)} (demo)`}
      </button>
      <p className="text-center text-xs text-muted">Demo payment: no money is charged and no card or UPI details are collected.</p>
    </div>
  );
}

export function Success({ r }: { r: Registration }) {
  const pay = r.payment!;
  return (
    <div className="space-y-4">
      <div className="flex flex-col items-center text-center">
        <CircleCheck className="size-14 text-emerald-600" />
        <h1 className="mt-3 text-2xl font-bold">Registration complete</h1>
        <p className="mt-1 text-muted">Thanks, {r.personal.name}. Your application is under verification.</p>
      </div>
      <Summary title="Application" rows={[["Application ID", pay.applicationId], ["Status", "Under verification"], ["Fee paid", `${money(FEE)} by ${pay.method}`], ["Payment reference", pay.reference], ["Date", new Date(pay.paidAt).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" })]]} />
      <Summary title="Your weekly slots" rows={schedule(r)} />
      <div className="flex gap-3 *:flex-1">
        <button type="button" onClick={partnerActions.reset} className="btn-secondary">Start over (demo)</button>
        <Link href="/partner" className="btn-primary">Done</Link>
      </div>
    </div>
  );
}
