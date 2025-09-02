"use client"

import type { DropzoneRootProps, DropzoneInputProps } from "react-dropzone"
import { Button } from "@/components/ui/button"

interface UploadAreaProps {
  getRootProps: () => DropzoneRootProps
  getInputProps: () => DropzoneInputProps
  isDragActive: boolean
  isDisabled?: boolean
}

export function UploadArea({ getRootProps, getInputProps, isDragActive, isDisabled }: UploadAreaProps) {
  return (
    <div
      {...getRootProps()}
      className={`
        relative border-2 border-dashed border-gray-300 bg-card p-12 text-center cursor-pointer
        transition-all duration-300 ease-in-out
        ${isDragActive ? "border-primary bg-primary/5 scale-105" : "hover:border-primary/50 hover:bg-muted/50"}
        ${isDisabled ? "opacity-50 cursor-not-allowed" : ""}
      `}
    >
      <input {...getInputProps()} disabled={isDisabled} />

      <div className="space-y-6">
        {/* Upload Icon */}
        <div className={`mx-auto w-16 h-16 transition-transform duration-300 ${isDragActive ? "scale-110" : ""}`}>
          <svg
            className="w-full h-full text-primary"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"
            />
          </svg>
        </div>

        {/* Upload Text */}
        <div>
          <h3 className="text-2xl font-heading font-bold text-foreground mb-2">
            {isDisabled ? "Processing uploads..." : isDragActive ? "Drop your images here" : "Drag & drop your images"}
          </h3>
          <p className="text-muted-foreground font-body mb-4">
            {isDisabled ? "Please wait while we process your files" : "or click to browse your files"}
          </p>
          <p className="text-sm text-muted-foreground font-body">
            Supports JPG, PNG, GIF, WebP, BMP, SVG • Max 32MB per file
          </p>
        </div>

        {/* Upload Button */}
        <Button
          type="button"
          size="lg"
          disabled={isDisabled}
          className="font-body font-medium bg-primary hover:bg-primary/90 text-primary-foreground disabled:opacity-50"
        >
          {isDisabled ? "Processing..." : "Choose Files"}
        </Button>
      </div>

      {/* Animated Background Effect */}
      <div
        className={`
        absolute inset-0 bg-gradient-to-r from-primary/10 via-accent/10 to-primary/10 opacity-0
        transition-opacity duration-300 pointer-events-none
        ${isDragActive ? "opacity-100" : ""}
      `}
      />
    </div>
  )
}
