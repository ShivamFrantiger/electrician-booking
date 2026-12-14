"use client";

import { BadgeCheck } from "lucide-react";
import { useLayoutEffect, useState } from "react";
import { partnerActions } from "@/context/PartnerContext";
import { suggestions } from "@/data/locations";
import { services } from "@/data/services";
import type { Registration } from "@/types/partner";
import { Chips, Field, digits } from "./fields";
import { isMobile } from "./validate";

export function MobileStep({ r }: { r: Registration }) {
  const [sent, setSent] = useState(false);
  const [otp, setOtp] = useState("");
  useLayoutEffect(() => () => {
    setSent(false);
    setOtp("");
  }, []);

  return (
    <form
      className="space-y-4"
      onSubmit={(e) => {
        e.preventDefault();
        if (!sent) return setSent(isMobile(r.mobile));
        if (otp.length === 6) partnerActions.set({ verified: true });
      }}
    >
      <Field label="Mobile number (+91)" type="tel" inputMode="numeric" autoComplete="tel-national" placeholder="10-digit number" value={r.mobile}
        onChange={(e) => {
          setSent(false);
          setOtp("");
          partnerActions.set({ mobile: digits(e.target.value, 10), verified: false });
        }} />
      {r.verified ? (
        <p className="flex items-center gap-2 text-sm font-semibold text-emerald-700"><BadgeCheck className="size-4" /> Number verified</p>
      ) : (
        <>
          {sent && <Field label="6-digit code" inputMode="numeric" autoComplete="one-time-code" value={otp} onChange={(e) => setOtp(digits(e.target.value, 6))} hint="Demo: no SMS is sent. Enter any 6 digits." autoFocus />}
          <button type="submit" disabled={sent ? otp.length !== 6 : !isMobile(r.mobile)} className="btn-secondary w-full">
            {sent ? "Verify code" : "Send OTP"}
          </button>
        </>
      )}
    </form>
  );
}

export function PersonalStep({ r }: { r: Registration }) {
  const p = r.personal;
  const edit = (patch: Partial<Registration["personal"]>) => partnerActions.edit("personal", patch);
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <Field label="Full name" autoComplete="name" value={p.name} onChange={(e) => edit({ name: e.target.value })} />
      <Field label="Email (optional)" type="email" autoComplete="email" value={p.email} onChange={(e) => edit({ email: e.target.value })} />
      <Field label="Date of birth" type="date" value={p.dob} onChange={(e) => edit({ dob: e.target.value })} />
      <Field label="PIN code" inputMode="numeric" autoComplete="postal-code" value={p.pin} onChange={(e) => edit({ pin: digits(e.target.value, 6) })} />
      <div className="sm:col-span-2">
        <Field label="Address" autoComplete="street-address" placeholder="House number, street" value={p.address} onChange={(e) => edit({ address: e.target.value })} />
      </div>
      <label className="block sm:col-span-2">
        <span className="mb-1.5 block text-sm font-semibold">Locality</span>
        <select value={p.locality} onChange={(e) => edit({ locality: e.target.value })} className="field min-h-12">
          <option value="">Choose your locality</option>
          {suggestions.map((s) => <option key={s.id} value={s.area}>{s.area}</option>)}
        </select>
      </label>
    </div>
  );
}

export function WorkStep({ r }: { r: Registration }) {
  const w = r.work;
  const edit = (patch: Partial<Registration["work"]>) => partnerActions.edit("work", patch);
  return (
    <div className="space-y-5">
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Experience (years)" inputMode="numeric" value={w.experience} onChange={(e) => edit({ experience: digits(e.target.value, 2) })} />
        <Field label="Rate per hour (₹)" inputMode="numeric" value={w.rate} onChange={(e) => edit({ rate: digits(e.target.value, 4) })} />
      </div>
      <Chips label="Skills" selected={w.skills} onChange={(skills) => edit({ skills })} options={services.map((s) => ({ value: s.id, label: s.short }))} />
      <Chips label="Service areas" selected={w.areas} onChange={(areas) => edit({ areas })} options={suggestions.map((s) => ({ value: s.area, label: s.area }))} />
      <label className="block">
        <span className="mb-1.5 block text-sm font-semibold">About you (optional)</span>
        <textarea rows={3} maxLength={300} value={w.bio} onChange={(e) => edit({ bio: e.target.value })} className="field py-2" />
      </label>
    </div>
  );
}
