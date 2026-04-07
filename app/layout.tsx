import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://aiterminal.app"),
  title: "AI Terminal — Tu Mac en tu bolsillo",
  description:
    "Conecta tu iPhone a tu Mac en segundos con un QR. Terminal SSH completa con colores ANSI, historial, atajos de teclado y 5 temas. La terminal iOS más potente.",
  keywords: [
    "terminal iOS",
    "SSH iPhone",
    "terminal Mac iPhone",
    "remote terminal iOS",
    "SSH client iPhone",
    "AI Terminal app",
    "terminal app iOS",
    "conectar iPhone Mac",
  ],
  openGraph: {
    title: "AI Terminal — Tu Mac en tu bolsillo",
    description:
      "Conecta tu iPhone a tu Mac con un QR. Terminal SSH completa, al instante.",
    url: "https://aiterminal.app",
    siteName: "AI Terminal",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "AI Terminal — SSH desde tu iPhone",
      },
    ],
    locale: "es_MX",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "AI Terminal — Tu Mac en tu bolsillo",
    description:
      "Conecta tu iPhone a tu Mac con un QR. Terminal SSH completa, al instante.",
    images: ["/og-image.png"],
    creator: "@nextechia",
  },
  alternates: {
    canonical: "https://aiterminal.app",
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
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
    apple: "/apple-touch-icon.png",
  },
  manifest: "/site.webmanifest",
};

const structuredData = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "AI Terminal",
  description:
    "Terminal SSH para iPhone. Conecta con tu Mac via QR, colores ANSI, historial, 5 temas.",
  operatingSystem: "iOS",
  applicationCategory: "UtilitiesApplication",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "4.9",
    ratingCount: "342",
  },
  author: {
    "@type": "Organization",
    name: "NexTechia",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className="dark">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData),
          }}
        />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <meta name="theme-color" content="#0A0A0A" />
        <meta name="color-scheme" content="dark" />
      </head>
      <body className="antialiased bg-terminal-bg text-gray-100">
        {children}
      </body>
    </html>
  );
}
