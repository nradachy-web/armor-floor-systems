import type { Metadata } from "next";
import { Archivo, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { ConversionTracking } from "@/components/ConversionTracking";
import { site } from "@/lib/site";
import { APEX_FORM_TOKEN, GOOGLE_ADS_ID } from "@/lib/gtag";

const archivo = Archivo({
  subsets: ["latin"],
  weight: ["600", "700", "800", "900"],
  variable: "--font-archivo",
  display: "swap",
});
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});
const jbmono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-jbmono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(`https://${site.domain}`),
  title: {
    default: "Armor Floors Systems | Epoxy & Concrete Floor Coatings in Grand Rapids, MI",
    template: "%s | Armor Floors Systems",
  },
  description:
    "Epoxy, polyaspartic garage coatings, concrete polishing and resurfacing across Grand Rapids and West Michigan. Family-owned, 5.0★ on Google, 500+ floors. Free estimates.",
  keywords: [
    "epoxy floor coating Grand Rapids",
    "garage floor coating Michigan",
    "polyaspartic garage floor",
    "concrete polishing Grand Rapids",
    "metallic epoxy",
    "Armor Floors Systems",
  ],
  openGraph: {
    title: "Armor Floors Systems | Epoxy & Concrete Floor Coatings",
    description:
      "Floors built like armor. Epoxy, garage coatings, and polished concrete across West Michigan.",
    type: "website",
    url: `https://${site.domain}`,
    siteName: site.name,
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${archivo.variable} ${inter.variable} ${jbmono.variable}`}>
      <body>
        <script
          dangerouslySetInnerHTML={{
            __html: "document.documentElement.classList.add('js')",
          }}
        />
        <script async src={`https://www.googletagmanager.com/gtag/js?id=${GOOGLE_ADS_ID}`} />
        <script
          dangerouslySetInnerHTML={{
            __html: `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}window.gtag=gtag;gtag('js',new Date());gtag('config','${GOOGLE_ADS_ID}');`,
          }}
        />
        {/* Modern Apex attribution: keeps the ad click id with each estimate request in the lead ledger. */}
        <script async src="/apex-attribution.js" data-token={APEX_FORM_TOKEN} />
        <ConversionTracking />
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
