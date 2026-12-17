import { Clock, MapPin, MessageCircle, Phone } from "lucide-react";
import { BUSINESS_INFO, buildAppointmentWhatsAppUrl } from "@/lib/business";

export function SiteHeader() {
  const defaultWhatsappUrl = buildAppointmentWhatsAppUrl();

  return (
    <header className="sticky top-0 z-40 w-full border-b border-slate-200/90 bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <a
          href="#top"
          className="flex min-w-0 items-center gap-3 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E7490]"
        >
          <span
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#CFFAFE] bg-[#ECFEFF] text-[#0C4A6E]"
            aria-hidden="true"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              className="h-5 w-5"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M7 4.5C5.2 4.5 4 6 4 8.2c0 2.4.8 4.4 1.5 6.8.5 1.8 1 4.5 2.4 4.5 1.2 0 1.6-2.1 2.2-4 .4-1.2 1.1-1.8 1.9-1.8s1.5.6 1.9 1.8c.6 1.9 1 4 2.2 4 1.4 0 1.9-2.7 2.4-4.5.7-2.4 1.5-4.4 1.5-6.8C20 6 18.8 4.5 17 4.5c-1.5 0-2.6.8-3.5 1.2-.9.4-2.1.4-3 0-.9-.4-2-1.2-3.5-1.2Z" />
              <path d="M12 7.5v2" />
              <path d="M11 8.5h2" />
            </svg>
          </span>
          <div className="min-w-0">
            <p className="truncate font-display text-sm font-bold tracking-tight text-[#0F172A] sm:text-base">
              {BUSINESS_INFO.shortName}
            </p>
            <p className="flex items-center gap-1 truncate text-xs font-medium text-[#334155]">
              <MapPin className="h-3.5 w-3.5 shrink-0 text-[#0E7490]" aria-hidden="true" />
              <span>Gowlidoddi, Gachibowli</span>
            </p>
          </div>
        </a>

        <div className="hidden items-center gap-2 rounded-full border border-[#CFFAFE] bg-[#ECFEFF] px-3 py-1.5 text-xs font-semibold text-[#0C4A6E] xl:inline-flex">
          <Clock className="h-3.5 w-3.5 text-[#0E7490]" aria-hidden="true" />
          <span className="tabular-nums">Open {BUSINESS_INFO.shortHours}</span>
        </div>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-6 text-sm font-semibold text-[#334155] lg:flex"
        >
          <a
            href="#services"
            className="transition-colors hover:text-[#0C4A6E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E7490]"
          >
            Services
          </a>
          <a
            href="#doctor-proof"
            className="transition-colors hover:text-[#0C4A6E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E7490]"
          >
            Dr. Venkatesh
          </a>
          <a
            href="#visit-clinic"
            className="transition-colors hover:text-[#0C4A6E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E7490]"
          >
            Visit Clinic
          </a>
        </nav>

        <div className="hidden items-center gap-2.5 md:flex">
          <a
            href={BUSINESS_INFO.phoneHref}
            className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm font-semibold text-[#0F172A] tabular-nums transition-colors hover:border-[#0C4A6E] hover:bg-[#F8FAFC] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E7490]"
          >
            <Phone className="h-4 w-4 text-[#0E7490]" aria-hidden="true" />
            <span>Call {BUSINESS_INFO.phoneDisplay}</span>
          </a>
          <a
            href={defaultWhatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg bg-[#0C4A6E] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#0E7490] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0C4A6E]"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            <span>Book via WhatsApp</span>
          </a>
        </div>
      </div>
    </header>
  );
}
