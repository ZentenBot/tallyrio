import type { Metadata } from "next";
import { Roboto } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { I18nProvider } from "@/context/I18nContext";
import EmbedModeWatcher from "@/components/EmbedModeWatcher";

const roboto = Roboto({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-roboto",
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://www.tallyrio.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "TallyRio — Smart US & Global Financial, Tax, E-Commerce & AI Calculators",
    template: "%s | TallyRio",
  },
  description:
    "Free, 100% private browser-based calculators for US 1099 freelance taxes (50 states), e-commerce profit margins, EV & solar ROI, AI API token costs, and creator earnings.",
  keywords: [
    "US freelance tax calculator",
    "1099 tax calculator by state",
    "ecommerce profit calculator",
    "amazon fba etsy shopify fee calculator",
    "solar panel roi calculator",
    "ev vs gas savings calculator",
    "ai api token cost calculator",
    "creator earnings calculator",
  ],
  openGraph: {
    type: "website",
    siteName: "TallyRio",
    url: siteUrl,
    title: "TallyRio — Smart US & Global Financial, Business & Tech Calculators",
    description:
      "Instant side-by-side comparison calculators with live charts, PDF/CSV export, and zero data uploads.",
  },
  twitter: {
    card: "summary_large_image",
    title: "TallyRio — Smart US & Global Tax, Salary & Business Calculators",
    description:
      "Free 100% private calculators for US W-2 & 1099 taxes, UK/CA/AU take-home pay, e-commerce margins, EV/Solar ROI & AI API costs.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const adsenseClient = process.env.NEXT_PUBLIC_ADSENSE_CLIENT_ID;
  const gaId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;
  const gscVerification = process.env.NEXT_PUBLIC_GSC_VERIFICATION;

  return (
    <html lang="en" className={roboto.variable}>
      <head>
        <meta name="p:domain_verify" content="7cca3fe3d48c8f2224a35d551f5de9cd" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@graph": [
                {
                  "@type": "WebSite",
                  "@id": "https://www.tallyrio.com/#website",
                  url: "https://www.tallyrio.com",
                  name: "TallyRio",
                  alternateName: ["Tally Rio", "TallyRio.com"],
                  description:
                    "Free, 100% client-side US & Global salary, tax, e-commerce profit, solar/EV ROI, and AI API cost calculators.",
                  inLanguage: ["en", "fr", "es"],
                },
                {
                  "@type": "Organization",
                  "@id": "https://www.tallyrio.com/#organization",
                  name: "TallyRio",
                  alternateName: ["Tally Rio"],
                  url: "https://www.tallyrio.com",
                  logo: "https://www.tallyrio.com/icon.svg",
                  email: "support@tallyrio.com",
                  sameAs: [
                    "https://www.producthunt.com/products/tallyrio",
                    "https://www.saashub.com/tallyrio",
                    "https://alternativeto.net/software/tallyrio/",
                    "https://peerlist.io/vsvineee/project/tallyrio",
                    "https://dev.to/tallyrio",
                    "https://www.indiehackers.com/product/tallyrio",
                    "https://www.indiehackers.com/tallyrio",
                    "https://hashnode.com/@tallyrio",
                    "https://tallyrio.hashnode.dev",
                    "https://github.com/ZentenBot/tallyrio",
                  ],
                },
              ],
            }),
          }}
        />
        {gscVerification && <meta name="google-site-verification" content={gscVerification} />}
        {adsenseClient && (
          <Script
            id="google-adsense"
            async
            strategy="afterInteractive"
            src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${adsenseClient}`}
            crossOrigin="anonymous"
          />
        )}
        {gaId && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`}
              strategy="afterInteractive"
            />
            <Script id="google-analytics" strategy="afterInteractive">
              {`window.dataLayer = window.dataLayer || []; function gtag(){dataLayer.push(arguments);} gtag('js', new Date()); gtag('config', '${gaId}');`}
            </Script>
          </>
        )}
      </head>
      <body className="min-h-screen flex flex-col bg-white text-[#2c3e50]">
        <EmbedModeWatcher />
        <I18nProvider>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
        </I18nProvider>
      </body>
    </html>
  );
}
