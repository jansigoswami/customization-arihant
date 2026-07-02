"use client"

import { useState } from "react"
import { saveBranding } from "@/lib/brandingStore"
import { fileToBase64, isValidBase64 } from "@/lib/imageUtils"
import type { BrandingProfile } from "@/types"

interface BrandingFormProps {
  profile: BrandingProfile
  onChange: (profile: BrandingProfile) => void
}

export default function BrandingForm({ profile, onChange }: BrandingFormProps) {
  const [showSaved, setShowSaved] = useState(false)

  const updateField = (field: keyof BrandingProfile, value: string) => {
    const updated = { ...profile, [field]: value }
    onChange(updated)
    saveBranding(updated)
    setShowSaved(true)
    setTimeout(() => setShowSaved(false), 2000)
  }

  const handleLogoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    if (!["image/jpeg", "image/png", "image/jpg"].includes(file.type)) {
      return
    }

    const base64 = await fileToBase64(file)
    
    // Validate the base64 string
    if (!isValidBase64(base64)) {
      alert("Invalid logo image data. Please try uploading the file again.")
      return
    }
    
    const updated = { ...profile, logoBase64: base64 }
    onChange(updated)
    saveBranding(updated)
    setShowSaved(true)
    setTimeout(() => setShowSaved(false), 2000)
  }

  const removeLogo = () => {
    const updated = { ...profile }
    delete updated.logoBase64
    onChange(updated)
    saveBranding(updated)
    setShowSaved(true)
    setTimeout(() => setShowSaved(false), 2000)
  }

  return (
    <div className="relative space-y-5">
      <div>
        <label className="form-label">Company Name</label>
        <input
          type="text"
          className="form-input"
          value={profile.companyName}
          onChange={(e) => updateField("companyName", e.target.value)}
          required
        />
      </div>

      <div>
        <label className="form-label">Website</label>
        <input
          type="text"
          className="form-input"
          placeholder="https://yoursite.com"
          value={profile.website}
          onChange={(e) => updateField("website", e.target.value)}
          required
        />
      </div>

      <div>
        <label className="form-label">Phone Number</label>
        <input
          type="text"
          className="form-input"
          value={profile.phone}
          onChange={(e) => updateField("phone", e.target.value)}
          required
        />
      </div>

      <div>
        <label className="form-label">Social Handles</label>
        <input
          type="text"
          className="form-input"
          placeholder="@handle or full URLs"
          value={profile.socials}
          onChange={(e) => updateField("socials", e.target.value)}
        />
      </div>

      <div>
        <label className="form-label">Image Heading Text</label>
        <input
          type="text"
          className="form-input"
          placeholder="Leave blank to keep original heading"
          value={profile.headingText ?? ""}
          onChange={(e) => updateField("headingText", e.target.value)}
        />
      </div>

      <div>
        <label className="form-label">Brand Colors</label>
        <input
          type="text"
          className="form-input"
          placeholder="e.g. #FF5733, Navy Blue"
          value={profile.brandColors ?? ""}
          onChange={(e) => updateField("brandColors", e.target.value)}
        />
      </div>

      <div>
        <label className="form-label">Logo Upload</label>
        <input
          type="file"
          accept="image/png,image/jpeg,image/jpg"
          onChange={handleLogoUpload}
          className="form-input cursor-pointer file:mr-3 file:rounded file:border-0 file:bg-accent file:px-3 file:py-1 file:text-sm file:font-medium file:text-black"
        />
        <div className="mt-2 flex min-h-[20px] items-center gap-3">
          {profile.logoBase64 ? (
            <>
              <span className="text-sm text-success">Logo uploaded ✓</span>
              <button
                type="button"
                onClick={removeLogo}
                className="text-sm text-text-secondary hover:text-accent"
              >
                Remove logo
              </button>
            </>
          ) : null}
        </div>
      </div>

      {showSaved && (
        <span className="absolute bottom-0 right-0 text-xs text-text-secondary transition-opacity duration-500">
          Auto-saved
        </span>
      )}
    </div>
  )
}
