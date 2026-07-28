"use client"

import { useCallback, useEffect, useState } from "react"
import { useDropzone } from "react-dropzone"
import { fileToBase64, validateImageFile, isValidBase64 } from "@/lib/imageUtils"

interface PosterUploaderProps {
  onUpload: (base64: string, mimeType: string, previewUrl: string) => void
  onClear: () => void
}

const MAX_FILE_SIZE_MB = Number(process.env.NEXT_PUBLIC_MAX_FILE_SIZE_MB) || 100

function DropzonePlaceholder() {
  return (
    <div className="cursor-pointer rounded-md border-2 border-dashed border-border p-10 text-center transition-colors hover:border-border-hover">
      <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-bg-elevated">
        <svg
          className="h-6 w-6 text-text-secondary"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={1.5}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5m-13.5-9L12 3m0 0l4.5 4.5M12 3v13.5"
          />
        </svg>
      </div>
      <p className="mb-1 text-sm text-text-primary">Drag & drop your poster image</p>
      <p className="text-xs text-text-secondary">
        or click to browse — JPEG, PNG, WebP, PDF up to {MAX_FILE_SIZE_MB} MB
      </p>
    </div>
  )
}

export default function PosterUploader({ onUpload, onClear }: PosterUploaderProps) {
  const [mounted, setMounted] = useState(false)
  const [previewUrl, setPreviewUrl] = useState<string | null>(null)
  const [filename, setFilename] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    setMounted(true)
  }, [])

  const onDrop = useCallback(
    async (acceptedFiles: File[]) => {
      setError(null)
      const file = acceptedFiles[0]
      if (!file) return

      const validation = validateImageFile(file, MAX_FILE_SIZE_MB)
      if (!validation.valid) {
        setError(validation.error ?? "Invalid file")
        return
      }

      try {
        const base64 = await fileToBase64(file)
        
        // Validate the base64 string
        if (!isValidBase64(base64)) {
          setError("Invalid image data. Please try uploading the file again.")
          return
        }
        
        const preview = `data:${file.type};base64,${base64}`
        setPreviewUrl(preview)
        setFilename(file.name)
        onUpload(base64, file.type, preview)
      } catch {
        setError("Failed to read the image file. Please try again.")
      }
    },
    [onUpload]
  )

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      "image/jpeg": [".jpg", ".jpeg"],
      "image/png": [".png"],
      "image/webp": [".webp"],
      "application/pdf": [".pdf"],
    },
    maxFiles: 1,
    multiple: false,
  })

  const handleClear = () => {
    setPreviewUrl(null)
    setFilename(null)
    setError(null)
    onClear()
  }

  if (!mounted) {
    return (
      <div>
        <DropzonePlaceholder />
      </div>
    )
  }

  if (previewUrl) {
    const isPdf = filename?.toLowerCase().endsWith('.pdf')
    return (
      <div className="rounded-md border border-border bg-bg-elevated p-4">
        <div className="mb-3 overflow-hidden rounded-md">
          {isPdf ? (
            <div className="mx-auto flex h-[300px] w-full items-center justify-center bg-bg-surface">
              <div className="text-center">
                <svg
                  className="mx-auto mb-2 h-16 w-16 text-text-secondary"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={1.5}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z"
                  />
                </svg>
                <p className="text-sm text-text-secondary">PDF file</p>
                <p className="text-xs text-text-muted">Will be converted to image for editing</p>
              </div>
            </div>
          ) : (
            /* eslint-disable-next-line @next/next/no-img-element */
            <img
              src={previewUrl}
              alt="Poster preview"
              className="mx-auto max-h-[300px] w-full object-contain"
            />
          )}
        </div>
        <div className="flex items-center justify-between">
          <span className="truncate text-sm text-text-secondary">{filename}</span>
          <button
            type="button"
            onClick={handleClear}
            className="shrink-0 text-sm text-accent hover:text-accent-hover"
          >
            Change file ×
          </button>
        </div>
      </div>
    )
  }

  return (
    <div>
      <div
        {...getRootProps()}
        className={`cursor-pointer rounded-md border-2 border-dashed p-10 text-center transition-colors ${
          isDragActive
            ? "border-accent bg-bg-elevated"
            : "border-border hover:border-border-hover"
        }`}
      >
        <input {...getInputProps()} />
        <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-bg-elevated">
          <svg
            className="h-6 w-6 text-text-secondary"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={1.5}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5m-13.5-9L12 3m0 0l4.5 4.5M12 3v13.5"
            />
          </svg>
        </div>
        <p className="mb-1 text-sm text-text-primary">
          {isDragActive ? "Drop your poster here" : "Drag & drop your poster image"}
        </p>
        <p className="text-xs text-text-secondary">
          or click to browse — JPEG, PNG, WebP, PDF up to {MAX_FILE_SIZE_MB} MB
        </p>
      </div>
      {error && <p className="mt-2 text-sm text-error">{error}</p>}
    </div>
  )
}
