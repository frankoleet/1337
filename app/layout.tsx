import type { Metadata, Viewport } from "next";
import "@fontsource-variable/manrope";
import "@fontsource/cormorant-garamond/400.css";
import "@fontsource/cormorant-garamond/400-italic.css";
import "@fontsource/cormorant-garamond/500.css";
import "@fontsource/lora/400.css";
import "@fontsource/lora/500.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { PageTransition } from "@/components/PageTransition";
import { SITE } from "@/data/artworks";
import "./globals.css";
import "./gallery.css";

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
    default: "Artbufin — цифровая иллюстрация и живопись на холсте",
    template: "%s | Artbufin",
  },
  description:
    "Персональная галерея Artbufin: цифровые иллюстрации на заказ и оригинальные картины маслом на холсте.",
  openGraph: {
    type: "website",
    locale: "ru_RU",
    siteName: "Artbufin",
    title: "Artbufin — цифровая иллюстрация и живопись на холсте",
    description:
      "Цифровые иллюстрации на заказ и авторские картины маслом на холсте.",
    images: [
      {
        url: "/portfolio/pw-256-1.jpg",
        width: 2000,
        height: 2000,
        alt: "Тень в руках — цифровая иллюстрация Artbufin",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Artbufin — цифровая иллюстрация и живопись на холсте",
    description:
      "Цифровые иллюстрации на заказ и авторские картины маслом на холсте.",
    images: ["/portfolio/pw-256-1.jpg"],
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
        <PageTransition>{children}</PageTransition>
        <Footer />
      </body>
    </html>
  );
}
