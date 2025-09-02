"use client"

import { useState, useCallback } from "react"
import { useDropzone } from "react-dropzone"
import { UploadArea } from "./upload-area"
import { ProgressTracker } from "./progress-tracker"
import { ResultsDisplay } from "./results-display"
import { ErrorBoundary } from "./error-boundary"
import { uploadImage, generateUploadId, type UploadProgress } from "@/lib/api"
import { useNotifications } from "./notification-provider"

export function UploadSection() {
  const [uploads, setUploads] = useState<UploadProgress[]>([])
  const [isUploading, setIsUploading] = useState(false)
  const {
    showUploadCountNotification,
    updateUploadCountNotification,
    showSuccessNotification,
    showErrorNotification,
    removeNotification,
  } = useNotifications()

  const onDrop = useCallback(
    (acceptedFiles: File[]) => {
      const validFiles = acceptedFiles.filter((file) => {
        if (file.size > 32 * 1024 * 1024) {
          showErrorNotification(file.name, "File is too large. Maximum size is 32MB.")
          return false
        }
        return true
      })

      if (validFiles.length === 0) return

      setIsUploading(true)

      const newUploads: UploadProgress[] = validFiles.map((file) => ({
        id: generateUploadId(),
        file,
        progress: 0,
        status: "uploading" as const,
      }))

      setUploads((prev) => [...prev, ...newUploads])

      const uploadCountNotificationId = showUploadCountNotification(validFiles.length)

      const processUploads = async () => {
        let remainingUploads = validFiles.length

        const uploadPromises = newUploads.map(async (upload) => {
          try {
            const result = await uploadImage(upload.file, (progress) => {
              setUploads((prev) => prev.map((u) => (u.id === upload.id ? { ...u, progress } : u)))
            })

            setUploads((prev) =>
              prev.map((u) => (u.id === upload.id ? { ...u, status: "completed" as const, result, progress: 100 } : u)),
            )

            showSuccessNotification(upload.file.name, result.url)

            remainingUploads--
            if (remainingUploads > 0) {
              updateUploadCountNotification(uploadCountNotificationId, remainingUploads)
            } else {
              removeNotification(uploadCountNotificationId)
            }

            return { success: true, id: upload.id }
          } catch (error) {
            setUploads((prev) =>
              prev.map((u) =>
                u.id === upload.id
                  ? {
                      ...u,
                      status: "error" as const,
                      error: error instanceof Error ? error.message : "Upload failed",
                      progress: 0,
                    }
                  : u,
              ),
            )

            showErrorNotification(upload.file.name, error instanceof Error ? error.message : "Upload failed")

            remainingUploads--
            if (remainingUploads > 0) {
              updateUploadCountNotification(uploadCountNotificationId, remainingUploads)
            } else {
              removeNotification(uploadCountNotificationId)
            }

            return { success: false, id: upload.id }
          }
        })

        await Promise.allSettled(uploadPromises)
        setIsUploading(false)
      }

      processUploads()
    },
    [
      showUploadCountNotification,
      updateUploadCountNotification,
      showSuccessNotification,
      showErrorNotification,
      removeNotification,
    ],
  )

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      "image/*": [".jpeg", ".jpg", ".png", ".gif", ".webp", ".bmp", ".svg"],
    },
    multiple: true,
    maxSize: 32 * 1024 * 1024, // 32MB
    disabled: isUploading,
  })

  const clearUploads = () => {
    setUploads([])
    setIsUploading(false)
  }

  return (
    <ErrorBoundary>
      <section id="upload-section" className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-heading font-black text-foreground mb-4 text-balance">Upload Your Images</h2>
            <p className="text-lg text-muted-foreground font-body leading-relaxed text-pretty">
              Drag and drop your images or click to browse. Support for multiple formats and batch uploads.
            </p>
          </div>

          <UploadArea
            getRootProps={getRootProps}
            getInputProps={getInputProps}
            isDragActive={isDragActive}
            isDisabled={isUploading}
          />

          {uploads.length > 0 && (
            <div className="mt-8 space-y-6">
              <div className="flex items-center justify-between">
                <h3 className="text-2xl font-heading font-bold text-foreground">Upload Progress</h3>
                <button
                  onClick={clearUploads}
                  disabled={isUploading}
                  className="text-sm font-body text-muted-foreground hover:text-foreground transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Clear All
                </button>
              </div>

              <ProgressTracker uploads={uploads} />
              <ResultsDisplay uploads={uploads.filter((u) => u.status === "completed")} />
            </div>
          )}
        </div>
      </section>
    </ErrorBoundary>
  )
}
