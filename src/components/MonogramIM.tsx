interface MonogramIMProps {
  size?: number
  className?: string
}

/**
 * Bespoke geometric Ethiopian Futurism IM monogram:
 * nested diamond weave inspired by tibeb symmetry framing crisp IM letterforms.
 */
export function MonogramIM({ size = 38, className }: MonogramIMProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M32 4L60 32L32 60L4 32L32 4Z"
        stroke="currentColor"
        strokeOpacity="0.82"
        strokeWidth="1.6"
      />
      <path
        d="M32 12L52 32L32 52L12 32L32 12Z"
        stroke="var(--accent-emerald)"
        strokeOpacity="0.85"
        strokeWidth="1.4"
      />
      <path d="M22 23V41" stroke="var(--ink-primary)" strokeWidth="2.8" strokeLinecap="square" />
      <path
        d="M29 41V23L35.5 34L42 23V41"
        stroke="var(--accent-gold-bright)"
        strokeWidth="2.5"
        strokeLinecap="square"
        strokeLinejoin="miter"
      />
    </svg>
  )
}
