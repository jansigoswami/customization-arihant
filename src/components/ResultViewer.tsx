"use client"

import { base64ToDataUrl } from "@/lib/imageUtils"

interface ResultViewerProps {
  original: string
  edited: string
  mimeType: string
}

function toDisplayUrl(value: string, mimeType: string): string {
  if (value.startsWith("data:")) return value
  return base64ToDataUrl(value, mimeType)
}

export default function ResultViewer({ original, edited, mimeType }: ResultViewerProps) {
  const originalUrl = toDisplayUrl(original, mimeType)
  const editedUrl = toDisplayUrl(edited, mimeType)

  return (
    <div className="flex flex-col gap-0 overflow-hidden rounded-md border border-border lg:flex-row">
      <div className="flex flex-1 flex-col border-border p-4 lg:border-r">
        <span className="mb-3 text-xs font-medium uppercase tracking-widest text-text-secondary">
          Original
        </span>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={originalUrl}
          alt="Original poster"
          className="mx-auto max-h-[600px] w-full object-contain"
        />
      </div>

      <div className="order-first flex flex-1 flex-col border-b border-border p-4 lg:order-none lg:border-b-0">
        <span className="mb-3 text-xs font-medium uppercase tracking-widest text-accent">
          Edited
        </span>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={editedUrl}
          alt="Edited poster"
          className="mx-auto max-h-[600px] w-full object-contain"
        />
      </div>
    </div>
  )
}
