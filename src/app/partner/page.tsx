"use client";

import { CalendarClock, IndianRupee, ShieldCheck } from "lucide-react";
import Link from "next/link";
import { FEE, STEPS } from "@/components/partner/validate";
import { usePartner } from "@/context/PartnerContext";
import { money } from "@/utils";

const BENEFITS = [
  { icon: CalendarClock, title: "Choose your hours", text: "Set your own time slots for each day of the week." },
  { icon: IndianRupee, title: "Set your rate", text: "Earnings go straight to your bank account." },
  { icon: ShieldCheck, title: "Verified profile", text: "A verification badge helps customers trust you." },
];

export default function PartnerPage() {
  const r = usePartner();
  const action = r?.payment ? "View my application" : r?.verified ? "Resume registration" : "Register now";
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Work as a Voltly electrician</h1>
        <p className="mt-2 text-muted">Get local jobs in Mandi on a schedule that suits you.</p>
      </div>
      <ul className="space-y-3">
        {BENEFITS.map(({ icon: Icon, title, text }) => (
          <li key={title} className="card flex gap-3 p-4">
            <Icon className="size-6 shrink-0 text-brand" />
            <span>
              <span className="block font-semibold">{title}</span>
              <span className="text-sm text-muted">{text}</span>
            </span>
          </li>
        ))}
      </ul>
      <div>
        <h2 className="mb-2 font-bold">How registration works</h2>
        <ol className="flex flex-wrap gap-2">
          {STEPS.map((s, i) => <li key={s} className="chip">{i + 1}. {s}</li>)}
        </ol>
        <p className="mt-3 text-sm text-muted">A one-time fee of {money(FEE)} completes your registration. This is a demo, so no money is charged.</p>
      </div>
      <Link href="/partner/register" className="btn-primary min-h-12 w-full">{action}</Link>
    </div>
  );
}
