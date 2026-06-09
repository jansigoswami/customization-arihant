# Unlisted Desk

A marketing poster branding editor. Upload a poster, fill in your business details, and AI edits **only** the footer/contact/branding section while preserving the rest of the design.

## Tech Stack

- Next.js 14 (App Router)
- TypeScript
- Tailwind CSS
- [Cloudflare Workers AI](https://developers.cloudflare.com/workers-ai/) — FLUX.2 [klein] 9B image editing
- react-dropzone
- Deployed on [Render](https://render.com)

**Why Cloudflare Workers AI?**
- 100,000 free AI requests/day — no credit card required
- FLUX.2 [klein] unifies image generation and editing in one model
- No watermarks on output

---

## Local Development Setup

### 1. Clone and install

```bash
git clone <your-repo-url>
cd poster_automation
npm install
```

### 2. Get Cloudflare credentials

1. Create a free account at [dash.cloudflare.com](https://dash.cloudflare.com)
2. Copy your **Account ID** from the Workers AI overview page (right sidebar)
3. Create an **API Token** at [dash.cloudflare.com/profile/api-tokens](https://dash.cloudflare.com/profile/api-tokens):
   - Use the **Workers AI** template, or create a custom token with **Workers AI Read** permission

### 3. Configure environment variables

```bash
cp .env.example .env.local
```

Edit `.env.local`:

```env
CLOUDFLARE_ACCOUNT_ID=your_account_id_here
CLOUDFLARE_API_TOKEN=your_api_token_here
CLOUDFLARE_FLUX_MODEL=@cf/black-forest-labs/flux-2-klein-9b
NEXT_PUBLIC_APP_URL=http://localhost:3000
MAX_FILE_SIZE_MB=10
```

> **Note:** `CLOUDFLARE_ACCOUNT_ID` and `CLOUDFLARE_API_TOKEN` are required. The model defaults to `flux-2-klein-9b`; you can switch to `@cf/black-forest-labs/flux-2-klein-4b` for faster inference.

### 4. Run the dev server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### 5. Build for production (optional)

```bash
npm run build
npm start
```

---

## Deploying to Render

### Step 1 — Push to GitHub

Ensure your code is in a GitHub repository (do **not** commit `.env.local`).

### Step 2 — Create a new Web Service on Render

1. Go to [dashboard.render.com](https://dashboard.render.com)
2. Click **New +** → **Web Service**
3. Connect your GitHub account and select the repository
4. Render will detect `render.yaml` automatically, or configure manually:
   - **Runtime:** Node
   - **Build Command:** `npm install && npm run build`
   - **Start Command:** `npm start`
   - **Region:** Frankfurt (or your preference)

### Step 3 — Add environment variables in Render

In your Render service dashboard, go to **Environment** and add:

| Key | Value | Required |
|-----|-------|----------|
| `CLOUDFLARE_ACCOUNT_ID` | Your Cloudflare account ID | **Yes** |
| `CLOUDFLARE_API_TOKEN` | Your Cloudflare API token | **Yes** |
| `CLOUDFLARE_FLUX_MODEL` | `@cf/black-forest-labs/flux-2-klein-9b` | Optional |
| `NEXT_PUBLIC_APP_URL` | Your Render app URL | Recommended |
| `MAX_FILE_SIZE_MB` | `10` | Optional (default: 10) |

> **Where to add env vars:** Render Dashboard → Your Service → **Environment** tab → **Add Environment Variable**

### Step 4 — Deploy

Click **Create Web Service** (or **Manual Deploy** if already created). Render will build and deploy automatically on every push to your connected branch.

---

## Troubleshooting

### `Missing CLOUDFLARE_ACCOUNT_ID or CLOUDFLARE_API_TOKEN`

- **Cause:** Cloudflare credentials are not set or the server wasn't restarted.
- **Fix:** Add both variables to `.env.local` (local) or Render Environment tab (production). Restart the dev server or redeploy.

### `No image returned from Cloudflare Workers AI`

- **Cause:** The FLUX model did not return an image. May happen with very large images or API limits.
- **Fix:** Try a smaller JPEG/PNG poster (under 10 MB). Check your Cloudflare Workers AI usage in the dashboard.

### `Cloudflare API error (403)`

- **Cause:** Invalid API token or missing Workers AI permissions.
- **Fix:** Regenerate your API token with **Workers AI Read** permission.

### `File is too large` upload error

- **Cause:** Poster exceeds the `MAX_FILE_SIZE_MB` limit (default 10 MB).
- **Fix:** Compress your image or increase `MAX_FILE_SIZE_MB`.

### Request timeout

- **Cause:** Image editing can take 20–60 seconds.
- **Fix:** The API route has `maxDuration = 60` seconds. Retry if the first request times out on cold start.

### Hydration error on page load

- **Cause:** Browser-only components rendering differently on server vs client.
- **Fix:** Hard refresh (`Ctrl+Shift+R`). Delete `.next` folder and restart `npm run dev`.

---

> **Note:** Next.js 14 requires `next.config.mjs` (not `.ts`). The config content matches the spec; only the file extension differs.

## Project Structure

```
src/
├── app/
│   ├── api/edit-poster/route.ts   # Cloudflare FLUX image edit endpoint
│   ├── layout.tsx
│   ├── page.tsx
│   └── globals.css
├── components/
│   ├── PosterUploader.tsx
│   ├── BrandingForm.tsx
│   ├── ResultViewer.tsx
│   ├── DownloadButton.tsx
│   └── LoadingOverlay.tsx
├── lib/
│   ├── cloudflare.ts
│   ├── imageUtils.ts
│   ├── brandingStore.ts
│   └── systemPrompt.ts
└── types/
    └── index.ts
```

## License

Private — all rights reserved.
