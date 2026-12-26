# Iyob Mulisa — From Curiosity to Creation

A responsive, multilingual personal portfolio built with semantic HTML, CSS, and vanilla JavaScript. The visual direction is **Ethiopian Futurism**: a restrained combination of Ethiopian-inspired geometry, deep green, antique gold, editorial typography, and technology-led storytelling.

## Live site

After GitHub Pages is enabled and the deployment workflow succeeds:

https://iyobtech.github.io/Iyob-Mulisa-Portfolio/

## Technology

- HTML5, CSS3, vanilla JavaScript
- English, Amharic, and Afaan Oromo content in `translations.js`
- Responsive navigation and section-aware active links
- Reduced-motion support and keyboard-accessible controls
- GitHub Actions + GitHub Pages (static deployment; no build step)
- No backend, API key, or third-party runtime dependency

## Run locally

Open `index.html` in a browser, or serve the directory with any static file server. For example:

```bash
python -m http.server 8000
```

Then visit http://localhost:8000.

## Deploy

The repository already includes `.github/workflows/pages.yml`. It deploys the repository root on pushes to `main`.

1. Open repository **Settings → Pages**.
2. Set the build/deployment source to **GitHub Actions** if it is not already selected.
3. Push changes to `main` or run the workflow manually under **Actions**.
4. Wait for the Pages deployment job to complete.

The site uses relative asset paths, so it works from the GitHub Pages project subpath.

## Add original images

Put only approved original assets in `assets/images/`. The site is designed to use originals without cropping, resizing, compression, filtering, rotation, or format conversion. In particular, preserve each source file's original dimensions and aspect ratio. The display uses `object-fit: contain` for the portrait.

Suggested filenames:

| File | Purpose |
|---|---|
| `iyob-portrait.jpg` | Hero portrait |
| `ai-startup-center.jpg` | AI Startup Center photograph |
| `ai-teaching-classroom.jpg` | Classroom / AI teaching photograph |
| `technology-presentation.jpg` | Technology presentation photograph |
| `stem-center-certificate.jpg` | STEM Center certificate |

The above photographs were shared in an earlier conversation but are not currently present in this repository. Re-upload or add the original files to the folder to activate the image slots. No generated image is presented as documentary evidence.

Other useful future assets: original Ethiocoders certificate, AI Summer Camp certificate and photographs, Ambo Health Hub screenshots, research paper PDF, and two-motor experiment photographs.

## Content and integrity

- Grade 8 achievement is described without inventing a numerical score.
- The Ambo Health Hub software is described as developed; possible use by Ambo General Hospital remains under review and negotiation.
- The scam-awareness model is described as a developing project. No accuracy or performance claims are made.
- No unprovided email address, phone number, or LinkedIn URL is invented.
- Music controls open official platform search pages. No audio is hosted and nothing autoplays.
- Certificate, portrait, and gallery areas are placeholders until original assets are supplied.

## Customize

- Update language copy in `translations.js`.
- Update project links and social destinations in `index.html`.
- Add image files to `assets/images/` using the names above.
- Update the image guide when adding more original assets.
