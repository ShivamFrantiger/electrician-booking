"use client";

import Link from "next/link";
import { Splash } from "@/components/AppShell";
import { PaymentStep, ReviewStep, Success } from "@/components/partner/FinishSteps";
import { MobileStep, PersonalStep, WorkStep } from "@/components/partner/ProfileSteps";
import { AvailabilityStep, BankStep, DocumentsStep } from "@/components/partner/VerificationSteps";
import { STEPS, problem, reachable } from "@/components/partner/validate";
import { partnerActions, usePartner } from "@/context/PartnerContext";

const VIEWS = [MobileStep, PersonalStep, WorkStep, DocumentsStep, AvailabilityStep, BankStep, ReviewStep, PaymentStep];
const TITLES = ["Verify your mobile", "Personal details", "Work profile", "Identity documents", "Weekly availability", "Bank details", "Review your application", "Registration fee"];

export default function RegisterPage() {
  const r = usePartner();
  if (!r) return <Splash />;
  if (r.payment) return <Success r={r} />;

  const step = Math.min(r.step, reachable(r));
  const View = VIEWS[step];
  const missing = problem(step, r);
  const last = step === STEPS.length - 1;
  const go = (next: number) => {
    partnerActions.set({ step: next });
    window.scrollTo(0, 0);
  };

  return (
    <>
      <p className="text-sm font-semibold text-muted">Step {step + 1} of {STEPS.length}</p>
      <progress value={step + 1} max={STEPS.length} aria-label="Registration progress" className="mt-1.5 block h-1.5 w-full appearance-none overflow-hidden rounded-full bg-surface [&::-moz-progress-bar]:bg-brand [&::-webkit-progress-bar]:bg-surface [&::-webkit-progress-value]:bg-brand" />
      <h1 className="mt-4 mb-5 text-2xl font-bold">{TITLES[step]}</h1>
      <View key={step} r={r} />
      {!last && missing && <p className="mt-5 text-sm text-muted" aria-live="polite">{missing}</p>}
      <div className="mt-5 flex gap-3 *:flex-1">
        {step === 0 ? (
          <Link href="/partner" className="btn-secondary">Back</Link>
        ) : (
          <button type="button" onClick={() => go(step - 1)} className="btn-secondary">Back</button>
        )}
        {!last && (
          <button type="button" disabled={Boolean(missing)} onClick={() => go(step + 1)} className="btn-primary">Continue</button>
        )}
      </div>
    </>
  );
}
