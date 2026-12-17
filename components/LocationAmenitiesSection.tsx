import {
  Building2,
  CalendarClock,
  Clock,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
  Smartphone,
} from "lucide-react";
import {
  BUSINESS_INFO,
  CLINIC_DETAILS,
  buildAppointmentWhatsAppUrl,
} from "@/lib/business";

const CLINIC_DETAIL_ICONS = [CalendarClock, Building2, Smartphone] as const;
const CLINIC_DETAIL_TITLES = [
  "Scheduling & Wait Times",
  "Clinic Facilities",
  "Payment Options",
] as const;

export function LocationAmenitiesSection() {
  const defaultWhatsappUrl = buildAppointmentWhatsAppUrl();

  return (
    <section
      id="visit-clinic"
      className="border-b border-slate-200 bg-white py-14 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-6">
            <span className="inline-flex items-center rounded-full border border-[#CFFAFE] bg-[#ECFEFF] px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#0C4A6E]">
              Visit Our Clinic
            </span>
            <h2 className="mt-3 font-display text-2xl font-bold tracking-tight text-[#0F172A] sm:text-3xl">
              Location, Timings &amp; Clinic Amenities in Gachibowli
            </h2>

            <div className="mt-6 space-y-4 rounded-2xl border border-slate-200 bg-[#F8FAFC] p-6">
              <div className="flex items-start gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#CFFAFE] bg-[#ECFEFF] text-[#0C4A6E]">
                  <MapPin className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#0E7490]">
                    Clinic Location
                  </p>
                  <p className="mt-1 text-base font-semibold text-[#0F172A] tabular-nums">
                    {BUSINESS_INFO.address}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5 border-t border-slate-200 pt-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#CFFAFE] bg-[#ECFEFF] text-[#0C4A6E]">
                  <Clock className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#0E7490]">
                    Opening Hours
                  </p>
                  <p className="mt-1 text-base font-semibold text-[#0F172A] tabular-nums">
                    {BUSINESS_INFO.hours}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5 border-t border-slate-200 pt-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#CFFAFE] bg-[#ECFEFF] text-[#0C4A6E]">
                  <Phone className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#0E7490]">
                    Direct Phone &amp; WhatsApp
                  </p>
                  <p className="mt-1 text-base font-semibold text-[#0F172A] tabular-nums">
                    {BUSINESS_INFO.phoneDisplay}
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={BUSINESS_INFO.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#0C4A6E] px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-[#0E7490] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0C4A6E]"
              >
                <Navigation className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Get Directions</span>
              </a>
              <a
                href={BUSINESS_INFO.phoneHref}
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-bold text-[#0F172A] tabular-nums transition-colors hover:border-[#0C4A6E] hover:bg-[#F8FAFC] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E7490]"
              >
                <Phone className="h-4 w-4 shrink-0 text-[#0E7490]" aria-hidden="true" />
                <span>Call {BUSINESS_INFO.phoneDisplay}</span>
              </a>
              <a
                href={defaultWhatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#0C4A6E] bg-[#ECFEFF] px-5 py-3 text-sm font-bold text-[#0C4A6E] transition-colors hover:bg-[#CFFAFE] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E7490]"
              >
                <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Book via WhatsApp</span>
              </a>
            </div>
          </div>

          <div className="space-y-4 lg:col-span-6">
            {CLINIC_DETAILS.map((detail, index) => {
              const Icon = CLINIC_DETAIL_ICONS[index];
              const title = CLINIC_DETAIL_TITLES[index];

              return (
                <div
                  key={detail}
                  className="flex items-start gap-4 rounded-2xl border border-slate-200 bg-[#F8FAFC] p-5 sm:p-6"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#CFFAFE] bg-[#ECFEFF] text-[#0C4A6E]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="font-display text-base font-bold text-[#0F172A]">
                      {title}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-[#334155]">
                      {detail}
                    </p>
                  </div>
                </div>
              );
            })}

            <div className="rounded-2xl border border-[#CFFAFE] bg-[#ECFEFF]/60 p-5 sm:p-6">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="font-display text-base font-bold text-[#0C4A6E]">
                    {BUSINESS_INFO.shortName}
                  </p>
                  <p className="mt-1 text-sm text-[#334155] tabular-nums">
                    {BUSINESS_INFO.cityCountry} · 500032
                  </p>
                </div>
                <a
                  href={BUSINESS_INFO.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="shrink-0 rounded-lg border border-[#0C4A6E] bg-white px-3.5 py-2 text-xs font-bold text-[#0C4A6E] transition-colors hover:bg-[#0C4A6E] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E7490]"
                >
                  Open in Maps
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
