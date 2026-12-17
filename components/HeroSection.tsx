import {
  Clock,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
  Star,
} from "lucide-react";
import { BUSINESS_INFO, buildAppointmentWhatsAppUrl } from "@/lib/business";
import { WhatsAppAppointmentSelector } from "@/components/WhatsAppAppointmentSelector";

export function HeroSection() {
  const defaultWhatsappUrl = buildAppointmentWhatsAppUrl();

  return (
    <section
      id="top"
      className="relative border-b border-slate-200 bg-[#F8FAFC] py-12 sm:py-16 lg:py-20"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden opacity-40"
      >
        <svg
          className="h-full w-full text-slate-200"
          xmlns="http://www.w3.org/2000/svg"
          width="100%"
          height="100%"
        >
          <defs>
            <pattern
              id="clinical-grid"
              width="36"
              height="36"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M 36 0 L 0 0 0 36"
                fill="none"
                stroke="currentColor"
                strokeWidth="0.75"
              />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#clinical-grid)" />
        </svg>
      </div>

      <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-start gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:items-center lg:gap-12 lg:px-8">
        <div className="lg:col-span-7">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#CFFAFE] bg-[#ECFEFF] px-3.5 py-1.5 text-xs font-bold text-[#0C4A6E] tabular-nums sm:text-sm">
              <Star
                className="h-4 w-4 fill-[#0E7490] text-[#0E7490]"
                aria-hidden="true"
              />
              <span>
                {BUSINESS_INFO.rating.toFixed(1)} ★ · {BUSINESS_INFO.reviewCount} Verified Google Reviews
              </span>
            </span>

            <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-semibold text-[#334155] tabular-nums sm:text-sm">
              <Clock className="h-4 w-4 text-[#0E7490]" aria-hidden="true" />
              <span>Open Daily {BUSINESS_INFO.shortHours}</span>
            </span>
          </div>

          <h1 className="mt-5 font-display text-3xl font-extrabold leading-tight tracking-tight text-[#0F172A] sm:text-4xl lg:text-[2.75rem] lg:leading-[1.12]">
            Ethical Dental Implants &amp; Painless Family Care in Gachibowli
          </h1>

          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#334155] sm:text-lg">
            Led by{" "}
            <strong className="font-semibold text-[#0F172A]">
              {BUSINESS_INFO.leadDoctor}
            </strong>
            , delivering clear step-by-step treatment explanations, an ethical
            non-commercial approach, minimal waiting times, and direct appointment
            booking in the Gowlidoddi area of Gachibowli.
          </p>

          <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
            <a
              href={BUSINESS_INFO.phoneHref}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#0C4A6E] px-6 py-3.5 text-sm font-bold text-white tabular-nums transition-colors hover:bg-[#0E7490] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0C4A6E] sm:text-base"
            >
              <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Call {BUSINESS_INFO.phoneDisplay}</span>
            </a>

            <a
              href={defaultWhatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#0C4A6E] bg-white px-6 py-3.5 text-sm font-bold text-[#0C4A6E] transition-colors hover:bg-[#ECFEFF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E7490] sm:text-base"
            >
              <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Book via WhatsApp</span>
            </a>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-medium text-[#334155] sm:text-sm">
            <span className="inline-flex items-center gap-1.5 tabular-nums">
              <MapPin className="h-4 w-4 shrink-0 text-[#0E7490]" aria-hidden="true" />
              <span>{BUSINESS_INFO.shortLocation}</span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="h-4 w-4 shrink-0 text-[#0E7490]" aria-hidden="true" />
              <span>Google Pay &amp; NFC Mobile Payments Accepted</span>
            </span>
          </div>
        </div>

        <div className="lg:col-span-5">
          <WhatsAppAppointmentSelector />
        </div>
      </div>
    </section>
  );
}
