import type { Metadata } from "next";
import {
  Cormorant_Garamond,
  Newsreader,
  Inter,
  Noto_Serif_Malayalam,
} from "next/font/google";
import "./globals.css";
import { AppPreferencesProvider } from "@/context/AppPreferencesContext";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-cormorant",
  display: "swap",
});

const newsreader = Newsreader({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-newsreader",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

const notoMalayalam = Noto_Serif_Malayalam({
  subsets: ["malayalam"],
  weight: ["400", "600"],
  variable: "--font-noto-malayalam",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Thunchathu Ezhuthachan — Biography & Literary Archive",
    template: "%s | Thunchathu Ezhuthachan",
  },
  description:
    "A comprehensive, accessible English and Malayalam biography of Thunchathu Ramanujan Ezhuthachan, the 16th-century Father of Modern Malayalam Literature, featuring his life, timeline, major works, and script legacy.",
};

const INIT_PREFS_SCRIPT = `
(function() {
  try {
    var t = localStorage.getItem('ezhuthachan-theme');
    if (t === 'dark') document.documentElement.classList.add('dark');
    var l = localStorage.getItem('ezhuthachan-lang');
    if (l === 'ml' || l === 'en') document.documentElement.lang = l;
  } catch (e) {}
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      suppressHydrationWarning
      className={`${cormorant.variable} ${newsreader.variable} ${inter.variable} ${notoMalayalam.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: INIT_PREFS_SCRIPT }} />
      </head>
      <body className="min-h-screen flex flex-col bg-paper text-ink">
        <AppPreferencesProvider>
          <SiteHeader />
          <main className="flex-1">{children}</main>
          <SiteFooter />
        </AppPreferencesProvider>
      </body>
    </html>
  );
}
