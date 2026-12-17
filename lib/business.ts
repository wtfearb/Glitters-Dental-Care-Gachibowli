export const BUSINESS_INFO = {
  name: "Glitters Dental Care & Implant Centre - Gachibowli",
  shortName: "Glitters Dental Care & Implant Centre",
  cityCountry: "Gachibowli, Hyderabad, Telangana, India",
  address: "Gachibowli, Hyderabad, Telangana 500032 (Gowlidoddi area)",
  shortLocation: "Gowlidoddi, Gachibowli, Hyderabad 500032",
  hours: "Mon–Sun: 9:30 AM – 9:30 PM (Open All 7 Days, Morning to Evening)",
  shortHours: "9:30 AM – 9:30 PM",
  daysOpen: "Open All 7 Days",
  phoneDisplay: "+91 79939 84292",
  phoneHref: "tel:+917993984292",
  whatsappBase: "https://wa.me/917993984292",
  rating: 5.0,
  reviewCount: 287,
  leadDoctor: "Dr. A. Venkatesh (Dental Surgeon)",
  reviewProof:
    "Led by Dr. A. Venkatesh (Dental Surgeon); Google reviewers consistently praise natural-looking dental implants, painless root canal treatments and wisdom tooth extractions, braces alignment results, clear step-by-step treatment explanations, an ethical non-commercial approach, economical pricing, friendly care, and minimal waiting times.",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Glitters+Dental+Care+%26+Implant+Centre+Gowlidoddi+Gachibowli+Hyderabad+500032",
} as const;

export const SERVICES = [
  "Dental Implants & Natural Tooth Restoration",
  "Painless Root Canal Treatment (RCT)",
  "Braces & Orthodontic Teeth Alignment",
  "Wisdom Tooth & Painless Tooth Extraction",
  "Tooth Fillings & Dental X-Rays",
  "Comprehensive Preventive & Family Dental Care",
] as const;

export type ServiceName = (typeof SERVICES)[number];

export const SERVICE_SUMMARIES: Record<ServiceName, string> = {
  "Dental Implants & Natural Tooth Restoration":
    "Natural-looking dental implants and restorations planned with clear, step-by-step clinical guidance.",
  "Painless Root Canal Treatment (RCT)":
    "Gentle root canal care focused on comfort, relieving discomfort, and preserving your natural tooth.",
  "Braces & Orthodontic Teeth Alignment":
    "Structured orthodontic and braces care tailored for steady, well-explained teeth alignment.",
  "Wisdom Tooth & Painless Tooth Extraction":
    "Careful wisdom tooth and general extractions performed with a calm, comfort-first approach.",
  "Tooth Fillings & Dental X-Rays":
    "Accurate dental X-ray diagnostics and conservative tooth fillings with transparent explanations.",
  "Comprehensive Preventive & Family Dental Care":
    "Ethical, family-friendly preventive dental checkups and routine care with minimal waiting times.",
};

export const TIME_SLOTS = ["Morning", "Afternoon", "Evening"] as const;

export type TimeSlot = (typeof TIME_SLOTS)[number];

export const CLINIC_DETAILS = [
  "Appointments recommended (direct WhatsApp & phone booking; minimal waiting times)",
  "Onsite clinical services; Restroom available",
  "Google Pay & NFC mobile payments accepted",
] as const;

export const VERIFIED_HIGHLIGHTS = [
  "Natural-looking dental implants",
  "Painless root canal treatments & wisdom tooth extractions",
  "Braces alignment results",
  "Clear step-by-step treatment explanations",
  "Ethical, non-commercial approach",
  "Economical pricing & friendly care",
  "Minimal waiting times",
] as const;

export function buildAppointmentWhatsAppUrl(
  service?: string,
  timeSlot?: string,
  patientName?: string,
  notes?: string,
): string {
  const cleanService = service?.trim();
  const cleanTimeSlot = timeSlot?.trim();
  const cleanName = patientName?.trim();
  const cleanNotes = notes?.trim();

  if (!cleanService && !cleanTimeSlot && !cleanName && !cleanNotes) {
    const defaultMessage = `Hello ${BUSINESS_INFO.shortName}, I would like to book an appointment in Gachibowli.`;
    return `${BUSINESS_INFO.whatsappBase}?text=${encodeURIComponent(defaultMessage)}`;
  }

  const lines: string[] = [
    `Hello ${BUSINESS_INFO.shortName}, I would like to request an appointment in Gachibowli.`,
  ];

  if (cleanService) {
    lines.push(`Treatment: ${cleanService}`);
  }
  if (cleanTimeSlot) {
    lines.push(`Preferred Time: ${cleanTimeSlot} (9:30 AM – 9:30 PM)`);
  }
  if (cleanName) {
    lines.push(`Patient Name: ${cleanName}`);
  }
  if (cleanNotes) {
    lines.push(`Notes: ${cleanNotes}`);
  }

  return `${BUSINESS_INFO.whatsappBase}?text=${encodeURIComponent(lines.join("\n"))}`;
}
