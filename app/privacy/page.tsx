import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { RainAnimation } from "@/components/rain-animation"

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      <RainAnimation />
      <Header />
      <main className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl font-heading font-black text-foreground mb-8 text-balance">Privacy Policy</h1>
          <div className="prose prose-lg max-w-none space-y-6">
            <section>
              <h2 className="text-2xl font-heading font-bold text-foreground mb-4">Information We Collect</h2>
              <p className="text-muted-foreground font-body leading-relaxed">
                We collect information you provide directly to us, such as when you upload images or contact us for
                support.
              </p>
            </section>
            <section>
              <h2 className="text-2xl font-heading font-bold text-foreground mb-4">How We Use Your Information</h2>
              <p className="text-muted-foreground font-body leading-relaxed">
                We use the information we collect to provide, maintain, and improve our services, process uploads, and
                communicate with you.
              </p>
            </section>
            <section>
              <h2 className="text-2xl font-heading font-bold text-foreground mb-4">Data Security</h2>
              <p className="text-muted-foreground font-body leading-relaxed">
                We implement appropriate security measures to protect your personal information against unauthorized
                access, alteration, disclosure, or destruction.
              </p>
            </section>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
