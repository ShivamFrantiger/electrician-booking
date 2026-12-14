"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { AuthFrame } from "@/components/AuthFrame";
import { actions } from "@/context/AppContext";

const CODES = ["+91", "+1", "+44", "+61", "+971"];

export default function LoginPage() {
  const router = useRouter();
  const [code, setCode] = useState("+91");
  const [mobile, setMobile] = useState("");
  const valid = code === "+91" ? /^[6-9]\d{9}$/.test(mobile) : /^\d{7,12}$/.test(mobile);

  return (
    <AuthFrame>
      <h1 className="text-2xl font-bold">Electrical repairs, sorted.</h1>
      <p className="mt-1 text-muted">Find trusted electricians near you.</p>
      <form
        className="mt-8"
        onSubmit={(e) => {
          e.preventDefault();
          if (!valid) return;
          actions.requestOtp(`${code} ${mobile}`);
          router.push("/verify");
        }}
      >
        <label htmlFor="mobile" className="mb-2 block text-sm font-semibold">Mobile number</label>
        <div className="flex gap-2">
          <select aria-label="Country code" value={code} onChange={(e) => setCode(e.target.value)} className="field min-h-12 w-24!">
            {CODES.map((c) => <option key={c}>{c}</option>)}
          </select>
          <input id="mobile" type="tel" inputMode="numeric" autoComplete="tel-national" placeholder="10-digit number" value={mobile} onChange={(e) => setMobile(e.target.value.replace(/\D/g, "").slice(0, 12))} className="field min-h-12" />
        </div>
        {mobile.length >= 10 && !valid && <p role="alert" className="mt-2 text-sm text-red-600">Enter a valid mobile number.</p>}
        <button type="submit" disabled={!valid} className="btn-primary mt-4 min-h-12 w-full">Continue</button>
      </form>
      <p className="mt-4 text-xs text-muted">Demo prototype: no SMS is sent and your number stays on this device.</p>
      <p className="mt-6 text-sm text-muted">
        Are you an electrician? <Link href="/partner" className="font-semibold text-brand">Register here</Link>
      </p>
    </AuthFrame>
  );
}
