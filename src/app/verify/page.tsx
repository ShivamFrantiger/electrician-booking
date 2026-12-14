"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { AuthFrame } from "@/components/AuthFrame";
import { actions, useStore } from "@/context/AppContext";

const EMPTY = Array<string>(6).fill("");

export default function VerifyPage() {
  const router = useRouter();
  const mobile = useStore()?.pendingMobile;
  const [digits, setDigits] = useState(EMPTY);
  const [seconds, setSeconds] = useState(30);
  const [verifying, setVerifying] = useState(false);
  const [resent, setResent] = useState(false);
  const boxes = useRef<(HTMLInputElement | null)[]>([]);
  const complete = digits.every(Boolean);

  useLayoutEffect(() => () => {
    setDigits(EMPTY);
    setVerifying(false);
    setResent(false);
    setSeconds(30);
  }, []);

  useEffect(() => {
    const t = setInterval(() => setSeconds((s) => Math.max(0, s - 1)), 1000);
    return () => clearInterval(t);
  }, []);

  useEffect(() => {
    if (!verifying) return;
    const t = setTimeout(() => {
      actions.signIn();
      router.replace("/");
    }, 900);
    return () => clearTimeout(t);
  }, [verifying, router]);

  // Handles typing one digit as well as pasting or autofilling the whole code.
  const fill = (index: number, raw: string) => {
    let typed = raw.replace(/\D/g, "");
    if (typed.length === 2 && digits[index]) typed = typed.replace(digits[index], "") || digits[index];
    const next = [...digits];
    if (!typed) next[index] = "";
    [...typed].slice(0, 6 - index).forEach((c, i) => (next[index + i] = c));
    setDigits(next);
    if (typed) boxes.current[Math.min(index + typed.length, 5)]?.focus();
  };

  return (
    <AuthFrame>
      <h1 className="text-2xl font-bold">Verify your number</h1>
      {mobile ? (
        <p className="mt-1 text-muted">
          Enter the 6-digit code for <span className="font-semibold text-ink">{mobile}</span>. <Link href="/login" className="font-semibold text-brand">Change</Link>
        </p>
      ) : (
        <p className="mt-1 text-muted">Start by <Link href="/login" className="font-semibold text-brand">entering your mobile number</Link>.</p>
      )}
      <form className="mt-8" onSubmit={(e) => { e.preventDefault(); if (complete && mobile) setVerifying(true); }}>
        <div className="grid grid-cols-6 gap-2" role="group" aria-label="One-time password">
          {digits.map((d, i) => (
            <input
              key={i}
              ref={(el) => { boxes.current[i] = el; }}
              aria-label={`Digit ${i + 1}`}
              inputMode="numeric"
              autoComplete={i === 0 ? "one-time-code" : "off"}
              value={d}
              onFocus={(e) => e.target.select()}
              onChange={(e) => fill(i, e.target.value)}
              onKeyDown={(e) => e.key === "Backspace" && !d && boxes.current[i - 1]?.focus()}
              className="field h-13 px-0! text-center text-xl font-bold"
            />
          ))}
        </div>
        <button type="submit" disabled={!complete || !mobile || verifying} className="btn-primary mt-5 min-h-12 w-full">
          {verifying ? "Verifying…" : "Verify & continue"}
        </button>
      </form>
      <p className="mt-4 text-center text-sm text-muted" aria-live="polite">
        {seconds > 0 ? (
          <>{resent && "Code sent again. "}Resend code in 0:{String(seconds).padStart(2, "0")}</>
        ) : (
          <button type="button" className="font-semibold text-brand" onClick={() => { setSeconds(30); setResent(true); setDigits(EMPTY); }}>Resend OTP</button>
        )}
      </p>
    </AuthFrame>
  );
}
