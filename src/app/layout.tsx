import type { Metadata, Viewport } from "next";
import { SmoothScrollProvider } from "@/components/common/SmoothScrollProvider";
import "./globals.css";

export const viewport: Viewport = {
  themeColor: "#000000",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  metadataBase: new URL("https://lezarafitness.com"),
  title: {
    default: "LE ZARA FITNESS — Move Better. Feel Stronger. | Kapadvanj, Gujarat",
    template: "%s | LE ZARA FITNESS",
  },
  description:
    "An established, world-class fitness club in Kapadvanj, Gujarat. Purposeful movement, precision equipment, certified personal coaches, and an inspiring wellness community.",
  keywords: [
    "LE ZARA FITNESS",
    "Le Zara Fitness Kapadvanj",
    "Gym in Kapadvanj",
    "Fitness club Kapadvanj Gujarat",
    "Strength training Kapadvanj",
    "Personal training Kapadvanj",
    "Best gym in Kapadvanj",
  ],
  authors: [{ name: "LE ZARA FITNESS" }],
  creator: "LE ZARA FITNESS",
  publisher: "LE ZARA FITNESS",
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon.png", type: "image/png", sizes: "512x512" },
    ],
    apple: [
      { url: "/apple-icon.png", sizes: "180x180", type: "image/png" },
    ],
  },
  formatDetection: {
    email: false,
    address: true,
    telephone: true,
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://lezarafitness.com",
    siteName: "LE ZARA FITNESS",
    title: "LE ZARA FITNESS — Move Better. Feel Stronger.",
    description:
      "A welcoming space to build strength, discover your potential, and create a healthier lifestyle. Kapadvanj, Gujarat.",
    images: [
      {
        url: "/images/hero/hero-poster.jpg",
        width: 1920,
        height: 1080,
        alt: "LE ZARA FITNESS — Kapadvanj Gujarat",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "LE ZARA FITNESS — Move Better. Feel Stronger.",
    description: "Kapadvanj, Gujarat. World-class fitness experience.",
    images: ["/images/hero/hero-poster.jpg"],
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
  alternates: {
    canonical: "https://lezarafitness.com",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "ExerciseGym",
    "name": "LE ZARA FITNESS",
    "image": "https://lezarafitness.com/images/hero/hero-poster.jpg",
    "description":
      "Premium fitness club offering strength, conditioning, and personal coaching in Kapadvanj, Gujarat.",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "AK Plaza, Kapadvanj - Modasa Road, Dholi Kui",
      "addressLocality": "Kapadvanj",
      "addressRegion": "Gujarat",
      "postalCode": "387620",
      "addressCountry": "IN",
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": "23.0167",
      "longitude": "73.0700",
    },
    "url": "https://lezarafitness.com",
    "telephone": "+919825012345",
    "aggregateRating": {
      "@type": "AggregateRating",
      "ratingValue": "4.5",
      "reviewCount": "80",
    },
    "openingHoursSpecification": [
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
        "opens": "05:00",
        "closes": "09:00",
      },
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
        "opens": "17:00",
        "closes": "21:00",
      },
    ],
    "priceRange": "$$",
  };

  return (
    <html lang="en" className="h-full">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;900&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </head>
      <body className="min-h-full flex flex-col bg-black text-white antialiased selection:bg-white selection:text-black">
        <SmoothScrollProvider>{children}</SmoothScrollProvider>
      </body>
    </html>
  );
}
