import type { Metadata, Viewport } from "next";
import "@fontsource-variable/manrope";
import "@fontsource/cormorant-garamond/400.css";
import "@fontsource/cormorant-garamond/400-italic.css";
import "@fontsource/cormorant-garamond/500.css";
import "@fontsource/lora/400.css";
import "@fontsource/lora/500.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { SITE } from "@/data/artworks";
import "./globals.css";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || SITE.defaultSiteUrl;

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#F6F2EB" },
    { media: "(prefers-color-scheme: dark)", color: "#171411" },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "16x16 32x32 48x48" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-192x192.png", sizes: "192x192", type: "image/png" },
      { url: "/favicon.svg", sizes: "any", type: "image/svg+xml" },
    ],
    apple: { url: "/apple-touch-icon.png", sizes: "180x180" },
  },
  title: {
    default: "Artbufin — живопись на холсте и цифровая иллюстрация",
    template: "%s | Artbufin",
  },
  description:
    "Персональная галерея Artbufin: оригинальные картины маслом на холсте и цифровые иллюстрации на заказ.",
  openGraph: {
    type: "website",
    locale: "ru_RU",
    siteName: "Artbufin",
    title: "Artbufin — живопись на холсте и цифровая иллюстрация",
    description:
      "Авторские картины маслом на холсте и цифровые иллюстрации на заказ.",
    images: [
      {
        url: "/img/pic5.jpg",
        width: 806,
        height: 931,
        alt: "Ветры Востока — картина Artbufin",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Artbufin — живопись на холсте и цифровая иллюстрация",
    description:
      "Авторские картины маслом на холсте и цифровые иллюстрации на заказ.",
    images: ["/img/pic5.jpg"],
  },
};

const initialThemeScript = `try {
  if (localStorage.getItem("artbufin-theme") === "dark") {
    document.documentElement.dataset.theme = "dark";
  }
} catch {}`;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ru" data-theme="light" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: initialThemeScript }} />
      </head>
      <body id="top">
        <a className="skip-link" href="#main">
          Перейти к содержанию
        </a>
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
