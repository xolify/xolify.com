# xolify.com

Marketing site for Xolify. Next.js (static export) + Tailwind v4 + shadcn/ui.

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # static site in ./out — upload anywhere (Vercel, Netlify, Cloudflare Pages, S3)
```

- Brand colour `#21b384` lives in `src/app/globals.css` (`--brand`).
- Logo (cube + wordmark) is `src/components/logo.tsx`; favicon is `src/app/icon.svg`.
- Page copy, products and services are arrays at the top of `src/app/page.tsx`.

## Brand assets (`public/brand/`)

| File | Use |
| --- | --- |
| `xolify-logo.svg` / `.png` | Full logo for light backgrounds |
| `xolify-logo-white.svg` / `.png` | Full logo for dark backgrounds |
| `xolify-logo-mono-black.svg`, `xolify-logo-mono-white.svg` | Single-colour versions (print, on green) |
| `xolify-mark.svg`, `xolify-mark-{32,192,512}.png` | App icon / avatar (green tile, white cube) |
| `xolify-mark-outline.svg` | Bare green cube, no tile |
| `xolify-wordmark.svg` | "Xolify" on its own |

The wordmark is Roboto Slab 500 converted to outlines, so the files need no font installed.
Brand green: `#21b384`. Ink: `#0b0f0d`.
