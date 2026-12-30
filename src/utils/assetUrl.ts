/**
 * Resolves static assets placed inside `public/` cleanly across:
 * - Local Vite dev server
 * - GitHub Pages project subpaths (`/<repo-name>/`)
 * - Relative builds (`base: './'`)
 */
export function assetUrl(relativePath: string): string {
  const clean = relativePath.replace(/^\/+/, '')
  return `${import.meta.env.BASE_URL}${clean}`
}
