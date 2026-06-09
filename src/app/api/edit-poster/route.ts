import { editPosterWithFlux } from "@/lib/cloudflare"
import { SYSTEM_PROMPT } from "@/lib/systemPrompt"
import type { EditRequest } from "@/types"

export const maxDuration = 60

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as EditRequest
    const { posterBase64, mimeType, branding } = body

    if (!posterBase64 || !branding?.companyName || !branding?.website || !branding?.phone) {
      return Response.json(
        { success: false, error: "Missing required fields: poster, company name, website, or phone." },
        { status: 400 }
      )
    }

    const userTextBlock = `Please edit this poster with the following branding details:

- Company Name: ${branding.companyName}
- Website: ${branding.website}
- Phone Number: ${branding.phone}
${branding.socials ? `• Social Handles: ${branding.socials}` : ""}
${branding.headingText ? `• Replace Image Header/Heading with: ${branding.headingText}` : ""}
${branding.brandColors ? `• Brand Colors: ${branding.brandColors}` : ""}
${
  branding.logoBase64
    ? "• A logo has been provided as input_image_1. Place it in the footer area. Do NOT add separate company name text if the logo already contains the company name."
    : "• No logo provided — use Company Name text only in the branding area."
}

The marketing poster to edit is input_image_0.
Apply all rules from your instructions. Edit ONLY the footer/contact/branding section.
Keep everything else exactly as it is in the original design.`

    const prompt = `${SYSTEM_PROMPT}\n\n${userTextBlock}`

    const editedImageBase64 = await editPosterWithFlux({
      prompt,
      posterBase64,
      mimeType,
      logoBase64: branding.logoBase64,
    })

    return Response.json({ success: true, editedImageBase64 })
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown error"
    return Response.json({ success: false, error: message }, { status: 500 })
  }
}
