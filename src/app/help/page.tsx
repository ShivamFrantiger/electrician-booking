"use client";

import { ChevronDown, MessageCircle } from "lucide-react";
import { useState } from "react";
import { Sheet } from "@/components/Sheet";

const FAQ = [
  ["How is the price calculated?", "The estimate is the electrician's hourly rate multiplied by the expected duration, plus a visit charge and platform fee. The final amount may vary with actual work, and parts are extra."],
  ["How do I cancel a booking?", "Open Bookings, choose the upcoming booking and tap Cancel."],
  ["Can I change the date or time?", "Cancel the booking, then use Book again to pick a new slot with the same electrician."],
  ["When do I pay?", "After the work is done, directly to the electrician."],
];

export default function HelpPage() {
  const [open, setOpen] = useState(false);
  const [sent, setSent] = useState(false);
  return (
    <div className="mx-auto max-w-2xl">
      <h1 className="mb-4 text-2xl font-bold">Help and support</h1>
      <div className="card divide-y divide-line px-4">
        {FAQ.map(([q, a]) => (
          <details key={q} className="group py-4">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-3 text-sm font-semibold">
              {q} <ChevronDown className="size-4 shrink-0 transition group-open:rotate-180" />
            </summary>
            <p className="mt-2 text-sm text-muted">{a}</p>
          </details>
        ))}
      </div>
      <button type="button" className="btn-primary mt-4 w-full" onClick={() => setOpen(true)}>
        <MessageCircle className="size-4" /> Contact support
      </button>
      <section id="about" className="mt-8 scroll-mt-24 rounded-2xl bg-surface p-5">
        <h2 className="mb-2 font-bold">About Voltly</h2>
        <p className="text-sm text-muted">Voltly connects you with electricians near you for repairs and installations. This is a demonstration prototype: the electricians, reviews and bookings are sample data, and no real visit or payment takes place.</p>
      </section>

      <Sheet open={open} onClose={() => { setOpen(false); setSent(false); }} title="Contact support">
        {sent ? (
          <p role="status" className="rounded-xl bg-emerald-50 p-4 text-sm text-emerald-800">Demo: your message has been recorded. Nothing was sent to a real support team.</p>
        ) : (
          <form onSubmit={(e) => { e.preventDefault(); setSent(true); }}>
            <label className="text-sm font-semibold">How can we help?
              <textarea required rows={4} className="field mt-2 py-3 font-normal" />
            </label>
            <button type="submit" className="btn-primary mt-3 w-full">Send message</button>
          </form>
        )}
      </Sheet>
    </div>
  );
}
