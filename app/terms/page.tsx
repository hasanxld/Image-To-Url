import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { RainAnimation } from "@/components/rain-animation"

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      <RainAnimation />
      <Header />
      <main className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl font-heading font-black text-foreground mb-8 text-balance">Terms of Service</h1>
          <div className="prose prose-lg max-w-none space-y-6">
            <section>
              <h2 className="text-2xl font-heading font-bold text-foreground mb-4">1. Acceptance of Terms</h2>
              <p className="text-muted-foreground font-body leading-relaxed">
                By using ImageURL Pro, you agree to be bound by these Terms of Service and all applicable laws and
                regulations.
              </p>
            </section>
            <section>
              <h2 className="text-2xl font-heading font-bold text-foreground mb-4">2. Use License</h2>
              <p className="text-muted-foreground font-body leading-relaxed">
                Permission is granted to temporarily use ImageURL Pro for personal and commercial purposes. This license
                shall automatically terminate if you violate any of these restrictions.
              </p>
            </section>
            <section>
              <h2 className="text-2xl font-heading font-bold text-foreground mb-4">3. Content Guidelines</h2>
              <p className="text-muted-foreground font-body leading-relaxed">
                Users are responsible for ensuring their uploaded content complies with applicable laws and does not
                infringe on third-party rights.
              </p>
            </section>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
