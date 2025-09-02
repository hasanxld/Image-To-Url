"use client"

import type { UploadProgress } from "@/lib/api"

interface ProgressTrackerProps {
  uploads: UploadProgress[]
}

export function ProgressTracker({ uploads }: ProgressTrackerProps) {
  const activeUploads = uploads.filter((u) => u.status === "uploading")

  if (activeUploads.length === 0) return null

  return (
    <div className="space-y-4">
      {activeUploads.map((upload) => (
        <div key={upload.id} className="bg-card border border-gray-200 p-4">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-muted flex items-center justify-center">
                <svg className="w-4 h-4 text-muted-foreground" fill="currentColor" viewBox="0 0 20 20">
                  <path
                    fillRule="evenodd"
                    d="M4 3a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V5a2 2 0 00-2-2H4zm12 12H4l4-8 3 6 2-4 3 6z"
                    clipRule="evenodd"
                  />
                </svg>
              </div>
              <div>
                <p className="font-body font-medium text-foreground truncate max-w-xs">{upload.file.name}</p>
                <p className="text-sm text-muted-foreground font-body">
                  {(upload.file.size / 1024 / 1024).toFixed(2)} MB
                </p>
              </div>
            </div>
            <div className="text-right">
              <p className="font-body font-medium text-foreground">{upload.progress}%</p>
              <p className="text-sm text-muted-foreground font-body">Uploading...</p>
            </div>
          </div>

          {/* Animated Progress Bar */}
          <div className="w-full bg-muted h-2 overflow-hidden">
            <div
              className="h-full bg-primary transition-all duration-300 ease-out progress-bar"
              style={{ width: `${upload.progress}%` }}
            />
          </div>
        </div>
      ))}

      {/* Overall Progress Summary */}
      {activeUploads.length > 1 && (
        <div className="bg-muted/50 border border-gray-200 p-4">
          <div className="flex items-center justify-between">
            <p className="font-body font-medium text-foreground">Processing {activeUploads.length} images...</p>
            <div className="flex items-center gap-2">
              <div className="animate-spin w-4 h-4 border-2 border-primary border-t-transparent" />
              <span className="text-sm text-muted-foreground font-body">
                {Math.round(activeUploads.reduce((acc, u) => acc + u.progress, 0) / activeUploads.length)}% complete
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
