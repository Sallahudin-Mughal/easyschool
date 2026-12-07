import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { Pacifico } from "next/font/google";
import { SiteChrome } from "@/components/site-chrome";
import { RevealOnScroll } from "@/components/reveal-on-scroll";
import "./globals.css";
import "./forms.css";
import "./polish.css";
import "./registration.css";
import "./redesign.css";
const inter = localFont({
  src: [
    { path: "./fonts/inter-400.ttf", weight: "400", style: "normal" },
    { path: "./fonts/inter-500.ttf", weight: "500", style: "normal" },
    { path: "./fonts/inter-600.ttf", weight: "600", style: "normal" },
    { path: "./fonts/inter-700.ttf", weight: "700", style: "normal" },
    { path: "./fonts/inter-800.ttf", weight: "800", style: "normal" },
  ],
  variable: "--font-inter",
  display: "swap",
});
const geistMono = localFont({
  src: "./fonts/geist-mono-latin.woff2",
  variable: "--font-geist-mono",
  weight: "100 900",
  display: "swap",
  preload: false,
});
const geist = localFont({
  src: "./fonts/geist-latin.woff2",
  variable: "--font-geist",
  weight: "100 900",
  display: "swap",
});
const pacifico = Pacifico({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-pacifico",
  display: "swap",
});
export const metadata: Metadata = {
  title: {
    default: "EasySchool - School management, attendance and fees",
    template: "%s | EasySchool",
  },
  description:
    "One connected platform for school administration, QR attendance, fee invoices in PKR, role-based dashboards and parent communication.",
  openGraph: {
    title: "EasySchool - Run your whole school from one calm place",
    description:
      "24 modules, six role-based dashboards and a parent app on one school record.",
    type: "website",
    locale: "en_PK",
    siteName: "EasySchool",
  },
};
export const viewport: Viewport = { themeColor: "#164b35" };
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body className={`${inter.variable} ${geist.variable} ${geistMono.variable} ${pacifico.variable}`}>
        <a className="skip" href="#main">
          Skip to content
        </a>
        <SiteChrome>{children}</SiteChrome>
        <RevealOnScroll />
      </body>
    </html>
  );
}
