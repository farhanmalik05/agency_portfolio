import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-geist-sans",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
  display: "swap",
});
import { ThemeProvider } from "@/components/providers/ThemeProvider";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ScrollProgress from "@/components/ui/ScrollProgress";
import BackToTop from "@/components/ui/BackToTop";

export const metadata: Metadata = {
  title: {
    default: "Alex Rivera — Shopify & UI/UX Designer",
    template: "%s | Alex Rivera Design",
  },
  description:
    "Premium Shopify store design, UI/UX design, graphic design, and product video ads. Helping brands convert visitors into loyal customers.",
  keywords: [
    "Shopify designer",
    "UI/UX designer",
    "graphic designer",
    "product video ads",
    "e-commerce design",
    "brand identity",
  ],
  authors: [{ name: "Alex Rivera" }],
  creator: "Alex Rivera",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://alexrivera.design",
    siteName: "Alex Rivera Design",
    title: "Alex Rivera — Shopify & UI/UX Designer",
    description:
      "Premium Shopify store design, UI/UX design, graphic design, and product video ads.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Alex Rivera Design Portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Alex Rivera — Shopify & UI/UX Designer",
    description:
      "Premium Shopify store design, UI/UX design, graphic design, and product video ads.",
    images: ["/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${inter.variable} ${jetbrainsMono.variable} antialiased`}
      >
        <ThemeProvider>
          <ScrollProgress />
          <Navbar />
          <main className="min-h-screen">{children}</main>
          <Footer />
          <BackToTop />
        </ThemeProvider>
      </body>
    </html>
  );
}
