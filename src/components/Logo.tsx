import { Zap } from "lucide-react";

export function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2 text-xl font-bold tracking-tight ${className}`}>
      <span className="grid size-8 place-items-center rounded-lg bg-brand text-white">
        <Zap className="size-5" fill="currentColor" />
      </span>
      Voltly
    </span>
  );
}
