import { Sparkles } from "lucide-react";
import Link from "next/link";

export function Logo({ size = "md" }: { size?: "sm" | "md" | "lg" }) {
  const dims = size === "lg" ? "h-11 w-11" : size === "sm" ? "h-8 w-8" : "h-9 w-9";
  const text = size === "lg" ? "text-2xl" : size === "sm" ? "text-lg" : "text-xl";

  return (
    <Link href="/" className="inline-flex items-center gap-2.5 group">
      <span
        className={`${dims} shrink-0 rounded-xl bg-gradient-to-br from-indigo-500 to-navy flex items-center justify-center shadow-sm ring-1 ring-black/5 transition-transform group-hover:scale-105`}
      >
        <Sparkles size={size === "lg" ? 22 : 18} className="text-white" strokeWidth={2.25} aria-hidden />
      </span>
      <span className={`${text} font-extrabold tracking-tight text-ink-primary`}>فهيم</span>
    </Link>
  );
}
