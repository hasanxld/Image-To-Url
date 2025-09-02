import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { RainAnimation } from "@/components/rain-animation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      <RainAnimation />
      <Header />
      <main className="container mx-auto px-4 py-16">
        <div className="max-w-2xl mx-auto">
          <h1 className="text-4xl font-heading font-black text-foreground mb-8 text-balance">Contact Us</h1>
          <form className="space-y-6">
            <div>
              <label htmlFor="name" className="block text-sm font-body font-medium text-foreground mb-2">
                Name
              </label>
              <Input id="name" type="text" placeholder="Your name" />
            </div>
            <div>
              <label htmlFor="email" className="block text-sm font-body font-medium text-foreground mb-2">
                Email
              </label>
              <Input id="email" type="email" placeholder="your@email.com" />
            </div>
            <div>
              <label htmlFor="message" className="block text-sm font-body font-medium text-foreground mb-2">
                Message
              </label>
              <Textarea id="message" placeholder="How can we help you?" rows={5} />
            </div>
            <Button type="submit" className="w-full font-body font-medium">
              Send Message
            </Button>
          </form>
        </div>
      </main>
      <Footer />
    </div>
  )
}
