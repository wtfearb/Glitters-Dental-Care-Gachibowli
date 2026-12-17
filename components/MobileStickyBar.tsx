import { MessageCircle, Phone } from "lucide-react";
import { BUSINESS_INFO, buildAppointmentWhatsAppUrl } from "@/lib/business";

export function MobileStickyBar() {
  const defaultWhatsappUrl = buildAppointmentWhatsAppUrl();

  return (
    <div
      role="region"
      aria-label="Quick mobile contact"
      className="fixed inset-x-0 bottom-0 z-50 border-t border-slate-200 bg-white/95 px-3 py-2.5 backdrop-blur-md md:hidden"
    >
      <div className="mx-auto grid max-w-md grid-cols-2 gap-2.5">
        <a
          href={BUSINESS_INFO.phoneHref}
          className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm font-bold text-[#0F172A] transition-colors active:bg-slate-100"
        >
          <Phone className="h-4 w-4 shrink-0 text-[#0E7490]" aria-hidden="true" />
          <span>Call Now</span>
        </a>
        <a
          href={defaultWhatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#0C4A6E] px-4 py-3 text-sm font-bold text-white transition-colors active:bg-[#0E7490]"
        >
          <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>WhatsApp</span>
        </a>
      </div>
    </div>
  );
}
