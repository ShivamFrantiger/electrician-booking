"use client";

import { Clock, IndianRupee } from "lucide-react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { PageHeader, StickyBar } from "@/components/ui";
import { actions, useApp } from "@/context/AppContext";
import { electricians } from "@/data/electricians";
import type { Service } from "@/types";
import { hoursLabel, money } from "@/utils";

export function ServiceDetails({ service }: { service: Service }) {
  const router = useRouter();
  const { draft } = useApp();
  const [problem, setProblem] = useState(draft.serviceId === service.id ? (draft.problem ?? "") : "");
  const from = Math.min(...electricians.map((e) => e.rate));
  const parts = problem.split(",").map((p) => p.trim()).filter(Boolean);
  const toggle = (p: string) => setProblem((parts.includes(p) ? parts.filter((x) => x !== p) : [...parts, p]).join(", "));

  const next = () => {
    actions.setDraft({ serviceId: service.id, problem: problem.trim() });
    router.push("/searching");
  };

  return (
    <div>
      <PageHeader title={service.name} />
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 lg:gap-10">
        <div className="relative aspect-[16/10] overflow-hidden rounded-2xl bg-surface lg:self-start">
          <Image src={service.image} alt={service.name} fill preload sizes="(min-width: 1024px) 560px, 100vw" className="object-cover" />
        </div>
        <div>
          <p className="text-muted">{service.description}</p>
          <div className="mt-4 grid grid-cols-2 gap-3">
            <div className="card p-3">
              <Clock className="mb-1 size-5 text-brand" />
              <p className="text-xs text-muted">Estimated duration</p>
              <p className="text-sm font-bold">About {hoursLabel(service.hours)}</p>
            </div>
            <div className="card p-3">
              <IndianRupee className="mb-1 size-5 text-brand" />
              <p className="text-xs text-muted">Hourly pricing</p>
              <p className="text-sm font-bold">From {money(from)}/hour</p>
            </div>
          </div>
          <h2 className="mt-6 mb-2 font-bold">Common problems</h2>
          <div className="flex flex-wrap gap-2">
            {service.problems.map((p) => (
              <button key={p} type="button" aria-pressed={parts.includes(p)} className={`chip ${parts.includes(p) ? "chip-on" : ""}`} onClick={() => toggle(p)}>
                {p}
              </button>
            ))}
          </div>
          <label htmlFor={`problem-${service.id}`} className="mt-6 mb-2 block font-bold">Describe your problem <span className="text-sm font-normal text-muted">(optional)</span></label>
          <textarea id={`problem-${service.id}`} rows={3} maxLength={300} value={problem} onChange={(e) => setProblem(e.target.value)} placeholder="e.g. Ceiling fan is making noise and rotating slowly." className="field py-3" />
          <StickyBar>
            <button type="button" className="btn-primary min-h-12" onClick={next}>Continue</button>
          </StickyBar>
        </div>
      </div>
    </div>
  );
}
