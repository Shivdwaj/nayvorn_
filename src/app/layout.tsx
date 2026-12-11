import type { Metadata } from "next";
import { Inter, Sora, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { BRAND } from "@/data/site-content";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const sora = Sora({
  variable: "--font-sora",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(BRAND.siteUrl),
  title: {
    default: "NAYVORN | NetrIQ — Intelligent Cybersecurity. Autonomous Defense.",
    template: "%s | NAYVORN",
  },
  description:
    "NetrIQ by Nayvorn transforms network security telemetry into actionable intelligence, evaluates sensor integrity, and coordinates controlled autonomous threat containment.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    url: BRAND.siteUrl,
    siteName: "NAYVORN",
    title: "NAYVORN | NetrIQ — Intelligent Cybersecurity. Autonomous Defense.",
    description:
      "See. Trust. Defend. Network visibility, sensor integrity validation, and safety-gated autonomous threat containment.",
  },
  twitter: {
    card: "summary_large_image",
    title: "NAYVORN | NetrIQ — Intelligent Cybersecurity. Autonomous Defense.",
    description:
      "Network visibility, sensor integrity validation, and controlled autonomous threat containment.",
  },
  keywords: [
    "Nayvorn",
    "NetrIQ",
    "Enterprise Cybersecurity",
    "Autonomous Defense",
    "Sensor Trust",
    "Staged Autonomous Containment",
    "Network Visibility",
    "Suricata",
    "Zeek",
  ],
};

const STRUCTURED_DATA = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      name: "Nayvorn",
      url: BRAND.siteUrl,
      logo: `${BRAND.siteUrl}/nayvorn-logo.png`,
      description: BRAND.mission,
    },
    {
      "@type": "SoftwareApplication",
      name: "NetrIQ",
      applicationCategory: "SecurityApplication",
      operatingSystem: "Linux / Network Infrastructure",
      creator: {
        "@type": "Organization",
        name: "Nayvorn",
      },
      description:
        "Cybersecurity platform focused on network visibility, telemetry ingestion (Suricata, Zeek), sensor trust validation, and safety-gated autonomous containment.",
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${sora.variable} ${jetbrainsMono.variable} h-full`}
    >
      <body className="min-h-full flex flex-col bg-[#fff5e1] text-[#2d090d] antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(STRUCTURED_DATA) }}
        />
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
