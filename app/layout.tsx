import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import { APP_NAME, APP_TAGLINE, SITE_URL } from "@/lib/links";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${APP_NAME} — ${APP_TAGLINE}`,
    template: `%s · ${APP_NAME}`,
  },
  description:
    "Dein Netzwerk macht Umsatz — du siehst es nur nicht. GetAccess findet täglich Geschäfts-Opportunities aus deinen Kontakten und liefert dir das passende Briefing in 15 Sekunden.",
  applicationName: APP_NAME,
  generator: "Next.js",
  keywords: [
    "Networking-App",
    "Business-Match",
    "Vertriebs-Pipeline",
    "Visitenkarten-Scan",
    "KI-Match-Engine",
    "Pre-Meeting-Briefing",
    "DSGVO Networking",
    "Deal-Flow",
  ],
  authors: [{ name: APP_NAME }],
  creator: APP_NAME,
  publisher: APP_NAME,
  formatDetection: { email: false, address: false, telephone: false },
  openGraph: {
    type: "website",
    locale: "de_DE",
    url: SITE_URL,
    siteName: APP_NAME,
    title: `${APP_NAME} — ${APP_TAGLINE}`,
    description:
      "KI-Opportunity-Detection, Pre-Meeting-Briefings, Visitenkarten-Scan und Live-Match-QR — alles in einer App. iOS + Android, DSGVO-konform.",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: `${APP_NAME} — ${APP_TAGLINE}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${APP_NAME} — ${APP_TAGLINE}`,
    description:
      "KI-Opportunity-Detection, Pre-Meeting-Briefings, Visitenkarten-Scan. iOS + Android.",
    images: ["/opengraph-image"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
  alternates: { canonical: SITE_URL },
  category: "Business",
};

export const viewport: Viewport = {
  themeColor: "#05060A",
  width: "device-width",
  initialScale: 1,
  colorScheme: "dark",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: APP_NAME,
  description: APP_TAGLINE,
  applicationCategory: "BusinessApplication",
  operatingSystem: "iOS, Android",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "EUR",
  },
  aggregateRating: undefined, // TODO: setzen, sobald echte Reviews vorliegen
  url: SITE_URL,
  inLanguage: "de-DE",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="de" className={inter.variable}>
      <body className="min-h-screen antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-[--color-accent] focus:px-3 focus:py-2 focus:text-sm focus:text-[#04181A]"
        >
          Zum Inhalt springen
        </a>
        {children}
        <script
          type="application/ld+json"
          // eslint-disable-next-line react/no-danger
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </body>
    </html>
  );
}
