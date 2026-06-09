"use client"

export default function LoadingOverlay() {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70">
      <div className="mx-4 w-full max-w-sm rounded-lg border border-border bg-bg-surface p-8 text-center">
        <div className="mx-auto mb-6 h-12 w-12 animate-spin rounded-full border-4 border-border border-t-accent" />
        <h2 className="mb-2 text-lg font-semibold text-text-primary">
          Editing your poster...
        </h2>
        <p className="text-sm text-text-secondary">
          This usually takes 20–40 seconds
        </p>
      </div>
    </div>
  )
}
