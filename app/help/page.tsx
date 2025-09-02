import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { RainAnimation } from "@/components/rain-animation"

export default function HelpPage() {
  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      <RainAnimation />
      <Header />
      <main className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl font-heading font-black text-foreground mb-8 text-balance">Help & Support</h1>

          <div className="mb-12">
            <p className="text-lg text-muted-foreground font-body leading-relaxed text-center">
              Get answers to common questions and learn how to make the most of ImageURL Pro.
            </p>
          </div>

          <div className="space-y-8">
            <div className="bg-card border border-gray-200 p-6">
              <h2 className="text-2xl font-heading font-bold text-foreground mb-4 flex items-center gap-3">
                <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"
                  />
                </svg>
                How to Upload Images
              </h2>
              <div className="space-y-4 text-muted-foreground font-body leading-relaxed">
                <p>
                  <strong>Method 1: Drag & Drop</strong>
                </p>
                <p>1. Simply drag your images from your computer directly into the upload area on the homepage.</p>
                <p>2. Watch the animated progress bars as your images are processed in real-time.</p>
                <p>3. Once complete, your image URLs will appear in the results section below.</p>

                <p>
                  <strong>Method 2: Click to Browse</strong>
                </p>
                <p>1. Click the "Choose Files" button in the upload area.</p>
                <p>2. Select one or multiple images from your computer (hold Ctrl/Cmd for multiple selection).</p>
                <p>3. Click "Open" and watch your images upload with beautiful progress animations.</p>
              </div>
            </div>

            <div className="bg-card border border-gray-200 p-6">
              <h2 className="text-2xl font-heading font-bold text-foreground mb-4 flex items-center gap-3">
                <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                  />
                </svg>
                Supported File Formats
              </h2>
              <div className="grid gap-4 md:grid-cols-2">
                <div>
                  <p className="text-muted-foreground font-body leading-relaxed mb-2">
                    <strong>Image Formats:</strong>
                  </p>
                  <ul className="text-muted-foreground font-body space-y-1">
                    <li>• JPEG (.jpg, .jpeg)</li>
                    <li>• PNG (.png)</li>
                    <li>• GIF (.gif)</li>
                    <li>• WebP (.webp)</li>
                    <li>• BMP (.bmp)</li>
                    <li>• SVG (.svg)</li>
                  </ul>
                </div>
                <div>
                  <p className="text-muted-foreground font-body leading-relaxed mb-2">
                    <strong>File Limits:</strong>
                  </p>
                  <ul className="text-muted-foreground font-body space-y-1">
                    <li>• Maximum file size: 32MB per image</li>
                    <li>• No limit on number of files</li>
                    <li>• Batch upload supported</li>
                    <li>• Simultaneous processing</li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="bg-card border border-gray-200 p-6">
              <h2 className="text-2xl font-heading font-bold text-foreground mb-4 flex items-center gap-3">
                <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1"
                  />
                </svg>
                Understanding Your URLs
              </h2>
              <div className="space-y-4 text-muted-foreground font-body leading-relaxed">
                <p>After uploading, you'll receive multiple URL formats for each image:</p>
                <div className="bg-muted/30 p-4 border border-gray-200">
                  <p>
                    <strong>Direct Image URL:</strong> Perfect for embedding in websites, emails, or applications.
                  </p>
                  <p>
                    <strong>Viewer URL:</strong> A webpage that displays your image with additional information.
                  </p>
                  <p>
                    <strong>Thumbnail URL:</strong> A smaller version of your image for previews and galleries.
                  </p>
                </div>
                <p>
                  All URLs are permanent and will work indefinitely. You can copy any URL with a single click using the
                  copy button next to each URL field.
                </p>
              </div>
            </div>

            <div className="bg-primary/5 border border-primary/20 p-6">
              <h2 className="text-2xl font-heading font-bold text-foreground mb-4">Need More Help?</h2>
              <p className="text-muted-foreground font-body leading-relaxed mb-4">
                Can't find what you're looking for? Our support team is here to help you with any questions or issues.
              </p>
              <a
                href="/contact"
                className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground font-body font-medium hover:bg-primary/90 transition-colors"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                  />
                </svg>
                Contact Support
              </a>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
