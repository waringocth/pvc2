import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";
import { COMPANY_INFO } from "@/lib/constants";
import { Navbar, Footer } from "@/components/layout";
import WhatsAppButton from "@/components/ui/WhatsAppButton";

const GTM_ID = "GTM-K5HX6FHS";

export const metadata: Metadata = {
  title: {
    default: `${COMPANY_INFO.name} | PVC Pencere & Doğrama`,
    template: `%s | ${COMPANY_INFO.name}`,
  },
  description: COMPANY_INFO.description,
  keywords: [
    "PVC pencere",
    "PVC kapı",
    "alüminyum doğrama",
    "cam balkon",
    "sineklik",
    "pencere değişimi",
    "doğrama firması",
    COMPANY_INFO.name,
  ],
  authors: [{ name: COMPANY_INFO.name }],
  creator: COMPANY_INFO.name,
  openGraph: {
    type: "website",
    locale: "tr_TR",
    siteName: COMPANY_INFO.name,
    title: `${COMPANY_INFO.name} | PVC Pencere & Doğrama`,
    description: COMPANY_INFO.description,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-video-preview": -1,
      "max-snippet": -1,
    },
  },
  icons: {
    icon: "/window.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr">
      <body>
        <Script
          id="gtm-script"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
            (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
            new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
            j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
            'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
            })(window,document,'script','dataLayer',${JSON.stringify(GTM_ID)});
            `,
          }}
        />
        <noscript>
          <iframe src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`}
          height="0" width="0" style={{ display: 'none', visibility: 'hidden' }}></iframe>
        </noscript>
        {/* Navigation */}
        <Navbar />

        {/* Page Content */}
        {children}

        {/* Footer */}
        <Footer />

        {/* WhatsApp floating button — outside Suspense, always rendered */}
        <WhatsAppButton />
      </body>
    </html>
  );
}
