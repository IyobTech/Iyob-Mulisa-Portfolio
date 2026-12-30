/**
 * Configurable Ethiopian Music Collection.
 *
 * Two 100% legitimate, copyright-safe playback modes:
 * 1. `qenet-synth`: Real-time Web Audio API synthesizer tuned to traditional
 *    Ethiopian pentatonic scales (Qenet). Zero copyrighted downloads, works offline!
 * 2. `external`: Curated authorized official YouTube / YouTube Music links
 *    to listen directly on the original creator/publisher channel.
 *
 * Replace or extend entries here anytime.
 */
export type QenetScaleId = 'tizita' | 'bati' | 'ambassel' | 'anchihoye'

export interface PlaylistTrack {
  id: string
  title: string
  artist: string
  category: {
    en: string
    am: string
    om: string
  }
  mode: 'qenet-synth' | 'external'
  scale?: QenetScaleId
  bpm?: number
  durationLabel: string
  externalUrl?: string
  youtubeId?: string
  note?: {
    en: string
    am: string
    om: string
  }
}

export const ETHIOPIAN_PLAYLIST: PlaylistTrack[] = [
  {
    id: 'qenet-tizita-study',
    title: 'Tizita Major — Night Study',
    artist: 'Built-in Krar & Drone Synth',
    category: {
      en: 'Ethiopian Instrumental · Live Synth',
      am: 'የኢትዮጵያ መሳሪያ · ቀጥታ ድምጽ',
      om: 'Muuziqaa Meeshaa Itoophiyaa · Qilleensa',
    },
    mode: 'qenet-synth',
    scale: 'tizita',
    bpm: 64,
    durationLabel: '∞ Ambient',
    note: {
      en: 'Warm pentatonic Tizita plucks generated live in your browser.',
      am: 'በቀጥታ በብራውዘርዎ የሚፈጠር የትዝታ ቅኝት ለስላሳ ዜማ።',
      om: 'Qabiyyee Tizitaa qilleensa browser keessatti kallattiin uumamu.',
    },
  },
  {
    id: 'qenet-ambassel-calm',
    title: 'Ambassel Horizon',
    artist: 'Built-in Washint & Krar Synth',
    category: {
      en: 'Relaxing Study · Live Synth',
      am: 'ለጥናት መዝናኛ · ቀጥታ ድምጽ',
      om: 'Qo’annoo fi Tasgabbii · Qilleensa',
    },
    mode: 'qenet-synth',
    scale: 'ambassel',
    bpm: 56,
    durationLabel: '∞ Ambient',
    note: {
      en: 'Airy highland Ambassel phrasing for focus and reading.',
      am: 'ለትኩረትና ለንባብ የተሰናዳ የአምባሰል ቅኝት።',
      om: 'Sagalee Ambassel xiyyeeffannoo fi dubbisaaf mijatu.',
    },
  },
  {
    id: 'qenet-bati-ember',
    title: 'Bati Minor — Forge & Code',
    artist: 'Built-in Begena & Krar Synth',
    category: {
      en: 'Traditional Melody · Live Synth',
      am: 'ባህላዊ ዜማ · ቀጥታ ድምጽ',
      om: 'Yeeloo Aadaa · Qilleensa',
    },
    mode: 'qenet-synth',
    scale: 'bati',
    bpm: 60,
    durationLabel: '∞ Ambient',
    note: {
      en: 'Reflective Bati minor motif inspired by traditional bass strings.',
      am: 'በባህላዊ የበገና ድምጽ ተነሳስቶ የተዘጋጀ የባቲ ቅኝት።',
      om: 'Bati minor sagalee meeshaa aadaatiin qophaa’e.',
    },
  },
  {
    id: 'qenet-anchihoye-focus',
    title: 'Anchihoye — Deep Signal',
    artist: 'Built-in Pentatonic Synth',
    category: {
      en: 'Contemporary Ethio-Ambient · Live Synth',
      am: 'ዘመናዊ ኢትዮ-አምቢየንት · ቀጥታ ድምጽ',
      om: 'Ethio-Ambient Ammayyaa · Qilleensa',
    },
    mode: 'qenet-synth',
    scale: 'anchihoye',
    bpm: 58,
    durationLabel: '∞ Ambient',
    note: {
      en: 'Contemplative intervals honoring Ethiopia’s sacred musical geometry.',
      am: 'ጥልቅ የኢትዮጵያን ሙዚቃዊ ቅኝት የሚያስታውስ ረጋ ያለ ዜማ።',
      om: 'Qabiyyee muuziqaa Itoophiyaa durii kabaju.',
    },
  },
  {
    id: 'ext-mulatu-official',
    title: 'Ethiopian Modern Instrumentals',
    artist: 'Mulatu Astatke (Official)',
    category: {
      en: 'Ethiopian Jazz · Official Link',
      am: 'ኢትዮ-ጃዝ · ይፋዊ አገናኝ',
      om: 'Jaazii Itoophiyaa · Hidhata Seera qabeessa',
    },
    mode: 'external',
    youtubeId: 'AZLUE9VxW_A',
    externalUrl: 'https://www.youtube.com/watch?v=AZLUE9VxW_A',
    durationLabel: 'YouTube',
    note: {
      en: 'Licensed official release — opens on YouTube or embed on click.',
      am: 'ይፋዊ ህጋዊ ስርጭት — ሲጫኑ በዩቲዩብ ይከፈታል።',
      om: 'Maddaa seera qabeessa — yeroo tuqamu YouTube irratti banama.',
    },
  },
  {
    id: 'ext-mulatu-mascaram',
    title: 'Mascaram Setaba',
    artist: 'Mulatu Astatke & His Ethiopian Quintet',
    category: {
      en: 'Ethiopian Jazz · Official Link',
      am: 'ኢትዮ-ጃዝ · ይፋዊ አገናኝ',
      om: 'Jaazii Itoophiyaa · Hidhata Seera qabeessa',
    },
    mode: 'external',
    youtubeId: 'wab0DMdAhh0',
    externalUrl: 'https://www.youtube.com/watch?v=wab0DMdAhh0',
    durationLabel: 'YouTube',
    note: {
      en: 'Classic Ethio-jazz fusion by the pioneer of Ethiopian jazz.',
      am: 'በኢትዮ-ጃዝ ፈር ቀዳጁ የቀረበ ዘመን አይሽሬ ዜማ።',
      om: 'Jaazii Itoophiyaa classical ta’e Mulatu Astatkeen.',
    },
  },
  {
    id: 'ext-krar-study',
    title: 'The Ethiopian Krar — Instrumental Study',
    artist: 'Traditional Krar Session',
    category: {
      en: 'Krar & Masenqo · Official Link',
      am: 'ክራርና መሰንቆ · ይፋዊ አገናኝ',
      om: 'Kiraarii fi Masinqoo · Hidhata',
    },
    mode: 'external',
    youtubeId: 'fHDlBFoi3wo',
    externalUrl: 'https://www.youtube.com/watch?v=fHDlBFoi3wo',
    durationLabel: 'YouTube',
    note: {
      en: 'Acoustic krar study highlighting traditional string technique.',
      am: 'ባህላዊ የክራር አጨዋወትን የሚያሳይ መሳሪያዊ ስራ።',
      om: 'Taphata kiraarii aadaa agarsiisu.',
    },
  },
  {
    id: 'ext-oromo-classical',
    title: 'Afaan Oromo Classical Instrumental',
    artist: 'Habtamu Lamu — Traditional Instrumental',
    category: {
      en: 'Afaan Oromo Instrumental · Official Link',
      am: 'የአፋን ኦሮሞ መሳሪያዊ · ይፋዊ አገናኝ',
      om: 'Meeshaa Afaan Oromoo · Hidhata',
    },
    mode: 'external',
    youtubeId: 'vf5KYSMDLZM',
    externalUrl: 'https://www.youtube.com/watch?v=vf5KYSMDLZM',
    durationLabel: 'YouTube',
    note: {
      en: 'Classic Oromo melodic phrasing celebrating regional heritage.',
      am: 'ባህላዊ የኦሮሞ ዜማን የሚያከብር ክላሲካል መሳሪያዊ ስራ።',
      om: 'Yeeloo aadaa Oromoo kan kabaju muuziqaa meeshaa.',
    },
  },
  {
    id: 'ext-oromo-collection',
    title: 'Best Oromo Classical Instrumentals',
    artist: 'Curated YouTube Collection',
    category: {
      en: 'Afaan Oromo Study & Heritage',
      am: 'የአፋን ኦሮሞ ክላሲካል ስብስብ',
      om: 'Kuusaa Muuziqaa Afaan Oromoo',
    },
    mode: 'external',
    youtubeId: 'ofyfDRaSrZ8',
    externalUrl: 'https://www.youtube.com/watch?v=ofyfDRaSrZ8',
    durationLabel: 'YouTube',
    note: {
      en: 'Peaceful Afaan Oromo classical melodies for reflection and study.',
      am: 'ለተመስጦና ለጥናት የሚሆኑ የአፋን ኦሮሞ ክላሲካል ዜማዎች።',
      om: 'Yeeloo Afaan Oromoo tasgabbii fi qo’annoof mijatu.',
    },
  },
]
