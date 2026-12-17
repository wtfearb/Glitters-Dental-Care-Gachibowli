import type { LucideIcon } from "lucide-react";
import {
  ArrowUpRight,
  HeartHandshake,
  ScanLine,
  ShieldPlus,
  Smile,
  Sparkles,
  Stethoscope,
} from "lucide-react";
import {
  SERVICE_SUMMARIES,
  SERVICES,
  buildAppointmentWhatsAppUrl,
  type ServiceName,
} from "@/lib/business";

const SERVICE_ICONS: Record<ServiceName, LucideIcon> = {
  "Dental Implants & Natural Tooth Restoration": ShieldPlus,
  "Painless Root Canal Treatment (RCT)": HeartHandshake,
  "Braces & Orthodontic Teeth Alignment": Smile,
  "Wisdom Tooth & Painless Tooth Extraction": Sparkles,
  "Tooth Fillings & Dental X-Rays": ScanLine,
  "Comprehensive Preventive & Family Dental Care": Stethoscope,
};

export function ServicesGrid() {
  return (
    <section
      id="services"
      className="border-b border-slate-200 bg-white py-14 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <span className="inline-flex items-center rounded-full border border-[#CFFAFE] bg-[#ECFEFF] px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#0C4A6E]">
            Clinical Dental Services
          </span>
          <h2 className="mt-3 font-display text-2xl font-bold tracking-tight text-[#0F172A] sm:text-3xl">
            Comprehensive Treatments Explained Step-by-Step
          </h2>
          <p className="mt-2.5 text-base leading-relaxed text-[#334155]">
            Focused, ethical dental care across implantology, pain-free endodontics,
            orthodontics, extractions, diagnostics, and family dentistry.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service) => {
            const Icon = SERVICE_ICONS[service];
            const whatsappUrl = buildAppointmentWhatsAppUrl(service);

            return (
              <article
                key={service}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-[#F8FAFC] p-6 transition-colors hover:border-[#0E7490]/50 hover:bg-white"
              >
                <div>
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#CFFAFE] bg-[#ECFEFF] text-[#0C4A6E]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 font-display text-lg font-bold leading-snug text-[#0F172A]">
                    {service}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#334155]">
                    {SERVICE_SUMMARIES[service]}
                  </p>
                </div>

                <div className="mt-6 border-t border-slate-200/80 pt-4">
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-bold text-[#0C4A6E] transition-colors hover:text-[#0E7490] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E7490]"
                  >
                    <span>Book on WhatsApp</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
