import type { Viewport } from "next";
import { interRootFont as inter } from "./src/lib/appFonts";
import Script from "next/script";
import "./globals.css";
import "katex/dist/katex.min.css";
import { buildSiteMetadata, viewport as customViewport } from "./metadata";
import { AuthProvider } from "./src/context/AuthContext";
import { MainLayout } from "./src/components/MainLayout";
import { StructuredData } from "./src/components/StructuredData";
import { PageViewTracker } from "./src/components/PageViewTracker";
import { AcquisitionCapture } from "./src/components/AcquisitionCapture";
import { TrafficTracker } from "./src/components/TrafficTracker";
import { AnswerOutboxFlusher } from "./src/components/AnswerOutboxFlusher";
import { InAppNavigationTracker } from "./src/components/InAppNavigationTracker";
import { DemoReadOnlyNotice } from "./src/components/DemoReadOnlyNotice";
import { AdSenseLoader } from "./src/components/AdSenseLoader";
import { CookieConsent } from "./src/components/CookieConsent";

const ADSENSE_CLIENT = process.env.NEXT_PUBLIC_ADSENSE_CLIENT_ID;
const GA_MEASUREMENT_ID = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;


// Site başlığı/açıklaması aktif sınıflardan üretiliyor (bkz. buildSiteMetadata) — sınıf eklendikçe güncel.
export const generateMetadata = buildSiteMetadata;
export const viewport: Viewport = customViewport;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // Eskiden kullanıcı hiç seçim yapmamışsa (localStorage'da 'theme' yoksa) işletim
  // sistemi/tarayıcı karanlık moddaysa site de otomatik dark açılıyordu
  // (prefers-color-scheme fallback'i) — kullanıcının 2026-09-22 isteği: site VARSAYILAN
  // olarak her zaman light açılsın, dark sadece ThemeToggle ile bilinçli seçildiğinde
  // (localStorage'a 'dark' yazıldığında) uygulansın.
  const setThemeScript = `(function(){try{const t=localStorage.getItem('theme');if(t==='dark'){document.documentElement.classList.add('dark')} else {document.documentElement.classList.remove('dark')} if(/(?:^|;\\s*)sb-[^=]+-auth-token(?:\\.\\d+)?=/.test(document.cookie)){const va=localStorage.getItem('dt-view-as');if(!va||va.indexOf('"role":"guest"')<0){document.documentElement.dataset.authPending='1'}} }catch(e){} })()`;

  return (
    <html lang="tr" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{ __html: setThemeScript }}
          suppressHydrationWarning
        />
        {ADSENSE_CLIENT && (
          <meta name="google-adsense-account" content={ADSENSE_CLIENT} />
        )}
      </head>
      <body className={`${inter.variable} font-sans antialiased`} suppressHydrationWarning>
        {ADSENSE_CLIENT && <AdSenseLoader clientId={ADSENSE_CLIENT} />}
        {GA_MEASUREMENT_ID && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
              strategy="afterInteractive"
            />
            <Script id="google-analytics" strategy="afterInteractive">
              {`
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());
                gtag('config', '${GA_MEASUREMENT_ID}');
              `}
            </Script>
          </>
        )}
        <AuthProvider>
          <PageViewTracker />
          <AcquisitionCapture />
          <TrafficTracker />
          <AnswerOutboxFlusher />
          <InAppNavigationTracker />
          <DemoReadOnlyNotice />
          <MainLayout>
            {children}
          </MainLayout>
        </AuthProvider>
        <StructuredData />
        <CookieConsent />
      </body>
    </html>
  );
}