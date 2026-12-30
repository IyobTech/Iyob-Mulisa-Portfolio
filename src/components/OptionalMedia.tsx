import { useState } from 'react'
import { assetUrl } from '../utils/assetUrl'

interface OptionalMediaProps {
  src: string
  alt: string
  className?: string
  loading?: 'lazy' | 'eager'
  enabled?: boolean
  fallback: React.ReactNode
  onLoaded?: (exists: boolean) => void
}

/**
 * Renders a user-supplied asset from `public/assets/` when `enabled` is true.
 * Keeping unuploaded slots disabled avoids 404 console errors and renders the
 * styled exhibition plate or conceptual artwork immediately.
 */
export function OptionalMedia({
  src,
  alt,
  className,
  loading = 'lazy',
  enabled = true,
  fallback,
  onLoaded,
}: OptionalMediaProps) {
  const [failed, setFailed] = useState(false)

  if (!enabled || failed) {
    return <>{fallback}</>
  }

  return (
    <img
      src={assetUrl(src)}
      alt={alt}
      className={className}
      loading={loading}
      decoding="async"
      onLoad={() => onLoaded?.(true)}
      onError={() => {
        setFailed(true)
        onLoaded?.(false)
      }}
    />
  )
}
