import "./globals.css";
import { Outfit, Inter } from "next/font/google";

const display = Outfit({
  subsets: ["latin"],
  weight: ["700", "800"],
  variable: "--font-display",
  display: "swap",
});

const body = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-body",
  display: "swap",
});

const url = "https://crop-doctor.vercel.app";

export const metadata = {
  metadataBase: new URL(url),
  title: {
    default: "Crop Doctor — AI crop disease diagnosis for farmers in Bihar",
    template: "%s | Crop Doctor",
  },
  description:
    "Photograph a sick crop and get the disease, the exact spray, the dose per bigha and the cost in rupees. Built for basic smartphones and patchy internet in rural Bihar.",
  keywords: [
    "crop disease detection", "AI agriculture Bihar", "kisan app",
    "plant disease identification", "pest control India", "fasal rog",
    "agritech India", "crop doctor", "farming app offline",
  ],
  authors: [{ name: "Ashish Kumar" }],
  creator: "Ashish Kumar",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url,
    siteName: "Crop Doctor",
    title: "Crop Doctor — know what is wrong with your crop in 30 seconds",
    description:
      "One photo gives a farmer the disease, the spray, the dose and the price in rupees. Works without internet.",
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: "Crop Doctor — AI crop diagnosis for Bihar farmers",
    description:
      "One photo. The disease, the spray, the dose and the cost in rupees. Works offline.",
  },
  robots: { index: true, follow: true },
  manifest: "/manifest.json",
  category: "agriculture",
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#14532d",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Crop Doctor",
  applicationCategory: "UtilitiesApplication",
  operatingSystem: "Any",
  url,
  description:
    "AI crop disease diagnosis for smallholder farmers in Bihar. Photograph a crop and receive the disease, treatment, dose per bigha and cost in rupees. Works offline.",
  offers: { "@type": "Offer", price: "0", priceCurrency: "INR" },
  featureList: [
    "Crop disease identification from a photo",
    "Treatment recommendation with dosage",
    "Cost estimate in Indian rupees",
    "Cheaper alternative treatment",
    "Hindi and English interface",
    "Works offline with queued submissions",
  ],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en-IN" className={`${display.variable} ${body.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body style={{ fontFamily: "var(--font-body)" }}>{children}</body>
    </html>
  );
}

