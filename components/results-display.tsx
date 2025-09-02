"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import type { UploadProgress } from "@/lib/api"
import { useNotifications } from "./notification-provider"

interface ResultsDisplayProps {
  uploads: UploadProgress[]
}

export function ResultsDisplay({ uploads }: ResultsDisplayProps) {
  const [copiedId, setCopiedId] = useState<string | null>(null)
  const { showCopiedNotification } = useNotifications()

  if (uploads.length === 0) return null

  const copyToClipboard = async (text: string, id: string) => {
    try {
      await navigator.clipboard.writeText(text)
      setCopiedId(id)
      showCopiedNotification(text)
      setTimeout(() => setCopiedId(null), 2000)
    } catch (err) {
      console.error("Failed to copy text: ", err)
    }
  }

  return (
    <div className="space-y-4">
      <h3 className="text-2xl font-heading font-bold text-foreground">Your Images ({uploads.length})</h3>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {uploads.map((upload) => {
          if (!upload.result) return null

          const { result } = upload

          return (
            <div key={upload.id} className="bg-card border border-gray-200 p-4 space-y-4">
              {/* Image Preview */}
              <div className="aspect-video bg-muted flex items-center justify-center overflow-hidden">
                <img
                  src={result.data.display_url || "/placeholder.svg"}
                  alt={result.data.title}
                  className="max-w-full max-h-full object-contain"
                />
              </div>

              {/* Image Info */}
              <div>
                <h4 className="font-body font-medium text-foreground truncate mb-1">{result.data.image.filename}</h4>
                <p className="text-sm text-muted-foreground font-body">
                  {result.data.width} × {result.data.height} • {(Number.parseInt(result.data.size) / 1024).toFixed(1)}{" "}
                  KB
                </p>
              </div>

              {/* URL Display */}
              <div className="space-y-2">
                <label className="text-sm font-body font-medium text-foreground">Image URL:</label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={result.data.url}
                    readOnly
                    className="flex-1 px-3 py-2 text-sm bg-input border border-gray-200 text-foreground font-mono truncate"
                  />
                  <Button
                    size="sm"
                    onClick={() => copyToClipboard(result.data.url, upload.id)}
                    className="font-body font-medium bg-accent hover:bg-accent/90 text-accent-foreground"
                  >
                    {copiedId === upload.id ? (
                      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                        <path
                          fillRule="evenodd"
                          d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                          clipRule="evenodd"
                        />
                      </svg>
                    ) : (
                      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M8 3a1 1 0 011-1h2a1 1 0 110 2H9a1 1 0 01-1-1z" />
                        <path d="M6 3a2 2 0 00-2 2v11a2 2 0 002 2h8a2 2 0 002-2V5a2 2 0 00-2-2 3 3 0 01-3 3H9a3 3 0 01-3-3z" />
                      </svg>
                    )}
                  </Button>
                </div>
              </div>

              {/* Additional URLs */}
              <div className="space-y-2">
                <details className="text-sm">
                  <summary className="font-body font-medium text-muted-foreground cursor-pointer hover:text-foreground">
                    More URLs
                  </summary>
                  <div className="mt-2 space-y-2">
                    <div>
                      <label className="text-xs text-muted-foreground font-body">Viewer URL:</label>
                      <div className="flex gap-2">
                        <input
                          type="text"
                          value={result.data.url_viewer}
                          readOnly
                          className="flex-1 px-2 py-1 text-xs bg-input border border-gray-200 text-foreground font-mono truncate"
                        />
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => copyToClipboard(result.data.url_viewer, `${upload.id}-viewer`)}
                          className="text-xs px-2 py-1 h-auto"
                        >
                          Copy
                        </Button>
                      </div>
                    </div>
                    <div>
                      <label className="text-xs text-muted-foreground font-body">Thumbnail:</label>
                      <div className="flex gap-2">
                        <input
                          type="text"
                          value={result.data.thumb.url}
                          readOnly
                          className="flex-1 px-2 py-1 text-xs bg-input border border-gray-200 text-foreground font-mono truncate"
                        />
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => copyToClipboard(result.data.thumb.url, `${upload.id}-thumb`)}
                          className="text-xs px-2 py-1 h-auto"
                        >
                          Copy
                        </Button>
                      </div>
                    </div>
                  </div>
                </details>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
