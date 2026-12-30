/**
 * Centralized editable profile & external configuration.
 * Keep every link verified. Leave unprovided channels as `null`
 * so the UI never displays fabricated addresses or handles.
 */
export interface ContactChannel {
  id: 'github' | 'email' | 'linkedin' | 'telegram'
  label: string
  href: string | null
  displayValue: string | null
  placeholderFilename?: string
}

export const PROFILE_CONFIG = {
  fullName: 'Iyob Mulisa',
  monogram: 'IM',
  githubUrl: 'https://github.com/IyobTech/',
  githubHandle: '@IyobTech',
  institution: 'Ambo Ifa Boru Special Boarding Secondary School',
  academicLevel: 'Grade 12',
  country: 'Ethiopia',

  // Real optional drop-in files under public/assets/
  assets: {
    portrait: 'assets/iyob-portrait.jpg',
    heroArt: 'assets/hero-futurism.jpg',
    motorsArt: 'assets/motors-concept.jpg',
    researchForgeArt: 'assets/research-forge.jpg',
    healthHubArt: 'assets/health-hub-art.jpg',
    aiScamArt: 'assets/ai-scam-shield.jpg',
    weaveBanner: 'assets/ethiopian-weave.jpg',
    cosmosArt: 'assets/ethiopian-cosmos.jpg',
    researchPdf: 'assets/traditional-tech-research.pdf',
    healthHubUi: 'assets/ambo-health-hub-ui.png',
    aiScamUi: 'assets/ai-scam-ui.png',
    certIlfeta: 'assets/cert-ilfeta.jpg',
    certMinistry: 'assets/cert-ministry.jpg',
    certEthiocoders: 'assets/cert-ethiocoders.jpg',
    certAiCamp: 'assets/cert-ai-camp.jpg',
    photoIlfeta: 'assets/photo-ilfeta-experiment.jpg',
    photoStem: 'assets/photo-stem-center.jpg',
    photoAiCamp: 'assets/photo-ai-camp.jpg',
    photoCraft: 'assets/photo-traditional-craft.jpg',
  },

  // Toggle any flag to `true` once you drop the matching real file into public/assets/.
  // Keeping these `false` prevents 404 console errors and shows artworks/exhibition plates instantly.
  uploadedAssets: {
    portrait: false,
    researchPdf: false,
    healthHubUi: false,
    aiScamUi: false,
    certIlfeta: false,
    certMinistry: false,
    certEthiocoders: false,
    certAiCamp: false,
    photoIlfeta: false,
    photoStem: false,
    photoAiCamp: false,
    photoCraft: false,
  } as Record<string, boolean>,

  // Fill these in when ready — null renders honest configurable placeholders.
  liveDemos: {
    amboHealthHub: null as string | null,
    aiScamDetector: null as string | null,
  },

  // Optional third-party form endpoint (e.g. Formspree / Web3Forms). Null disables fake submit.
  contactFormEndpoint: null as string | null,

  contactChannels: [
    {
      id: 'github',
      label: 'GitHub',
      href: 'https://github.com/IyobTech/',
      displayValue: 'github.com/IyobTech',
    },
    {
      id: 'email',
      label: 'Email',
      href: null,
      displayValue: null,
    },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      href: null,
      displayValue: null,
    },
    {
      id: 'telegram',
      label: 'Telegram',
      href: null,
      displayValue: null,
    },
  ] as ContactChannel[],
}
