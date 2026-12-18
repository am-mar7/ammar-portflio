import type { Metadata } from "next";
import { Geist, Geist_Mono, Instrument_Serif, IBM_Plex_Sans_Arabic } from "next/font/google";
import "@/styles/globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-display",
  weight: "400",
  subsets: ["latin"],
});

const ibmPlexArabic = IBM_Plex_Sans_Arabic({
  variable: "--font-arabic",
  weight: ["400", "500", "600", "700"],
  subsets: ["arabic"],
});

export const metadata: Metadata = {
  title: "AmmarOS — Ammar Alaa | Product Engineer & Software Architect",
  description:
    "Interactive desktop-OS portfolio & editorial dossier of Ammar Alaa: e-commerce storefronts, mobile SaaS, customizable dashboards, and 3D WebGL medical systems.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${instrumentSerif.variable} ${ibmPlexArabic.variable} dark h-full antialiased`}
    >
      <body className="min-h-full overflow-hidden bg-black font-sans">{children}</body>
    </html>
  );
}
