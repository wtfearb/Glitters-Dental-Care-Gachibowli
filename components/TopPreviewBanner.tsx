import { ShieldCheck } from "lucide-react";
import { BUSINESS_INFO } from "@/lib/business";

export function TopPreviewBanner() {
  return (
    <div className="w-full bg-[#0C4A6E] px-4 py-2 text-center text-xs font-medium tracking-wide text-white sm:text-sm">
      <div className="mx-auto flex max-w-7xl items-center justify-center gap-2">
        <ShieldCheck className="h-4 w-4 shrink-0 text-[#CFFAFE]" aria-hidden="true" />
        <span>
          Preview Concept Built for {BUSINESS_INFO.name} — Live Booking Demo
        </span>
      </div>
    </div>
  );
}
