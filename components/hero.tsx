"use client"

import { Button } from "@/components/ui/button"

export function Hero() {
  const scrollToUpload = () => {
    document.getElementById("upload-section")?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <section className="container mx-auto px-4 py-20 text-center">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-6xl md:text-7xl font-heading font-black text-foreground mb-6 text-balance">
          Convert Images to URLs
          <span className="block text-primary">Instantly</span>
        </h1>
        <p className="text-xl md:text-2xl text-muted-foreground font-body leading-relaxed mb-8 max-w-2xl mx-auto text-pretty">
          The most advanced image to URL converter with beautiful animations, batch processing, and lightning-fast
          uploads.
        </p>
        <Button
          onClick={scrollToUpload}
          size="lg"
          className="text-lg font-body font-medium px-8 py-4 bg-primary hover:bg-primary/90 text-primary-foreground"
        >
          Start Converting Now
        </Button>
      </div>
    </section>
  )
}
