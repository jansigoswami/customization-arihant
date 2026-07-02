# Unlisted Desk

A marketing poster branding editor. Upload a poster, fill in your business details, and AI edits **only** the footer/contact/branding section while preserving the rest of the design.

## Tech Stack

- Next.js 14 (App Router)
- TypeScript
- Tailwind CSS
- OpenAI Responses API (image editing)
- react-dropzone
- Deployed on [Render](https://render.com)

---

## Local Development Setup

### 1. Clone and install

```bash
git clone <your-repo-url>
cd poster_automation
npm install
```

### 2. Configure environment variables

```bash
cp .env.example .env.local
```

Edit `.env.local`:

```env
OPENAI_API_KEY=sk-your-actual-key-here
OPENAI_MODEL=gpt-4.1
NEXT_PUBLIC_APP_URL=http://localhost:3000
MAX_FILE_SIZE_MB=10
```

> **Note:** Only `OPENAI_API_KEY` is required. `OPENAI_MODEL` defaults to `gpt-4.1` if omitted.

### 3. Run the dev server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Getting an OpenAI API Key

1. Go to [platform.openai.com](https://platform.openai.com)
2. Sign up or log in
3. Navigate to **API Keys** → [platform.openai.com/api-keys](https://platform.openai.com/api-keys)
4. Create a new secret key and paste it into `.env.local`
5. Ensure billing is enabled on your OpenAI account

---

## Deploying to Render

Add these environment variables in Render Dashboard → Your Service → **Environment**:

| Key | Value | Required |
|-----|-------|----------|
| `OPENAI_API_KEY` | Your OpenAI API key (`sk-...`) | **Yes** |
| `OPENAI_MODEL` | `gpt-4.1` | Optional |
| `NEXT_PUBLIC_APP_URL` | Your Render app URL | Recommended |
| `MAX_FILE_SIZE_MB` | `10` | Optional |

---

## Troubleshooting

### `Missing OPENAI_API_KEY in environment variables`

Add `OPENAI_API_KEY=sk-...` to `.env.local` and restart the dev server.

### `No image returned from AI`

Try a smaller JPEG/PNG poster. Confirm your API key has access to the configured model with image generation.

### Hydration error on page load

Hard refresh (`Ctrl+Shift+R`) or delete `.next` and restart `npm run dev`.

---

## Project Structure

```
src/
├── app/api/edit-poster/route.ts   # OpenAI image edit endpoint
├── lib/
│   ├── openai.ts
│   ├── systemPrompt.ts
│   ├── imageUtils.ts
│   └── brandingStore.ts
└── components/
```

## License

Private — all rights reserved.
