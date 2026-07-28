"use client"

import { useEffect, useState } from "react"
import PosterUploader from "@/components/PosterUploader"
import BrandingForm from "@/components/BrandingForm"
import ResultViewer from "@/components/ResultViewer"
import DownloadButton from "@/components/DownloadButton"
import LoadingOverlay from "@/components/LoadingOverlay"
import { loadBranding } from "@/lib/brandingStore"
import type { BrandingProfile, EditResponse } from "@/types"

const defaultBranding: BrandingProfile = {
  companyName: "",
  website: "",
  phone: "",
  socials: "",
}

export default function Home() {
  const [posterBase64, setPosterBase64] = useState<string | null>(null)
  const [posterMimeType, setPosterMimeType] = useState("image/jpeg")
  const [posterPreviewUrl, setPosterPreviewUrl] = useState<string | null>(null)
  const [branding, setBranding] = useState<BrandingProfile>(defaultBranding)

  const [editedImageBase64, setEditedImageBase64] = useState<string | null>(null)
  const [hydrated, setHydrated] = useState(false)

  useEffect(() => {
    const saved = loadBranding()
    if (saved) setBranding(saved)
    setHydrated(true)
  }, [])
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const canSubmit =
    posterBase64 &&
    branding.companyName.trim() &&
    branding.website.trim() &&
    branding.phone.trim()

  const handleSubmit = async () => {
    if (!posterBase64 || !canSubmit) return

    setIsLoading(true)
    setError(null)

    try {
      const backendUrl = process.env.NEXT_PUBLIC_BACKEND_URL || "http://localhost:3001"
      const res = await fetch(`${backendUrl}/api/edit-poster`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          posterBase64,
          mimeType: posterMimeType,
          branding,
        }),
      })

      const data = (await res.json()) as EditResponse

      if (data.success && data.editedImageBase64) {
        setEditedImageBase64(data.editedImageBase64)
      } else {
        setError(data.error ?? "Something went wrong. Please try again.")
      }
    } catch {
      setError("Something went wrong. Please try again.")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-bg-base text-text-primary">
      <header className="border-b border-border bg-bg-surface px-6 py-4">
        <div className="mx-auto flex max-w-7xl items-center justify-between">
          <h1 className="text-xl font-bold tracking-tight">
            <span className="text-accent">Unlisted</span> Desk
          </h1>
          <p className="hidden text-sm text-text-secondary sm:block">
            Replace branding. Keep the design.
          </p>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-6 py-10">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-2">
          <div className="space-y-8">
            <section>
              <h2 className="section-heading">1. Upload Your Poster</h2>
              <PosterUploader
                onUpload={(base64, mimeType, previewUrl) => {
                  setPosterBase64(base64)
                  setPosterMimeType(mimeType)
                  setPosterPreviewUrl(previewUrl)
                  setEditedImageBase64(null)
                }}
                onClear={() => {
                  setPosterBase64(null)
                  setPosterPreviewUrl(null)
                  setEditedImageBase64(null)
                }}
              />
            </section>

            <section>
              <h2 className="section-heading">2. Your Branding Details</h2>
              {hydrated ? (
                <BrandingForm profile={branding} onChange={setBranding} />
              ) : (
                <div className="space-y-5">
                  {Array.from({ length: 7 }).map((_, i) => (
                    <div key={i} className="h-[68px] rounded-md bg-bg-elevated" />
                  ))}
                </div>
              )}
            </section>

            <button
              type="button"
              onClick={handleSubmit}
              disabled={!canSubmit || isLoading}
              className={`w-full rounded-md py-4 text-base font-semibold transition-colors ${
                canSubmit && !isLoading
                  ? "bg-accent text-black hover:bg-accent-hover"
                  : "cursor-not-allowed bg-bg-elevated text-text-muted"
              }`}
            >
              Edit Poster →
            </button>

            {error && (
              <div className="flex items-start justify-between rounded-md bg-error px-4 py-3 text-sm text-white">
                <span>{error}</span>
                <button
                  type="button"
                  onClick={() => setError(null)}
                  className="ml-4 shrink-0 opacity-80 hover:opacity-100"
                  aria-label="Dismiss error"
                >
                  ×
                </button>
              </div>
            )}
          </div>

          <div>
            {!editedImageBase64 ? (
              <div className="flex min-h-[400px] flex-col items-center justify-center rounded-md border-2 border-dashed border-border p-10 text-center">
                <p className="mb-2 text-text-secondary">
                  Your edited poster will appear here
                </p>
                <p className="text-sm text-text-muted">
                  Upload a poster and fill in your branding details to get started
                </p>
              </div>
            ) : (
              <div>
                <ResultViewer
                  original={posterPreviewUrl ?? posterBase64 ?? ""}
                  edited={editedImageBase64}
                  mimeType={posterMimeType}
                />
                <DownloadButton
                  imageBase64={editedImageBase64}
                  mimeType={posterMimeType}
                />
              </div>
            )}
          </div>
        </div>
      </main>

      {isLoading && <LoadingOverlay />}
    </div>
  )
}
