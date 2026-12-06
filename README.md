# Iyob Mulisa — Personal Portfolio

A responsive, dark-first personal portfolio for **Iyob Mulisa**, designed around the idea **“From Curiosity to Creation.”** The visual direction blends Ethiopian-inspired geometry, deep forest tones, warm gold, and a calm editorial layout.

## Live site

After enabling GitHub Pages, the site will be available at:

`https://iyobtech.github.io/Iyob-Mulisa-Portfolio/`

## Built with

- Semantic HTML5
- CSS (responsive layout, motion, reduced-motion support)
- Vanilla JavaScript
- Google Fonts: Manrope, DM Mono, Noto Sans Ethiopic

No build step, package manager, API key, or backend is required.

## Run locally

Open `index.html` in a browser, or use a simple local server:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Deploy with GitHub Pages

1. Open this repository's **Settings → Pages**.
2. Under **Build and deployment**, choose **Deploy from a branch**.
3. Select branch **main** and folder **/(root)**.
4. Save and wait for GitHub Pages to publish.

A workflow is included in `.github/workflows/pages.yml` to publish the static site using GitHub Actions. If you prefer the workflow, configure Pages to use **GitHub Actions** in Settings → Pages.

## Personalization and assets

- The gallery markup now references the ten real image assets listed below. Extract the supplied `iyob-portfolio-images.zip` into the repository root so the images are placed in `assets/images/`.
- Image files: `ai-teaching-classroom.jpg`, `ai-startup-center.jpg`, `science-lab.jpg`, `electronics-presentation.jpg`, `ai-installation.jpg`, `stem-fullstack-certificate.jpg`, `udacity-data-analysis.jpg`, `udacity-programming-fundamentals.jpg`, `udacity-ai-fundamentals.jpg`, and `udacity-android-developer.jpg`.
- The zip contains optimized web copies; keep your originals separately for archival use.
- The music corner accepts a local audio file selected by the visitor. It does not autoplay or embed unlicensed music.
- Update the language dictionary in `script.js` when editing copy. The current interface includes English, Amharic, and Afaan Oromo.
- Add verified contact details only when they are ready to be public.

## Content accuracy

The portfolio describes Ambo Health Hub as a built project whose hospital implementation is still under discussion, not as a deployed hospital system. The research section is presented as an early student inquiry; it does not invent sample sizes, measured findings, or publication claims. The AI scam-detection model is described without unsupported accuracy claims.

## Accessibility

- Keyboard-visible focus styles
- Responsive navigation
- Semantic sections and headings
- Reduced-motion preference support
- No autoplay audio

## License

Personal portfolio project. Add a license if you intend to permit reuse of the source.
