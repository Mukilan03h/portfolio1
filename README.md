# Karmukilan D K — Portfolio

AI/ML Developer portfolio: Agentic AI · RAG · Python / FastAPI.

**Stack:** React 19 + TypeScript + Vite, Tailwind CSS v4, Motion (animations), GSAP ScrollTrigger (scroll-driven text), Lenis (smooth scroll), simple-icons (tech logos). Minimal light/dark layout with a blue accent; tech logos come from `src/lib/tech.ts` (resume skills only).

## Run

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # outputs dist/
```

## Customise

- Content: `src/lib/data.ts` (all text comes from the resume).
- Photo: `public/profile.webp` (transparent cut-out, 900×900).
- Resume download: `public/Karmukilan_DK_Resume.pdf`.
- The contact form opens the visitor's mail app (mailto). Hook it to Formspree, EmailJS or your own API if you want server-side delivery.

## Chat buddy (Cactus Needle 3)

The chat only answers questions about Karmukilan. It is built on tool calling, not open chat:

- `src/lib/assistant.ts` defines six tools (`get_profile`, `get_experience`, `get_projects`, `get_skills`, `get_education`, `get_contact`). Answers are composed from `data.ts`, so the bot can't say anything that isn't on the resume. No tool call = polite refusal.
- When the page finishes loading (skipped on data-saver connections), `src/lib/needle.worker.ts` downloads Cactus Compute's Needle 3 wasm engine (v4.1.4) and `needle3.cact` weights (35 MB) from their Hugging Face repos at pinned revisions, checks SHA-256 hashes, caches them, and runs `cactus_init` / `cactus_complete` in a Web Worker. Needle picks the tool and arguments on-device.
- Until the model is loaded, if it fails, or when Needle's confidence is low, a local keyword router picks the tools instead. Greetings and simple questions (name, location) are answered directly; tech not on the resume gets an honest "not on his resume".
- The GitHub section reads public stats live from the GitHub API in the visitor's browser.
