# Sukhad Sahay · portfolio

Next.js 15 (App Router) · React 19 · TypeScript · Tailwind CSS 4 · Lucide.
Halloween theme: gothic fonts self-hosted through Fontsource, and the haunted ambience (wind, drone, music box, bells, thunder) is generated in the browser with the Web Audio API, so there are no audio files.

## Run
```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

## Edit your content
Everything on the page lives in `lib/content.ts`: contact links (`site.email`, `site.github`, `site.linkedin`), projects, skills and the learning list.

## Structure
- `app/` layout + SEO (metadata, Open Graph image, sitemap, robots, icon) and the page
- `components/Sky.tsx` moon, stars, fog, bats, cobweb, graveyard (pure CSS animation)
- `components/Haunt.tsx` door, music, lightning, “banish the spooks” switch
- `components/Gate.tsx`, `GhostCursor.tsx`, `Spider.tsx`, `MusicBox.tsx`, `Pumpkin.tsx`, `ui.tsx`
- `lib/spring.ts` small spring animator used by the ghost cursor and the spider (no animation library)
- `lib/spooky.ts` audio engine · `lib/useSpooky.ts` music state

## Deploy
Push to GitHub and import into Vercel (or any Node host). Set `site.url` in `lib/content.ts` to your domain.
