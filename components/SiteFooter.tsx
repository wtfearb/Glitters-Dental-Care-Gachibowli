import { MapPin, MessageCircle, Navigation, Phone } from "lucide-react";
import { BUSINESS_INFO, buildAppointmentWhatsAppUrl } from "@/lib/business";

export function SiteFooter() {
  const defaultWhatsappUrl = buildAppointmentWhatsAppUrl();

  return (
    <footer className="bg-[#0F172A] text-slate-300 pb-24 md:pb-0">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="font-display text-lg font-bold text-white">
              {BUSINESS_INFO.name}
            </p>
            <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
              Led by {BUSINESS_INFO.leadDoctor}. Ethical, non-commercial dental care,
              implants, painless root canal treatments, and orthodontic alignment in
              Gachibowli.
            </p>
            <p className="mt-3 text-sm font-medium text-[#CFFAFE] tabular-nums">
              {BUSINESS_INFO.rating.toFixed(1)} ★ ({BUSINESS_INFO.reviewCount} Verified Google Reviews)
            </p>
          </div>

          <div className="md:col-span-4">
            <p className="font-display text-sm font-bold uppercase tracking-wider text-white">
              Clinic Details
            </p>
            <ul className="mt-3 space-y-2.5 text-sm text-slate-300">
              <li className="flex items-start gap-2 tabular-nums">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#CFFAFE]" aria-hidden="true" />
                <span>{BUSINESS_INFO.address}</span>
              </li>
              <li className="tabular-nums">{BUSINESS_INFO.hours}</li>
              <li>
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="inline-flex items-center gap-2 font-semibold text-white tabular-nums hover:text-[#CFFAFE]"
                >
                  <Phone className="h-4 w-4 text-[#CFFAFE]" aria-hidden="true" />
                  <span>{BUSINESS_INFO.phoneDisplay}</span>
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <p className="font-display text-sm font-bold uppercase tracking-wider text-white">
              Quick Actions
            </p>
            <div className="mt-3 flex flex-col gap-2.5">
              <a
                href={defaultWhatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#0E7490] px-4 py-2.5 text-sm font-bold text-white transition-colors hover:bg-[#0C4A6E]"
              >
                <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Book via WhatsApp</span>
              </a>
              <a
                href={BUSINESS_INFO.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-600 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:border-slate-400 hover:bg-slate-800"
              >
                <Navigation className="h-4 w-4 shrink-0 text-[#CFFAFE]" aria-hidden="true" />
                <span>Get Directions</span>
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 border-t border-slate-800 pt-6 pb-2 text-xs text-slate-400 sm:flex sm:items-center sm:justify-between">
          <p>{BUSINESS_INFO.name}</p>
          <p className="mt-2 sm:mt-0 tabular-nums">{BUSINESS_INFO.shortLocation}</p>
        </div>
      </div>
    </footer>
  );
}
