import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { RainAnimation } from "@/components/rain-animation"

export default function FeaturesPage() {
  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      <RainAnimation />
      <Header />
      <main className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl font-heading font-black text-foreground mb-8 text-balance">Powerful Features</h1>

          <div className="mb-12">
            <p className="text-lg text-muted-foreground font-body leading-relaxed text-center max-w-2xl mx-auto">
              Discover the advanced capabilities that make ImageURL Pro the preferred choice for professionals
              worldwide.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2">
            <div className="bg-card p-8 border border-gray-200 group hover:border-primary/50 transition-colors">
              <div className="w-12 h-12 bg-primary/10 text-primary mb-4 flex items-center justify-center group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"
                  />
                </svg>
              </div>
              <h3 className="text-xl font-heading font-bold text-foreground mb-4">Drag & Drop Upload</h3>
              <p className="text-muted-foreground font-body leading-relaxed mb-4">
                Simply drag your images into our upload area or click to browse. Support for multiple file formats and
                batch uploads with real-time progress tracking.
              </p>
              <ul className="text-sm text-muted-foreground font-body space-y-1">
                <li>• Support for JPG, PNG, GIF, WebP, BMP, SVG</li>
                <li>• Maximum file size: 32MB per image</li>
                <li>• Unlimited batch uploads</li>
              </ul>
            </div>

            <div className="bg-card p-8 border border-gray-200 group hover:border-primary/50 transition-colors">
              <div className="w-12 h-12 bg-primary/10 text-primary mb-4 flex items-center justify-center group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
                  />
                </svg>
              </div>
              <h3 className="text-xl font-heading font-bold text-foreground mb-4">Animated Progress Bars</h3>
              <p className="text-muted-foreground font-body leading-relaxed mb-4">
                Watch your uploads progress with beautiful, smooth animations that keep you informed every step of the
                way with real-time percentage updates.
              </p>
              <ul className="text-sm text-muted-foreground font-body space-y-1">
                <li>• Real-time progress tracking (0-100%)</li>
                <li>• Individual file progress indicators</li>
                <li>• Smooth animated transitions</li>
              </ul>
            </div>

            <div className="bg-card p-8 border border-gray-200 group hover:border-primary/50 transition-colors">
              <div className="w-12 h-12 bg-primary/10 text-primary mb-4 flex items-center justify-center group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1"
                  />
                </svg>
              </div>
              <h3 className="text-xl font-heading font-bold text-foreground mb-4">Instant URL Generation</h3>
              <p className="text-muted-foreground font-body leading-relaxed mb-4">
                Get permanent, shareable URLs for your images instantly. Perfect for websites, social media, and
                applications with multiple URL formats.
              </p>
              <ul className="text-sm text-muted-foreground font-body space-y-1">
                <li>• Direct image URLs</li>
                <li>• Viewer page URLs</li>
                <li>• Thumbnail URLs</li>
              </ul>
            </div>

            <div className="bg-card p-8 border border-gray-200 group hover:border-primary/50 transition-colors">
              <div className="w-12 h-12 bg-primary/10 text-primary mb-4 flex items-center justify-center group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                  />
                </svg>
              </div>
              <h3 className="text-xl font-heading font-bold text-foreground mb-4">Batch Processing</h3>
              <p className="text-muted-foreground font-body leading-relaxed mb-4">
                Upload multiple images at once and process them simultaneously with individual progress tracking and
                organized results display.
              </p>
              <ul className="text-sm text-muted-foreground font-body space-y-1">
                <li>• Simultaneous multi-file processing</li>
                <li>• Organized results grid</li>
                <li>• One-click copy functionality</li>
              </ul>
            </div>
          </div>

          <div className="mt-16 bg-muted/30 border border-gray-200 p-8">
            <h2 className="text-2xl font-heading font-bold text-foreground mb-4 text-center">
              Powered by Advanced API Integration
            </h2>
            <p className="text-center text-muted-foreground font-body leading-relaxed mb-6">
              Built on top of reliable image hosting infrastructure with enterprise-grade performance and security.
            </p>
            <div className="grid gap-4 md:grid-cols-3 text-center">
              <div>
                <div className="text-2xl font-heading font-black text-primary mb-1">99.9%</div>
                <div className="text-sm font-body text-muted-foreground">API Uptime</div>
              </div>
              <div>
                <div className="text-2xl font-heading font-black text-primary mb-1">&lt;2s</div>
                <div className="text-sm font-body text-muted-foreground">Average Response</div>
              </div>
              <div>
                <div className="text-2xl font-heading font-black text-primary mb-1">SSL</div>
                <div className="text-sm font-body text-muted-foreground">Encrypted Transfer</div>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
