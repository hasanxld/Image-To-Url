"use client"

import Link from "next/link"
import { useState, useEffect } from "react"

export function Footer() {
  const [animatedElements, setAnimatedElements] = useState<number[]>([])
  const [floatingElements, setFloatingElements] = useState<number[]>([])

  useEffect(() => {
    const interval = setInterval(() => {
      setAnimatedElements((prev) => {
        const newElement = Math.floor(Math.random() * 6)
        return prev.includes(newElement) ? prev : [...prev.slice(-2), newElement]
      })
    }, 2000)

    const floatingInterval = setInterval(() => {
      setFloatingElements([Math.floor(Math.random() * 3)])
    }, 3000)

    return () => {
      clearInterval(interval)
      clearInterval(floatingInterval)
    }
  }, [])

  const footerLinks = [
    {
      title: "Product",
      links: [
        { href: "/features", label: "Features" },
        { href: "/help", label: "Help & Support" },
        { href: "/about", label: "About Us" },
      ],
    },
    {
      title: "Company",
      links: [
        { href: "/contact", label: "Contact" },
        { href: "/terms", label: "Terms of Service" },
        { href: "/privacy", label: "Privacy Policy" },
      ],
    },
    {
      title: "Resources",
      links: [
        { href: "#", label: "API Documentation" },
        { href: "#", label: "Developer Guide" },
        { href: "#", label: "Status Page" },
      ],
    },
  ]

  const socialLinks = [
    {
      href: "https://facebook.com/SWEETxHASAN",
      label: "Facebook",
      icon: (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
        </svg>
      ),
    },
    {
      href: "https://wa.me/8801744298642",
      label: "WhatsApp",
      icon: (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.488" />
        </svg>
      ),
    },
    {
      href: "mailto:kinghasanbd1@gmail.com",
      label: "Email",
      icon: (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M24 5.457v13.909c0 .904-.732 1.636-1.636 1.636h-3.819V11.73L12 16.64l-6.545-4.91v9.273H1.636A1.636 1.636 0 0 1 0 19.366V5.457c0-.904.732-1.636 1.636-1.636h3.819l6.545 4.91 6.545-4.91h3.819A1.636 1.636 0 0 1 24 5.457z" />
        </svg>
      ),
    },
  ]

  return (
    <>
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-accent/5 to-secondary/5 animate-gradient-x"></div>

        <footer className="relative bg-gradient-to-br from-muted/80 via-background/90 to-muted/80 backdrop-blur-sm border-t border-border/50">
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            {[...Array(20)].map((_, i) => (
              <div
                key={i}
                className={`absolute w-2 h-2 bg-primary/20 rounded-full animate-float ${
                  floatingElements.includes(i % 3) ? "animate-pulse" : ""
                }`}
                style={{
                  left: `${Math.random() * 100}%`,
                  top: `${Math.random() * 100}%`,
                  animationDelay: `${Math.random() * 5}s`,
                  animationDuration: `${3 + Math.random() * 4}s`,
                }}
              />
            ))}
          </div>

          <div className="container mx-auto px-4 py-16 relative z-10">
            <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-5">
              {/* Brand Section */}
              <div className="lg:col-span-2">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 bg-gradient-to-br from-primary to-accent text-primary-foreground flex items-center justify-center rounded-xl shadow-lg">
                    <svg className="w-7 h-7" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M4 4h7l2 2h7a2 2 0 012 2v8a2 2 0 01-2 2H4a2 2 0 01-2-2V6a2 2 0 012-2z" />
                      <path d="M8 12l2 2 4-4" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-2xl font-heading font-black text-foreground bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                      ImageURL Pro
                    </h3>
                    <p className="text-sm text-muted-foreground font-body">Advanced Image Converter</p>
                  </div>
                </div>

                <p className="text-muted-foreground font-body leading-relaxed mb-8 max-w-md">
                  The most advanced image to URL conversion platform with beautiful animations, batch processing, and
                  lightning-fast uploads for professionals and developers.
                </p>

                <div className="flex items-center gap-3">
                  {socialLinks.map((social, index) => (
                    <a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`
                        group p-3 text-muted-foreground hover:text-primary-foreground bg-muted/50 hover:bg-gradient-to-br hover:from-primary hover:to-accent 
                        rounded-xl transition-all duration-500 hover:scale-110 hover:shadow-lg hover:shadow-primary/25
                        ${animatedElements.includes(index) ? "animate-bounce" : ""}
                      `}
                      aria-label={social.label}
                    >
                      <div className="transform group-hover:rotate-12 transition-transform duration-300">
                        {social.icon}
                      </div>
                    </a>
                  ))}
                </div>
              </div>

              {/* Footer Links */}
              {footerLinks.map((section, sectionIndex) => (
                <div key={section.title} className="space-y-4">
                  <h4
                    className={`
                    text-sm font-heading font-bold text-foreground uppercase tracking-wider mb-6 relative
                    ${animatedElements.includes(sectionIndex + 3) ? "animate-pulse" : ""}
                  `}
                  >
                    {section.title}
                    <div className="absolute -bottom-2 left-0 w-8 h-0.5 bg-gradient-to-r from-primary to-accent rounded-full"></div>
                  </h4>
                  <ul className="space-y-3">
                    {section.links.map((link) => (
                      <li key={link.label}>
                        <Link
                          href={link.href}
                          className="group text-sm text-muted-foreground hover:text-primary font-body transition-all duration-300 flex items-center gap-2"
                        >
                          <span className="w-1 h-1 bg-primary/50 rounded-full group-hover:bg-primary group-hover:scale-150 transition-all duration-300"></span>
                          {link.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <div className="mt-16 pt-8 border-t border-gradient-to-r from-transparent via-border to-transparent">
              <div className="flex flex-col lg:flex-row items-center justify-between gap-6">
                <div className="flex flex-col sm:flex-row items-center gap-4">
                  <p className="text-sm text-muted-foreground font-body">© 2024 ImageURL Pro. All rights reserved.</p>
                  <div className="flex items-center gap-4">
                    <Link
                      href="/terms"
                      className="text-sm text-muted-foreground hover:text-primary font-body transition-colors"
                    >
                      Terms
                    </Link>
                    <Link
                      href="/privacy"
                      className="text-sm text-muted-foreground hover:text-primary font-body transition-colors"
                    >
                      Privacy
                    </Link>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row items-center gap-4 text-center sm:text-right">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <span>Made with</span>
                    <span className="text-red-500 animate-pulse">❤️</span>
                    <span>by</span>
                    <a
                      href="https://facebook.com/SWEETxHASAN"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold text-primary hover:text-accent transition-colors"
                    >
                      Hasan Islam
                    </a>
                  </div>
                  <div className="text-xs text-muted-foreground/80">
                    <div>📞 +8801744298642</div>
                    <div>✉️ kinghasanbd1@gmail.com</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </footer>
      </div>
    </>
  )
}
