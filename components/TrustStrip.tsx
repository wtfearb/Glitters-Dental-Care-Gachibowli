import { Clock, Smartphone, Star, Stethoscope } from "lucide-react";
import { BUSINESS_INFO } from "@/lib/business";

export function TrustStrip() {
  const trustItems = [
    {
      icon: Star,
      value: `${BUSINESS_INFO.rating.toFixed(1)} ★`,
      label: `${BUSINESS_INFO.reviewCount} Google Reviews`,
      tabular: true,
    },
    {
      icon: Clock,
      value: BUSINESS_INFO.shortHours,
      label: BUSINESS_INFO.daysOpen,
      tabular: true,
    },
    {
      icon: Stethoscope,
      value: "Dr. A. Venkatesh",
      label: "Ethical, Non-Commercial Care",
      tabular: false,
    },
    {
      icon: Smartphone,
      value: "GPay & NFC",
      label: "Mobile Payments Accepted",
      tabular: false,
    },
  ] as const;

  return (
    <section
      aria-label="Clinic highlights"
      className="border-b border-slate-200 bg-white py-6 sm:py-8"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {trustItems.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.value}
                className="flex items-center gap-3.5 rounded-xl border border-slate-200 bg-[#F8FAFC] px-4 py-3.5"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#CFFAFE] bg-[#ECFEFF] text-[#0C4A6E]">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <p
                    className={`font-display text-base font-bold text-[#0F172A] ${
                      item.tabular ? "tabular-nums" : ""
                    }`}
                  >
                    {item.value}
                  </p>
                  <p className="text-xs font-medium text-[#334155] sm:text-sm">
                    {item.label}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
