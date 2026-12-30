# IYOB MULISA — From Curiosity to Creation

An **Ethiopian Futurism** personal portfolio built for **Iyob Mulisa** (Grade 12 student at Ambo Ifa Boru Special Boarding Secondary School, Ethiopia).

> *"Great journeys do not always begin with great resources. Sometimes, they begin with curiosity, two small motors, and the courage to explore."*

## Key Features
- **Ethiopian Futurism Design System** — Obsidian dark-first aesthetic with antique gold, Ethiopian emerald, subtle woven *tibeb* geometric motifs, warm ivory (*Research Monograph*) section contrast, and an interactive **Obsidian / Parchment** theme switcher.
- **Interactive 3D Astrolabe** — Lightweight `Three.js` centerpiece (emerald monolith + concentric brass rings + pointer parallax) with `prefers-reduced-motion` and offscreen pause support.
- **Full Three-Language Experience (`EN | አማ | OROMO`)** — Type-safe multilingual dictionaries (`src/i18n/en.ts`, `src/i18n/am.ts`, `src/i18n/om.ts`) covering navigation, hero, biography, timeline, research, case studies, gallery, music controls, contact, footer, metadata, and accessibility labels. Uses `Noto Sans Ethiopic` and `Noto Serif Ethiopic` for crisp Amharic rendering.
- **Integrated Ethiopian Music Player** — Upper-right navbar player that **never autoplays**. Features:
  - Live browser-synthesized Ethiopian pentatonic scales (**Qenet**: *Tizita*, *Ambassel*, *Bati*, *Anchihoye*) via Web Audio API with a real-time equalizer.
  - Configurable official YouTube links & on-demand embeds in `src/data/playlist.ts`.
- **Interactive Journey Timeline** — Scroll-linked vertical chronicle and desktop horizontal track covering all six verified milestones.
- **Research Monograph** — Warm ivory editorial band detailing the traditional blacksmithing/technology research with an 8-stage research architecture and automatic PDF detection.
- **Project Case Studies** — Interactive 8-part case study modal for **Ambo Health Hub**, **AI Scam Detection Model**, and the **Two-Motor Electricity Experiment**, separating developed functionality from planned or under-review work.
- **Certificates Archive & Filterable Masonry Gallery** — Fullscreen keyboard-accessible lightbox with transparent media badges.
- **Content Integrity First** — Zero fabricated grades, scores, dates, emails, phone numbers, AI accuracy percentages, or hospital approval claims.

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```

## Customizing Real Photos, Certificates & Contact Links

1. **Personal Contact Links & Live Demo URLs**: Edit `src/data/profile.ts` (email, LinkedIn, Telegram, optional Formspree/Web3Forms endpoint, live demo URLs).
2. **Music Playlist**: Edit `src/data/playlist.ts` to add or reorder official YouTube / Spotify / authorized links.
3. **Real Photographs, Certificates & Research PDF**: Drop files into `public/assets/` using the exact filenames listed in `public/assets/README.md` (`iyob-portrait.jpg`, `cert-ethiocoders.jpg`, `ambo-health-hub-ui.png`, `traditional-tech-research.pdf`, etc.), then toggle the matching key to `true` inside `PROFILE_CONFIG.uploadedAssets` in `src/data/profile.ts`. Keeping unuploaded slots `false` keeps the browser console completely clean with zero 404 probes.

## GitHub Pages Deployment

This project includes `.github/workflows/deploy.yml` configured for automatic deployment on push to `main`:

1. Create a new GitHub repository under your account (`IyobTech`).
2. Push this project to the `main` branch.
3. In your repository settings, navigate to **Settings → Pages → Source** and choose **GitHub Actions**.
4. GitHub Actions automatically builds with the repository subpath (`VITE_BASE_PATH=/<repo-name>/`) and deploys the site.

If hosting as a user root site (`https://<username>.github.io/`), change `VITE_BASE_PATH` in `.github/workflows/deploy.yml` to `/`.
