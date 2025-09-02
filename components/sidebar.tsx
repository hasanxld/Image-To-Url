"use client"
import Link from "next/link"
import { usePathname } from "next/navigation"

interface SidebarProps {
  isOpen: boolean
  onClose: () => void
}

export function Sidebar({ isOpen, onClose }: SidebarProps) {
  const pathname = usePathname()

  const navigationItems = [
    {
      href: "/",
      label: "Home",
      description: "Main dashboard",
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"
          />
        </svg>
      ),
    },
    {
      href: "/features",
      label: "Features",
      description: "Explore capabilities",
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
      ),
    },
    {
      href: "/about",
      label: "About",
      description: "Learn more about us",
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
          />
        </svg>
      ),
    },
    {
      href: "/help",
      label: "Help & Support",
      description: "Get assistance",
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
          />
        </svg>
      ),
    },
    {
      href: "/contact",
      label: "Contact",
      description: "Reach out to us",
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
          />
        </svg>
      ),
    },
  ]

  const legalItems = [
    {
      href: "/terms",
      label: "Terms of Service",
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
          />
        </svg>
      ),
    },
    {
      href: "/privacy",
      label: "Privacy Policy",
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
          />
        </svg>
      ),
    },
  ]

  return (
    <>
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 transition-all duration-300"
          onClick={onClose}
        />
      )}

      <div
        className={`
          fixed top-0 right-0 h-full w-96 bg-gradient-to-br from-white/95 to-gray-50/95 backdrop-blur-xl border-l border-white/20 z-50
          transform transition-all duration-500 ease-out shadow-2xl
          ${isOpen ? "translate-x-0 sidebar-animate" : "translate-x-full"}
        `}
      >
        <div className="flex flex-col h-full">
          <div className="relative p-8 border-b border-white/20 bg-gradient-to-r from-primary/10 to-accent/10">
            <div className="absolute inset-0 bg-gradient-to-r from-primary/5 to-accent/5 backdrop-blur-sm"></div>
            <div className="relative">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-primary to-accent rounded-xl flex items-center justify-center shadow-lg">
                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                      />
                    </svg>
                  </div>
                  <div>
                    <h2 className="text-2xl font-heading font-black text-gray-900">ImageURL Pro</h2>
                    <p className="text-sm text-gray-600 font-body">Advanced Image Converter</p>
                  </div>
                </div>
                <button
                  onClick={onClose}
                  className="p-2 hover:bg-white/20 text-gray-700 hover:text-gray-900 transition-all duration-200 rounded-xl backdrop-blur-sm"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto p-6">
            <div className="space-y-8">
              {/* Main Navigation */}
              <div>
                <h3 className="text-sm font-heading font-bold text-gray-500 uppercase tracking-wider mb-6 flex items-center gap-2">
                  <div className="w-1 h-4 bg-gradient-to-b from-primary to-accent rounded-full"></div>
                  Navigation
                </h3>
                <nav className="space-y-3">
                  {navigationItems.map((item) => {
                    const isActive = pathname === item.href
                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={onClose}
                        className={`
                          group flex items-center gap-4 p-4 text-sm font-body font-medium transition-all duration-300 rounded-2xl
                          ${
                            isActive
                              ? "bg-gradient-to-r from-primary to-accent text-white shadow-lg transform scale-[1.02]"
                              : "text-gray-700 hover:bg-white/50 hover:shadow-md hover:transform hover:scale-[1.01] backdrop-blur-sm"
                          }
                        `}
                      >
                        <div
                          className={`p-2 rounded-xl transition-all duration-300 ${
                            isActive ? "bg-white/20" : "bg-gray-100 group-hover:bg-white group-hover:shadow-sm"
                          }`}
                        >
                          {item.icon}
                        </div>
                        <div className="flex-1">
                          <div className="font-semibold">{item.label}</div>
                          <div className={`text-xs ${isActive ? "text-white/80" : "text-gray-500"}`}>
                            {item.description}
                          </div>
                        </div>
                        <svg
                          className={`w-4 h-4 transition-transform duration-300 ${
                            isActive ? "text-white/80" : "text-gray-400 group-hover:translate-x-1"
                          }`}
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                      </Link>
                    )
                  })}
                </nav>
              </div>

              <div>
                <h3 className="text-sm font-heading font-bold text-gray-500 uppercase tracking-wider mb-6 flex items-center gap-2">
                  <div className="w-1 h-4 bg-gradient-to-b from-accent to-primary rounded-full"></div>
                  Quick Actions
                </h3>
                <div className="space-y-3">
                  <button
                    onClick={() => {
                      document.getElementById("upload-section")?.scrollIntoView({ behavior: "smooth" })
                      onClose()
                    }}
                    className="w-full group flex items-center gap-4 p-4 text-sm font-body font-medium text-gray-700 hover:bg-gradient-to-r hover:from-primary/10 hover:to-accent/10 transition-all duration-300 rounded-2xl hover:shadow-md backdrop-blur-sm"
                  >
                    <div className="p-2 bg-gradient-to-br from-primary to-accent rounded-xl text-white shadow-sm">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"
                        />
                      </svg>
                    </div>
                    <div className="flex-1 text-left">
                      <div className="font-semibold">Upload Images</div>
                      <div className="text-xs text-gray-500">Start converting now</div>
                    </div>
                    <svg
                      className="w-4 h-4 text-gray-400 group-hover:translate-x-1 transition-transform duration-300"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </button>

                  <a
                    href="https://github.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full group flex items-center gap-4 p-4 text-sm font-body font-medium text-gray-700 hover:bg-gradient-to-r hover:from-gray-100 hover:to-gray-50 transition-all duration-300 rounded-2xl hover:shadow-md backdrop-blur-sm"
                  >
                    <div className="p-2 bg-gray-900 rounded-xl text-white shadow-sm">
                      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                      </svg>
                    </div>
                    <div className="flex-1 text-left">
                      <div className="font-semibold">View Source</div>
                      <div className="text-xs text-gray-500">Check on GitHub</div>
                    </div>
                    <svg
                      className="w-4 h-4 text-gray-400 group-hover:translate-x-1 transition-transform duration-300"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                      />
                    </svg>
                  </a>
                </div>
              </div>

              <div>
                <h3 className="text-sm font-heading font-bold text-gray-500 uppercase tracking-wider mb-4 flex items-center gap-2">
                  <div className="w-1 h-4 bg-gradient-to-b from-gray-400 to-gray-600 rounded-full"></div>
                  Legal
                </h3>
                <div className="grid grid-cols-2 gap-2">
                  {legalItems.map((item) => {
                    const isActive = pathname === item.href
                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={onClose}
                        className={`
                          flex items-center gap-2 p-3 text-xs font-body font-medium transition-all duration-300 rounded-xl
                          ${
                            isActive
                              ? "bg-gray-900 text-white shadow-md"
                              : "text-gray-600 hover:bg-white/50 hover:shadow-sm backdrop-blur-sm"
                          }
                        `}
                      >
                        {item.icon}
                        <span className="truncate">{item.label}</span>
                      </Link>
                    )
                  })}
                </div>
              </div>
            </div>
          </div>

          <div className="p-6 border-t border-white/20 bg-gradient-to-r from-gray-50/50 to-white/50 backdrop-blur-sm">
            <div className="text-center space-y-3">
              <div className="flex justify-center gap-4 text-xs text-gray-500">
                <div className="flex items-center gap-1">
                  <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                  <span>Online</span>
                </div>
                <div>v2.1.0</div>
                <div>Fast & Secure</div>
              </div>
              <p className="text-xs text-gray-400 font-body">© 2024 ImageURL Pro. All rights reserved.</p>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
