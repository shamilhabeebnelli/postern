# PosterN AI

Generate product advertisement posters in your browser. Free, no sign-up, no server.

**Live site:** https://postern.denelli.in

## What it does

- Pick a product name, category, offer line and tone (Premium, Playful, Minimal, Bold).
- Four export formats: Square 1:1, Portrait 4:5, Story 9:16, Wide 16:9.
- Curated dark palettes, or a palette extracted from your uploaded product photo.
- Layout shuffling, canvas rendering, one-click PNG download.
- Everything runs client-side; your product photo never leaves your device.

## Honest AI scope

The copy engine is a local, template-and-grammar based generator. The "AI copy" and
"AI background" buttons try a free public AI endpoint first; that endpoint currently
gates browser traffic (Turnstile) and its image API is paid, so the local engine
usually answers instead. The status line always says which source produced the copy,
and no AI output is ever faked.

## Files

- `index.html`, `style.css`, `app.js` - the whole app (no build step)
- `logo.svg` - the N-motif logo

## License

MIT. Site footer note: Copyright, strictly prohibited.
