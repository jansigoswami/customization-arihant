"use client"

interface DownloadButtonProps {
  imageBase64: string
  mimeType: string
  filename?: string
}

export default function DownloadButton({
  imageBase64,
  mimeType,
  filename = "unlisted-desk-edited.jpg",
}: DownloadButtonProps) {
  const handleDownload = () => {
    const byteString = atob(imageBase64)
    const ab = new ArrayBuffer(byteString.length)
    const ia = new Uint8Array(ab)
    for (let i = 0; i < byteString.length; i++) {
      ia[i] = byteString.charCodeAt(i)
    }
    const blob = new Blob([ab], { type: mimeType })
    const url = URL.createObjectURL(blob)
    const anchor = document.createElement("a")
    anchor.href = url
    anchor.download = filename
    document.body.appendChild(anchor)
    anchor.click()
    document.body.removeChild(anchor)
    URL.revokeObjectURL(url)
  }

  return (
    <button
      type="button"
      onClick={handleDownload}
      className="mt-4 w-full rounded-md bg-accent py-3 text-sm font-semibold text-black transition-colors hover:bg-accent-hover"
    >
      ↓ Download Edited Poster
    </button>
  )
}
