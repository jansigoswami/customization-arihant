import { getImageDimensions, computeOutputSize } from "@/lib/imageUtils"

export const CLOUDFLARE_FLUX_MODEL =
  process.env.CLOUDFLARE_FLUX_MODEL ?? "@cf/black-forest-labs/flux-2-klein-9b"

function getCloudflareConfig() {
  const accountId = process.env.CLOUDFLARE_ACCOUNT_ID
  const apiToken = process.env.CLOUDFLARE_API_TOKEN

  if (!accountId || !apiToken) {
    throw new Error(
      "Missing CLOUDFLARE_ACCOUNT_ID or CLOUDFLARE_API_TOKEN in environment variables"
    )
  }

  return { accountId, apiToken }
}

interface EditPosterOptions {
  prompt: string
  posterBase64: string
  mimeType: string
  logoBase64?: string
}

export async function editPosterWithFlux(
  options: EditPosterOptions
): Promise<string> {
  const { accountId, apiToken } = getCloudflareConfig()
  const { prompt, posterBase64, mimeType, logoBase64 } = options

  const posterBuffer = Buffer.from(posterBase64, "base64")
  const dimensions = getImageDimensions(posterBuffer)
  const outputSize = computeOutputSize(dimensions.width, dimensions.height)

  const form = new FormData()
  form.append("prompt", prompt)
  form.append("width", String(outputSize.width))
  form.append("height", String(outputSize.height))
  form.append("guidance", "7.5")

  const posterBlob = new Blob([posterBuffer], { type: mimeType })
  form.append("input_image_0", posterBlob, "poster.png")

  if (logoBase64) {
    const logoBuffer = Buffer.from(logoBase64, "base64")
    const logoBlob = new Blob([logoBuffer], { type: "image/png" })
    form.append("input_image_1", logoBlob, "logo.png")
  }

  const url = `https://api.cloudflare.com/client/v4/accounts/${accountId}/ai/run/${CLOUDFLARE_FLUX_MODEL}`

  const response = await fetch(url, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiToken}`,
    },
    body: form,
  })

  const contentType = response.headers.get("content-type") ?? ""

  if (!response.ok) {
    let message = `Cloudflare API error (${response.status})`
    if (contentType.includes("application/json")) {
      const errorData = (await response.json()) as {
        errors?: Array<{ message?: string }>
      }
      message = errorData.errors?.[0]?.message ?? message
    }
    throw new Error(message)
  }

  if (contentType.includes("application/json")) {
    const data = (await response.json()) as {
      success?: boolean
      result?: { image?: string }
      errors?: Array<{ message?: string }>
    }

    if (!data.success) {
      throw new Error(data.errors?.[0]?.message ?? "Cloudflare API request failed")
    }

    const image = data.result?.image
    if (!image) {
      throw new Error("No image returned from Cloudflare Workers AI")
    }

    return image
  }

  const imageBuffer = Buffer.from(await response.arrayBuffer())
  return imageBuffer.toString("base64")
}
