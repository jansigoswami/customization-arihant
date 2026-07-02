import OpenAI from "openai"

export const OPENAI_IMAGE_MODEL =
  process.env.OPENAI_MODEL ?? "gpt-4.1"

let client: OpenAI | null = null

export function getOpenAI(): OpenAI {
  if (!client) {
    if (!process.env.OPENAI_API_KEY) {
      throw new Error("Missing OPENAI_API_KEY in environment variables")
    }
    client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY })
  }
  return client
}
