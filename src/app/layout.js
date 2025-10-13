import "@/styles/scss/style.scss";
import ScrollbarProgressModule from "./../components/layout/ScrollbarProgressModule";
import "./globals.css";

import "@/styles/css/plugins/bootstrap-grid.css";
import "@/styles/css/plugins/magnific-popup.css";
import "@/styles/css/plugins/swiper.min.css";

import { register } from "swiper/element/bundle";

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
    "Život v dome",
    "zivot v dome",
    "moderný dom",
    "drevodom",
    "stavba domu",
    "zdravé bývanie",
    "rodinný dom",
    "drevodom cena",
    "ekologický dom",
    "montovaný dom",
    "pasívny dom",
    "nízkoenergetický dom",
    "projekt domu",
    "cenová kalkulačka",
    "katalóg domov",
    "cena zakladovej dosky",
    "cena montovaného domu",
    "zakladová doska",
    "dom na kľúč",
    "dom na kluc",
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
        <meta
          property="og:see_also"
          content="https://www.instagram.com/zivot_v_dome"
        />
        <link rel="preload" as="image" href="/img/visual/1.jpg" />
        <link rel="preload" as="image" href="/img/visual/2.jpg" />
        <link rel="preload" as="image" href="/img/visual/3.jpg" />
        <link rel="preload" as="image" href="/img/visual/5.jpg" />
        <link rel="preload" as="image" href="/img/visual/10.jpg" />
        <link rel="preload" as="image" href="/img/visual/12.jpg" />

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
      </Head>
      <body className={sora.className}>
        <div className="mil-wrapper">
          {children}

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
