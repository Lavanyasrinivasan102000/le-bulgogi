import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  metadataBase: new URL("https://lebulgogi.com"),
  title: {
    default: "Le Bulgogi — Authentic Korean Cuisine",
    template: "%s | Le Bulgogi",
  },
  description:
    "Le Bulgogi is an authentic Korean restaurant serving traditional BBQ, braised short ribs, and house-made kimchi with the warmth of Korean hospitality.",
  keywords: [
    "Korean restaurant",
    "authentic Korean BBQ",
    "bulgogi",
    "galbi",
    "Korean cuisine",
    "table BBQ",
    "bibimbap",
    "kimchi",
  ],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://lebulgogi.com",
    siteName: "Le Bulgogi",
    title: "Le Bulgogi — Authentic Korean Cuisine",
    description:
      "Authentic Korean flavors crafted with tradition, served with warmth. Dine with us for an unforgettable experience.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Le Bulgogi — Authentic Korean Cuisine",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Le Bulgogi — Authentic Korean Cuisine",
    description:
      "Authentic Korean flavors crafted with tradition, served with warmth.",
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
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
      </head>
      <body className="bg-[#0D0608] text-[#EDE0C4] antialiased">
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
