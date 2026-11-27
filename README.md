# Karmukilan D K — Portfolio

AI/ML Developer portfolio: Agentic AI · RAG · Python / FastAPI.

**Stack:** React 19 + TypeScript + Vite, Tailwind CSS v4, Three.js / React Three Fiber / Drei (3D hero), GSAP ScrollTrigger (pinned horizontal projects), Motion (animations), Lenis (smooth scroll). Animated primitives in `src/components/bits` follow React Bits / 21st.dev patterns (SplitText, BlurText, CountUp, Magnet, TiltCard, GlowCard, ClickSpark, Marquee).

## Run

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # outputs dist/
```

## Customise

- Content: `src/lib/data.ts` (all text comes from the resume).
- Photo: add `public/profile.png` (square, ideally a cut-out on a plain background). Until then a "KDK" monogram is shown.
- Resume download: `public/Karmukilan_DK_Resume.pdf`.
- The contact form opens the visitor's mail app (mailto). Hook it to Formspree, EmailJS or your own API if you want server-side delivery.
