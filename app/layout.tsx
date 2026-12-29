import type React from "react";
import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Bebas_Neue, Roboto_Condensed } from "next/font/google";
import { ThemeProvider } from "@/components/theme-provider";
import Script from "next/script";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { GrainOverlay } from "@/components/grain-overlay";
import ClientAppWrapper from "@/components/client-app-wrapper";
import { JsonLd, ORGANIZATION } from "@/lib/structured-data";
import { AttributionCapture } from "@/components/attribution-capture";
import { EntryPointTracker } from "@/components/entry-point-tracker";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

// Free stand-in for Univers Condensed until licensed webfont files are added.
const bodyCondensed = Roboto_Condensed({
  subsets: ["latin"],
  variable: "--font-body-condensed",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

const bebas = Bebas_Neue({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-bebas",
  display: "swap",
});

const SITE_TITLE = "Technical Accounting for Web3 and AI Companies | US GAAP, Audit Readiness – TechAccountingPro"
const SITE_DESCRIPTION =
  "Audit-ready US GAAP reporting for Web3 and AI companies, led by a former Big 4 technical accountant. Token and stock compensation, usage-based revenue, technical memos, and audit support on a monthly plan."

export const metadata: Metadata = {
  metadataBase: new URL("https://techaccountingpro.com"),
  title: { default: SITE_TITLE, template: "%s | TechAccountingPro" },
  description: SITE_DESCRIPTION,
  alternates: { canonical: "/", types: { "text/markdown": "/index.md" } },
  openGraph: {
    url: "https://techaccountingpro.com/",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: [{ url: "/images/og-image.png", width: 1200, height: 630, alt: "TechAccountingPro" }],
    siteName: "TechAccountingPro",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    site: "@tech_accounting",
    creator: "@tech_accounting",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: ["/images/og-image.png"],
  },
  generator: "v0.app",
  other: { "base:app_id": "695dd7f6646908900bbdaa0d" },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="light" suppressHydrationWarning>
      <head>
        <Script
          id="gtm-init"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
            new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
            j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
            'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
          })(window,document,'script','dataLayer','GTM-NVT9NSG');`,
          }}
        />

        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-YBDYMPZ471"
          strategy="lazyOnload"
        />
        <Script
          id="gtag-init"
          strategy="lazyOnload"
          dangerouslySetInnerHTML={{
            __html: `
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-YBDYMPZ471');
          `,
          }}
        />

        {/* Meta Pixel (756082456105844) is initialized by the GTM-NVT9NSG container; a second inline init double-counts events. */}
        <noscript>
          <img
            height="1"
            width="1"
            style={{ display: "none" }}
            src="https://www.facebook.com/tr?id=756082456105844&ev=PageView&noscript=1"
            alt=""
          />
        </noscript>
      </head>
      <body className={`${inter.variable} ${bodyCondensed.variable} ${jetbrainsMono.variable} ${bebas.variable} font-sans`}>
        <JsonLd data={ORGANIZATION} />
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem={false} disableTransitionOnChange>
        <ClientAppWrapper>
          <noscript>
            <iframe
              src="https://www.googletagmanager.com/ns.html?id=GTM-NVT9NSG"
              height="0"
              width="0"
              style={{ display: "none", visibility: "hidden" }}
            ></iframe>
          </noscript>

          <GrainOverlay />
          <SiteHeader />
          <main className="min-h-screen">{children}</main>
          <SiteFooter />
          <Analytics />
          <AttributionCapture />
          <EntryPointTracker />
        </ClientAppWrapper>
        </ThemeProvider>

        <Script
          id="linkedin-insight"
          strategy="lazyOnload"
          dangerouslySetInnerHTML={{
            __html: `
            _linkedin_partner_id = "8130930";
            window._linkedin_data_partner_ids = window._linkedin_data_partner_ids || [];
            window._linkedin_data_partner_ids.push(_linkedin_partner_id);
          `,
          }}
        />
        <Script
          id="linkedin-init"
          strategy="lazyOnload"
          dangerouslySetInnerHTML={{
            __html: `
            (function(l) {
              if (!l){window.lintrk = function(a,b){window.lintrk.q.push([a,b])};
              window.lintrk.q=[]}
              var s = document.getElementsByTagName("script")[0];
              var b = document.createElement("script");
              b.type = "text/javascript";b.async = true;
              b.src = "https://snap.licdn.com/li.lms-analytics/insight.min.js";
              s.parentNode.insertBefore(b, s);
            })(window.lintrk);
          `,
          }}
        />
        <noscript>
          <img
            height="1"
            width="1"
            style={{ display: "none" }}
            alt=""
            src="https://px.ads.linkedin.com/collect/?pid=8130930&fmt=gif"
          />
        </noscript>
      </body>
    </html>
  );
}
