"use client";

import { useApp } from "@/context/AppContext";
import type { Electrician } from "@/types";
import { at, dayLabel, hasSlotOn, isSlotFree, nextDays, SLOT_GROUPS, timeLabel } from "@/utils";

export function DateSelector({ electrician, value, onChange }: { electrician: Electrician; value?: string; onChange: (date: string) => void }) {
  const { bookings } = useApp();
  return (
    <div className="no-scrollbar flex gap-2 overflow-x-auto pb-1" role="group" aria-label="Date">
      {nextDays().map((date) => {
        const free = hasSlotOn(electrician, date, bookings);
        const on = value === date;
        return (
          <button key={date} type="button" disabled={!free} aria-pressed={on} onClick={() => onChange(date)} className={`flex min-w-20 flex-1 flex-col items-center rounded-xl border px-2 py-2.5 disabled:opacity-40 ${on ? "border-brand bg-brand-soft text-brand" : "border-line"}`}>
            <span className="text-xs font-medium">{dayLabel(date)}</span>
            <span className="text-lg font-bold">{at(date).getDate()}</span>
            <span className="text-[11px] text-muted">{at(date).toLocaleDateString("en-IN", { month: "short" })}</span>
          </button>
        );
      })}
    </div>
  );
}

export function TimeSlotSelector({ electrician, date, value, onChange }: { electrician: Electrician; date: string; value?: string; onChange: (time: string) => void }) {
  const { bookings } = useApp();
  return (
    <div className="space-y-5">
      {SLOT_GROUPS.map((g) => (
        <fieldset key={g.label}>
          <legend className="mb-2 text-sm font-bold">{g.label}</legend>
          <div className="grid grid-cols-3 gap-2 sm:grid-cols-4">
            {g.times.map((time) => {
              const free = isSlotFree(electrician, date, time, bookings);
              const on = free && value === time;
              return (
                <button key={time} type="button" disabled={!free} aria-pressed={on} onClick={() => onChange(time)} className={`min-h-11 rounded-lg border text-sm font-semibold ${on ? "border-brand bg-brand text-white" : free ? "border-line hover:border-brand" : "border-line bg-surface text-muted/60 line-through"}`}>
                  {timeLabel(time)}
                </button>
              );
            })}
          </div>
        </fieldset>
      ))}
    </div>
  );
}
