"use client";

import { useState } from "react";
import { CalendarCheck, Clock, MessageCircle } from "lucide-react";
import {
  BUSINESS_INFO,
  SERVICES,
  TIME_SLOTS,
  buildAppointmentWhatsAppUrl,
  type ServiceName,
  type TimeSlot,
} from "@/lib/business";

export function WhatsAppAppointmentSelector() {
  const [selectedService, setSelectedService] = useState<ServiceName>(SERVICES[0]);
  const [selectedTimeSlot, setSelectedTimeSlot] = useState<TimeSlot>(TIME_SLOTS[0]);
  const [patientName, setPatientName] = useState<string>("");
  const [notes, setNotes] = useState<string>("");

  const whatsappUrl = buildAppointmentWhatsAppUrl(
    selectedService,
    selectedTimeSlot,
    patientName,
    notes,
  );

  return (
    <div
      id="book-appointment"
      className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6"
    >
      <div className="mb-5 flex items-start justify-between gap-3 border-b border-slate-100 pb-4">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#CFFAFE] bg-[#ECFEFF] px-2.5 py-1 text-xs font-semibold text-[#0C4A6E]">
            <CalendarCheck className="h-3.5 w-3.5 text-[#0E7490]" aria-hidden="true" />
            Direct WhatsApp Booking
          </span>
          <h2 className="mt-2 font-display text-lg font-bold text-[#0F172A] sm:text-xl">
            Request Your Clinic Appointment
          </h2>
        </div>
        <div className="hidden text-right sm:block">
          <p className="text-xs font-semibold text-[#0C4A6E] tabular-nums">
            {BUSINESS_INFO.shortHours}
          </p>
          <p className="text-xs text-[#334155]">{BUSINESS_INFO.daysOpen}</p>
        </div>
      </div>

      <div className="space-y-5">
        <div>
          <label
            htmlFor="treatment-select"
            className="block text-sm font-semibold text-[#0F172A]"
          >
            1. Select Treatment Category
          </label>
          <select
            id="treatment-select"
            value={selectedService}
            onChange={(event) => setSelectedService(event.target.value as ServiceName)}
            className="mt-2 block w-full rounded-xl border border-slate-300 bg-[#F8FAFC] px-3.5 py-2.5 text-sm font-medium text-[#0F172A] transition-colors focus:border-[#0E7490] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0E7490]/20"
          >
            {SERVICES.map((service) => (
              <option key={service} value={service}>
                {service}
              </option>
            ))}
          </select>
        </div>

        <div>
          <span className="block text-sm font-semibold text-[#0F172A]">
            2. Preferred Time Slot
          </span>
          <div
            role="radiogroup"
            aria-label="Preferred time slot"
            className="mt-2 grid grid-cols-3 gap-2.5"
          >
            {TIME_SLOTS.map((slot) => {
              const isSelected = selectedTimeSlot === slot;
              return (
                <button
                  key={slot}
                  type="button"
                  role="radio"
                  aria-checked={isSelected}
                  onClick={() => setSelectedTimeSlot(slot)}
                  className={`flex items-center justify-center gap-1.5 rounded-xl border px-3 py-2.5 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E7490] ${
                    isSelected
                      ? "border-[#0C4A6E] bg-[#0C4A6E] text-white"
                      : "border-slate-300 bg-[#F8FAFC] text-[#334155] hover:border-[#0E7490] hover:bg-[#ECFEFF] hover:text-[#0C4A6E]"
                  }`}
                >
                  <Clock className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>{slot}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
          <div>
            <label
              htmlFor="patient-name"
              className="block text-xs font-semibold uppercase tracking-wide text-[#334155]"
            >
              Patient Name (Optional)
            </label>
            <input
              id="patient-name"
              type="text"
              value={patientName}
              onChange={(event) => setPatientName(event.target.value)}
              placeholder="Optional"
              autoComplete="name"
              className="mt-1.5 block w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm text-[#0F172A] placeholder:text-slate-400 focus:border-[#0E7490] focus:outline-none focus:ring-2 focus:ring-[#0E7490]/20"
            />
          </div>
          <div>
            <label
              htmlFor="appointment-notes"
              className="block text-xs font-semibold uppercase tracking-wide text-[#334155]"
            >
              Notes (Optional)
            </label>
            <input
              id="appointment-notes"
              type="text"
              value={notes}
              onChange={(event) => setNotes(event.target.value)}
              placeholder="Preferred day or brief note"
              className="mt-1.5 block w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm text-[#0F172A] placeholder:text-slate-400 focus:border-[#0E7490] focus:outline-none focus:ring-2 focus:ring-[#0E7490]/20"
            />
          </div>
        </div>

        <div className="pt-1">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#0C4A6E] px-5 py-3.5 text-sm font-bold text-white transition-colors hover:bg-[#0E7490] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0C4A6E] sm:text-base"
          >
            <MessageCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
            <span>Request Appointment on WhatsApp</span>
          </a>
          <p className="mt-2.5 text-center text-xs text-[#334155]">
            Appointments recommended for minimal waiting times ·{" "}
            <span className="font-semibold text-[#0F172A] tabular-nums">
              {BUSINESS_INFO.phoneDisplay}
            </span>
          </p>
        </div>
      </div>
    </div>
  );
}
