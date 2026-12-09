import type { Metadata, Viewport } from "next";
import { Martian_Mono, Schibsted_Grotesk } from "next/font/google";
import { LanguageProvider } from "@/components/LanguageProvider";
import { dict } from "@/lib/content";
import { site } from "@/lib/data";
import { personJsonLd } from "@/lib/seo";
import "./globals.css";

const display = Schibsted_Grotesk({ subsets: ["latin"], weight: ["400", "500", "700", "900"], variable: "--font-display" });
const mono = Martian_Mono({ subsets: ["latin"], weight: "variable", axes: ["wdth"], variable: "--font-mono" });

const { title, description } = dict.en.meta;

// Runs before first paint: a saved Indonesian preference sets <html lang> and hides
// the page until LanguageProvider has rendered Indonesian
const LANG_BOOT = `try{if(localStorage.getItem("lang")==="id"){var d=document.documentElement;d.lang="id";d.classList.add("lang-pending")}}catch(e){}`;

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: title, template: "%s · Muhamad Ramdhani" },
  description,
  applicationName: "Muhamad Ramdhani",
  authors: [{ name: "Muhamad Ramdhani", url: site.url }],
  creator: "Muhamad Ramdhani",
  keywords: ["Muhamad Ramdhani", "Full-Stack Developer", "Next.js", "Fastify", "Laravel", "TypeScript", "Portfolio"],
  alternates: { canonical: "/" },
  openGraph: { type: "website", url: site.url, siteName: "Muhamad Ramdhani", title, description, locale: "en_US" },
  twitter: { card: "summary_large_image", title, description },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large" } },
};

export const viewport: Viewport = { themeColor: "#0f1114", colorScheme: "dark" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${mono.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: LANG_BOOT }} />
      </head>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd()) }} />
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
