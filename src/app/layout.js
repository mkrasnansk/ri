import "@/styles/scss/style.scss";
import ScrollbarProgressModule from "./../components/layout/ScrollbarProgressModule";
import "./globals.css";

import "@/styles/css/plugins/bootstrap-grid.css";
import "@/styles/css/plugins/magnific-popup.css";
import "@/styles/css/plugins/swiper.min.css";

import { register } from "swiper/element/bundle";
// register Swiper custom elements
register();

import CookieConsent from "@/components/CookiesConsent";
import { Sora } from "next/font/google";
import Head from "next/head";
import Script from "next/script";

const sora = Sora({
  subsets: ["latin"],
  weight: ["400", "700"],
  // premenna, ak ju chcete použiť v CSS:
  variable: "--font-sora",
});

export const metadata = {
  title: {
    default: "MODERNYDOM.COM",
    template: "%s – MODERNYDOM.COM", // stránka si môže doplniť vlastný prefix
  },
  description:
    "Staviame moderné a zdravé DREVOdomy pre rodiny, ktoré chcú kvalitné bývanie bez stresu.",
  keywords: [
    "moderný dom",
    "drevodom",
    "stavba domu",
    "zdravé bývanie",
    "rodinný dom",
  ],
  authors: [{ name: "MODERNYDOM.COM" }],
  creator: "MODERNYDOM.COM",
  publisher: "MODERNYDOM.COM",

  openGraph: {
    title: "MODERNYDOM.COM",
    description:
      "Pomáhame rodinám získať vysnívané bývanie v moderných a zdravých DREVOdomoch.",
    url: "https://www.modernydom.com",
    siteName: "MODERNYDOM.COM",
    type: "website",
    locale: "sk_SK",

    images: [
      {
        url: "https://www.modernydom.com/formeta.png",
        width: 1200,
        height: 630,
        alt: "Moderný dom",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "MODERNYDOM.COM",
    description:
      "Staviame moderné a zdravé DREVOdomy pre kvalitné a pokojné bývanie.",
    creator: "@modernydom", // ak máš Twitter/X
  },

  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
  },

  metadataBase: new URL("https://www.modernydom.com"),
};
export default function RootLayout({ children }) {
  return (
    <html lang="sk">
      <Head>
        <link rel="dns-prefetch" href="https://fonts.googleapis.com" />
        <link rel="preload" as="image" href="/img/visual/1.jpg" />
        <link
          rel="preconnect"
          href="https://fonts.googleapis.com"
          crossOrigin=""
        />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin=""
        />

        <link
          rel="preload"
          as="style"
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;700&display=swap"
        />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;700&display=swap"
          media="print"
          onLoad="this.media='all'"
        />
        <link
          rel="preload"
          href="/_next/static/css/d880c6ac173122eb.css"
          as="style"
          onLoad="this.rel='stylesheet'"
        />
        <noscript>
          <link
            rel="stylesheet"
            href="/_next/static/css/d880c6ac173122eb.css"
          />
        </noscript>

        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
      </Head>
      <body className={sora.className}>
        <div className="mil-wrapper">
          {/* <Header layout={"default"} />
          <div id="content"> */}
          {children}
          {/* <Footer layout={"default"} />
          </div> */}

          <ScrollbarProgressModule />
          <CookieConsent />
        </div>
        <Script
          id="structured-data"
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebSite",
              url: "https://www.modernydom.com/",
              name: "MODERNYDOM.COM",
              potentialAction: {
                "@type": "SearchAction",
                target:
                  "https://www.modernydom.com/search?q={search_term_string}",
                "query-input": "required name=search_term_string",
              },
              hasPart: [
                {
                  "@type": "WebPage",
                  url: "https://www.modernydom.com/about",
                  name: "O nás",
                },
                {
                  "@type": "WebPage",
                  url: "https://www.modernydom.com/blog",
                  name: "Blog",
                },
                {
                  "@type": "WebPage",
                  url: "https://www.modernydom.com/calculator",
                  name: "Kalkulačka",
                },
                {
                  "@type": "WebPage",
                  url: "https://www.modernydom.com/catalog",
                  name: "Katalóg",
                },
                {
                  "@type": "WebPage",
                  url: "https://www.modernydom.com/contact",
                  name: "Kontakt",
                },
                {
                  "@type": "WebPage",
                  url: "https://www.modernydom.com/faq",
                  name: "Často kladené otázky",
                },
                {
                  "@type": "WebPage",
                  url: "https://www.modernydom.com/news",
                  name: "Novinky",
                },
                {
                  "@type": "WebPage",
                  url: "https://www.modernydom.com/projects",
                  name: "Projekty",
                },
                {
                  "@type": "WebPage",
                  url: "https://www.modernydom.com/services",
                  name: "Služby",
                },
                {
                  "@type": "WebPage",
                  url: "https://www.modernydom.com/team",
                  name: "Tím",
                },
                {
                  "@type": "WebPage",
                  url: "https://www.modernydom.com/terms",
                  name: "Podmienky",
                },
              ],
            }),
          }}
        />
      </body>
    </html>
  );
}
