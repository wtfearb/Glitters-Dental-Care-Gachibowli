import type { Metadata, Viewport } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import { BUSINESS_INFO } from "@/lib/business";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta",
  weight: ["500", "600", "700", "800"],
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const SITE_TITLE =
  "Glitters Dental Care & Implant Centre - Gachibowli | 5.0★ Dental Implants & Care, Hyderabad";
const SITE_DESCRIPTION =
  "Glitters Dental Care & Implant Centre - Gachibowli (Gowlidoddi, Hyderabad 500032). Led by Dr. A. Venkatesh (Dental Surgeon). 5.0★ across 287 verified Google reviews. Open Mon–Sun 9:30 AM – 9:30 PM for dental implants, painless root canal treatment, braces, and family dental care.";

export const metadata: Metadata = {
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  keywords: [
    "Glitters Dental Care & Implant Centre",
    "Dentist in Gachibowli",
    "Dental Implants Gachibowli",
    "Gowlidoddi Dental Clinic",
    "Dr. A. Venkatesh Dental Surgeon",
    "Painless Root Canal Treatment Hyderabad",
    "Braces Alignment Gachibowli 500032",
  ],
  openGraph: {
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    type: "website",
    locale: "en_IN",
    siteName: BUSINESS_INFO.name,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0C4A6E",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${plusJakartaSans.variable} ${inter.variable} overflow-x-hidden`}
    >
      <body className="min-h-screen overflow-x-hidden bg-white font-sans text-[#334155] antialiased">
        {children}
      </body>
    </html>
  );
}
