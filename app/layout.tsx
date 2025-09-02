import type React from "react"
import type { Metadata } from "next"
import { Montserrat, Open_Sans, Poppins, Playfair_Display } from "next/font/google"
import { GeistMono } from "geist/font/mono"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"
import { Suspense } from "react"
import { LoadingBar } from "@/components/loading-bar"
import { RainAnimation } from "@/components/rain-animation"
import { NotificationProvider } from "@/components/notification-provider"

const montserrat = Montserrat({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-montserrat",
  weight: ["400", "600", "700", "900"],
})

const openSans = Open_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-open-sans",
  weight: ["400", "500", "600"],
})

const poppins = Poppins({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-poppins",
  weight: ["400", "500", "600", "700"],
})

const playfairDisplay = Playfair_Display({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-playfair",
  weight: ["400", "700"],
})

export const metadata: Metadata = {
  metadataBase: new URL("https://imageurl-pro.vercel.app"),
  title: {
    default: "ImageURL Pro - Advanced Image to URL Converter | Fast & Secure",
    template: "%s | ImageURL Pro",
  },
  description:
    "Convert your images to URLs instantly with our advanced, professional image hosting service. Fast, reliable, and secure image conversion with batch upload, animated progress bars, and permanent URLs. Perfect for developers, content creators, and businesses.",
  keywords: [
    "image to url converter",
    "image hosting service",
    "batch image upload",
    "image url generator",
    "professional image hosting",
    "secure image conversion",
    "drag drop image upload",
    "permanent image urls",
    "developer tools",
    "content creator tools",
  ],
  authors: [{ name: "ImageURL Pro Team", url: "https://imageurl-pro.vercel.app" }],
  creator: "ImageURL Pro",
  publisher: "ImageURL Pro",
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
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://imageurl-pro.vercel.app",
    siteName: "ImageURL Pro",
    title: "ImageURL Pro - Advanced Image to URL Converter",
    description:
      "Convert your images to URLs instantly with our advanced, professional image hosting service. Fast, reliable, and secure image conversion.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "ImageURL Pro - Advanced Image to URL Converter",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "ImageURL Pro - Advanced Image to URL Converter",
    description: "Convert your images to URLs instantly with our advanced, professional image hosting service.",
    images: ["/og-image.png"],
    creator: "@imageurlpro",
  },
  alternates: {
    canonical: "https://imageurl-pro.vercel.app",
  },
  category: "Technology",
  classification: "Image Hosting Service",
  generator: "ImageURL Pro",
  applicationName: "ImageURL Pro",
  referrer: "origin-when-cross-origin",
  colorScheme: "light dark",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#164e63" },
    { media: "(prefers-color-scheme: dark)", color: "#164e63" },
  ],
  viewport: {
    width: "device-width",
    initialScale: 1,
    maximumScale: 5,
  },
  verification: {
    google: "your-google-verification-code",
    yandex: "your-yandex-verification-code",
    yahoo: "your-yahoo-verification-code",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebApplication",
              name: "ImageURL Pro",
              description: "Advanced image to URL converter with batch upload and animated progress tracking",
              url: "https://imageurl-pro.vercel.app",
              applicationCategory: "UtilityApplication",
              operatingSystem: "Web Browser",
              offers: {
                "@type": "Offer",
                price: "0",
                priceCurrency: "USD",
              },
              featureList: [
                "Drag & Drop Upload",
                "Batch Processing",
                "Animated Progress Bars",
                "Permanent URLs",
                "Multiple Format Support",
              ],
              screenshot: "https://imageurl-pro.vercel.app/og-image.png",
            }),
          }}
        />
        <link rel="preconnect" href="https://api.imgbb.com" />
        <link rel="dns-prefetch" href="https://api.imgbb.com" />
      </head>
      <body
        className={`font-body ${montserrat.variable} ${openSans.variable} ${poppins.variable} ${playfairDisplay.variable} ${GeistMono.variable} antialiased`}
      >
        <NotificationProvider>
          <LoadingBar />
          <RainAnimation />
          <Suspense
            fallback={
              <div className="min-h-screen bg-background flex items-center justify-center">
                <div className="animate-spin w-8 h-8 border-2 border-primary border-t-transparent rounded-full"></div>
              </div>
            }
          >
            {children}
          </Suspense>
          <Analytics />
        </NotificationProvider>
      </body>
    </html>
  )
}
