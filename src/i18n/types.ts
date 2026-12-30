export type Language = 'en' | 'am' | 'om'

export interface MilestoneCopy {
  number: string
  period: string
  place: string
  title: string
  subtitle: string
  narrative: string[]
  lessonLabel: string
  lesson: string
  mediaBadge: string
  quote?: string
  stages?: string[]
  placeholderNote: string
}

export interface ProjectCaseStudy {
  id: 'ambo-health-hub' | 'ai-scam-detector' | 'two-motor-experiment'
  number: string
  category: string
  title: string
  statusLabel: string
  statusKind: 'completed' | 'review' | 'prototype'
  summary: string
  mediaBadge: string
  problem: string
  research: string
  solution: string
  architecture: string
  architectureNodes: string[]
  interfaceNote: string
  implementedTitle: string
  implementedFeatures: string[]
  plannedTitle: string
  plannedFeatures: string[]
  developmentNote: string
  currentStatus: string
  limitationsNote?: string
  ctaCaseStudy: string
}

export interface TranslationContent {
  meta: {
    title: string
    description: string
  }
  a11y: {
    skipToContent: string
    mainNav: string
    languageSelector: string
    toggleTheme: string
    openMenu: string
    closeMenu: string
    openLightbox: string
    closeModal: string
    previousItem: string
    nextItem: string
    musicToggle: string
    musicPlayer: string
  }
  nav: {
    home: string
    about: string
    journey: string
    research: string
    projects: string
    learning: string
    gallery: string
    contact: string
    themeDark: string
    themeLight: string
  }
  loader: {
    label: string
    skip: string
  }
  hero: {
    eyebrow: string
    name: string
    tagline: string
    supportingTagline: string
    statement: string
    description: string
    additional: string
    ctaJourney: string
    ctaProjects: string
    ctaConnect: string
    scrollHint: string
    portraitSlotTitle: string
    portraitSlotHint: string
    portraitAlt: string
    simpleIntroTrigger: string
    simpleIntroTitle: string
    simpleIntroClose: string
    simpleIntroBody: string[]
    artLabel: string
  }
  about: {
    eyebrow: string
    title: string
    lead: string
    philosophyTitle: string
    philosophyQuote: string
    tenets: { title: string; body: string }[]
    identityEyebrow: string
    identityTitle: string
    identityBody: string
    evolutionTitle: string
    evolutionSteps: { step: string; detail: string }[]
    mapEyebrow: string
    mapTitle: string
    mapLead: string
    mapNodes: {
      id: string
      name: string
      phase: string
      summary: string
    }[]
    profileCta: string
    profileModalTitle: string
    profileModalSubtitle: string
    profileModalNotice: string
    profilePrintBtn: string
    profileFacts: { label: string; value: string }[]
    bannerCaption: string
  }
  journey: {
    eyebrow: string
    title: string
    lead: string
    viewVertical: string
    viewHorizontal: string
    scrollPrompt: string
    milestones: MilestoneCopy[]
  }
  research: {
    eyebrow: string
    title: string
    subtitle: string
    coreQuote: string
    overviewLead: string
    methodEyebrow: string
    steps: { num: string; title: string; body: string }[]
    lensTitle: string
    lensLeftTitle: string
    lensLeftBody: string
    lensRightTitle: string
    lensRightBody: string
    integrityNote: string
    downloadLabel: string
    downloadReadyNote: string
    downloadMissingNote: string
    forgeMediaBadge: string
  }
  projects: {
    eyebrow: string
    title: string
    lead: string
    statusPrefix: string
    repoLabel: string
    demoUnset: string
    caseStudyLabels: {
      problem: string
      research: string
      solution: string
      architecture: string
      interface: string
      features: string
      development: string
      currentStatus: string
      limitations: string
      simulatorTitle: string
      simulatorNotice: string
      simulatorStages: { label: string; desc: string }[]
    }
    items: ProjectCaseStudy[]
  }
  learning: {
    eyebrow: string
    title: string
    lead: string
    integrityNote: string
    domains: {
      id: string
      title: string
      focus: string
      description: string
    }[]
    certsEyebrow: string
    certsTitle: string
    certsLead: string
    certInspect: string
    certDownload: string
    certMissingBadge: string
    certificates: {
      id: string
      title: string
      institution: string
      period: string
      description: string
      fileKey: 'certIlfeta' | 'certMinistry' | 'certEthiocoders' | 'certAiCamp'
      filename: string
    }[]
  }
  gallery: {
    eyebrow: string
    title: string
    lead: string
    allFilter: string
    categories: Record<string, string>
    slotLabel: string
    abstractBadge: string
    illustrativeBadge: string
    items: {
      id: string
      category: string
      title: string
      caption: string
      kind: 'abstract' | 'illustrative' | 'slot'
      ratio: 'tall' | 'wide' | 'square'
      fileKey: string
      expectedFile?: string
    }[]
  }
  music: {
    title: string
    subtitle: string
    noAutoplayNote: string
    play: string
    pause: string
    stop: string
    prev: string
    next: string
    volume: string
    playlistHeading: string
    synthBadge: string
    externalBadge: string
    openOfficial: string
    embedToggle: string
    closeEmbed: string
    collapse: string
    expand: string
    nowPlaying: string
    paused: string
  }
  contact: {
    eyebrow: string
    title: string
    lead: string
    configured: string
    placeholderTag: string
    placeholderNote: string
    openLink: string
    formNoticeTitle: string
    formNoticeBody: string
  }
  footer: {
    tagline: string
    closing: string
    navHeading: string
    langHeading: string
    connectHeading: string
    rights: string
    builtNote: string
  }
}
