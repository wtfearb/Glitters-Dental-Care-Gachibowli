import { CheckCircle2, MessageCircle, Phone, Star, UserCheck } from "lucide-react";
import {
  BUSINESS_INFO,
  VERIFIED_HIGHLIGHTS,
  buildAppointmentWhatsAppUrl,
} from "@/lib/business";

export function DoctorProofSection() {
  const defaultWhatsappUrl = buildAppointmentWhatsAppUrl();

  return (
    <section
      id="doctor-proof"
      className="border-b border-slate-200 bg-[#F8FAFC] py-14 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
              <div className="flex items-center justify-between gap-4 border-b border-slate-100 pb-5">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-[#CFFAFE] bg-[#ECFEFF] text-[#0C4A6E]">
                  <UserCheck className="h-7 w-7" aria-hidden="true" />
                </div>
                <div className="rounded-full border border-[#CFFAFE] bg-[#ECFEFF] px-3.5 py-1.5 text-xs font-bold text-[#0C4A6E] tabular-nums">
                  {BUSINESS_INFO.rating.toFixed(1)} ★ · {BUSINESS_INFO.reviewCount} Reviews
                </div>
              </div>

              <p className="mt-5 text-xs font-bold uppercase tracking-wider text-[#0E7490]">
                Lead Clinician
              </p>
              <h2 className="mt-1.5 font-display text-2xl font-bold text-[#0F172A]">
                {BUSINESS_INFO.leadDoctor}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#334155]">
                Patients across Gachibowli and Gowlidoddi consistently highlight an
                ethical, non-commercial approach built on clear step-by-step
                explanations, gentle procedures, and minimal waiting times.
              </p>

              <div className="mt-6 rounded-xl border border-slate-200 bg-[#F8FAFC] p-4">
                <div className="flex items-center gap-2">
                  <div className="flex items-center gap-0.5 text-[#0E7490]" aria-hidden="true">
                    {Array.from({ length: 5 }).map((_, index) => (
                      <Star key={index} className="h-4 w-4 fill-[#0E7490]" />
                    ))}
                  </div>
                  <span className="text-sm font-bold text-[#0F172A] tabular-nums">
                    {BUSINESS_INFO.rating.toFixed(1)} out of 5.0
                  </span>
                </div>
                <p className="mt-1 text-xs font-medium text-[#334155] tabular-nums">
                  Based on {BUSINESS_INFO.reviewCount} verified Google reviews
                </p>
              </div>

              <div className="mt-6 flex flex-col gap-2.5 sm:flex-row">
                <a
                  href={defaultWhatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#0C4A6E] px-4 py-3 text-sm font-bold text-white transition-colors hover:bg-[#0E7490] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0C4A6E]"
                >
                  <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Book Consultation</span>
                </a>
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm font-semibold text-[#0F172A] tabular-nums transition-colors hover:border-[#0C4A6E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E7490]"
                >
                  <Phone className="h-4 w-4 text-[#0E7490]" aria-hidden="true" />
                  <span>{BUSINESS_INFO.phoneDisplay}</span>
                </a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <span className="inline-flex items-center rounded-full border border-[#CFFAFE] bg-[#ECFEFF] px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#0C4A6E]">
              Verified Patient Trust
            </span>
            <h2 className="mt-3 font-display text-2xl font-bold tracking-tight text-[#0F172A] sm:text-3xl">
              Why Gachibowli Families Rate Glitters Dental{" "}
              <span className="tabular-nums">{BUSINESS_INFO.rating.toFixed(1)} ★</span>{" "}
              Across <span className="tabular-nums">{BUSINESS_INFO.reviewCount}</span> Reviews
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#334155]">
              {BUSINESS_INFO.reviewProof}
            </p>

            <div className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {VERIFIED_HIGHLIGHTS.map((highlight) => (
                <div
                  key={highlight}
                  className="flex items-start gap-3 rounded-xl border border-slate-200 bg-white p-4"
                >
                  <CheckCircle2
                    className="mt-0.5 h-5 w-5 shrink-0 text-[#0E7490]"
                    aria-hidden="true"
                  />
                  <span className="text-sm font-semibold text-[#0F172A]">
                    {highlight}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
