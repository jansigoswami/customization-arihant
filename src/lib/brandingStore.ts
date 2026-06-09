import type { BrandingProfile } from "@/types"

const STORAGE_KEY = "unlisted_desk_branding"

export function saveBranding(profile: BrandingProfile): void {
  if (typeof window === "undefined") return
  localStorage.setItem(STORAGE_KEY, JSON.stringify(profile))
}

export function loadBranding(): BrandingProfile | null {
  if (typeof window === "undefined") return null
  const raw = localStorage.getItem(STORAGE_KEY)
  if (!raw) return null
  try {
    return JSON.parse(raw) as BrandingProfile
  } catch {
    return null
  }
}

export function clearBranding(): void {
  if (typeof window === "undefined") return
  localStorage.removeItem(STORAGE_KEY)
}
