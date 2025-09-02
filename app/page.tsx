import { Header } from "@/components/header"
import { Hero } from "@/components/hero"
import { UploadSection } from "@/components/upload-section"
import { Features } from "@/components/features"
import { Footer } from "@/components/footer"
import { RainAnimation } from "@/components/rain-animation"
import { ErrorBoundary } from "@/components/error-boundary"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "ImageURL Pro - Convert Images to URLs Instantly | Free Image Hosting",
  description:
    "Upload and convert your images to permanent URLs instantly. Drag & drop interface, batch processing, animated progress bars. Perfect for developers, bloggers, and content creators.",
  keywords: "free image hosting, image to url, drag drop upload, batch image processing, permanent image urls",
  openGraph: {
    title: "ImageURL Pro - Convert Images to URLs Instantly",
    description: "Upload and convert your images to permanent URLs instantly with our advanced image hosting service.",
    url: "https://imageurl-pro.vercel.app",
  },
}

export default function HomePage() {
  return (
    <ErrorBoundary>
      <div className="min-h-screen bg-background relative overflow-hidden">
        <RainAnimation />
        <Header />
        <main>
          <Hero />
          <UploadSection />
          <Features />
        </main>
        <Footer />
      </div>
    </ErrorBoundary>
  )
}
