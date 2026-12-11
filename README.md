# Optimum Derma Clinics website

Next.js (App Router), TypeScript, Tailwind CSS 4. Static pages, ready for Vercel.

- Run locally: `npm install`, then `npm run dev -- -p 3200` and open http://localhost:3200
- Production check: `npm run build`, then `npm start -- -p 3201`
- Text lives in `content/` (`site.ts` for menu, contacts and footer; `home.ts` for the homepage).
- Design tokens live in `app/globals.css`. Sizes are written in mockup pixels: 1 unit = 1 px at 1024 wide, scaling to x1.406 at 1440.
- Source mockup: `reference/homepage-mockup.png`. Placeholders to replace: `PLACEHOLDERS.md`.
