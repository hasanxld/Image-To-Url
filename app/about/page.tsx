import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { RainAnimation } from "@/components/rain-animation"

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      <RainAnimation />
      <Header />
      <main className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl font-heading font-black text-foreground mb-8 text-balance">About ImageURL Pro</h1>

          <div className="grid gap-12 lg:grid-cols-2 items-center mb-12">
            <div>
              <p className="text-lg text-muted-foreground font-body leading-relaxed mb-6">
                ImageURL Pro is the most advanced image to URL conversion platform, designed for professionals,
                developers, and content creators who demand reliability and speed.
              </p>
              <p className="text-lg text-muted-foreground font-body leading-relaxed mb-6">
                Our cutting-edge technology ensures your images are processed quickly and securely, providing you with
                instant, permanent URLs that you can use anywhere on the web.
              </p>
              <p className="text-lg text-muted-foreground font-body leading-relaxed">
                With features like batch uploading, animated progress tracking, and a beautiful user interface, we've
                reimagined what an image hosting service should be.
              </p>
            </div>

            <div className="bg-card border border-gray-200 p-8 text-center">
              <div className="w-20 h-20 bg-primary/10 text-primary mx-auto mb-4 flex items-center justify-center">
                <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="text-2xl font-heading font-bold text-foreground mb-2">Lightning Fast</h3>
              <p className="text-muted-foreground font-body">Process thousands of images in seconds</p>
            </div>
          </div>

          <div className="grid gap-6 md:grid-cols-3 mb-12">
            <div className="text-center bg-muted/30 p-6 border border-gray-200">
              <div className="text-3xl font-heading font-black text-primary mb-2">99.9%</div>
              <div className="text-sm font-body text-muted-foreground">Uptime Guarantee</div>
            </div>
            <div className="text-center bg-muted/30 p-6 border border-gray-200">
              <div className="text-3xl font-heading font-black text-primary mb-2">1M+</div>
              <div className="text-sm font-body text-muted-foreground">Images Processed</div>
            </div>
            <div className="text-center bg-muted/30 p-6 border border-gray-200">
              <div className="text-3xl font-heading font-black text-primary mb-2">32MB</div>
              <div className="text-sm font-body text-muted-foreground">Max File Size</div>
            </div>
          </div>

          <div className="bg-primary/5 border border-primary/20 p-8">
            <h2 className="text-2xl font-heading font-bold text-foreground mb-4">Our Mission</h2>
            <p className="text-lg text-muted-foreground font-body leading-relaxed">
              To provide developers, content creators, and businesses with the most reliable, fast, and user-friendly
              image hosting solution. We believe that converting images to URLs should be effortless, secure, and
              lightning-fast, enabling you to focus on what matters most - creating amazing content.
            </p>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
