/**
 * Where an image the vault embeds is fetched from.
 *
 * Everything under the vault's `Media/` folder — book jackets, generated concept
 * figures, exam diagrams — is **served by the app itself**, at the same path
 * (`/Media/Attachments/…`): the build copies the folder into `dist/` and the dev
 * server serves it (`vaultMediaPlugin` in `vite.config.ts`). It used to be
 * hotlinked from raw.githubusercontent.com, which meant every cover on every
 * card hung on one third-party host staying willing to serve it — and when that
 * host stopped answering for the repo, every image in the app vanished at once.
 *
 * Pure, with no imports, so the vite config can read it too. A path outside
 * `Media/` has no copy in the build; the caller keeps its own fallback
 * (`undefined` here).
 */

export const VAULT_MEDIA_DIR = 'Media'

/** The same-origin URL of a vault image, or `undefined` if the build doesn't carry it. */
export function vaultMediaUrl(path: string): string | undefined {
  const clean = path.trim().replace(/^\/+/, '')
  if (!clean.startsWith(`${VAULT_MEDIA_DIR}/`)) return undefined
  return `/${clean.split('/').map(encodeURIComponent).join('/')}`
}

/** A vault image hotlinked from GitHub, as the question files write them. */
const RAW_MEDIA_RE = /^https:\/\/raw\.githubusercontent\.com\/[^/]+\/[^/]+\/[^/]+\/(Media\/[^?#]+)$/

/**
 * An image URL as written in the vault, served from the app when the app
 * carries it. The question files hotlink their exam diagrams from
 * raw.githubusercontent.com; rewriting at render time moves them onto the
 * app's own `/Media/` without editing a question, so no fact check goes stale.
 * Any other URL is returned unchanged.
 */
export function ownMediaUrl(src: string): string {
  const m = RAW_MEDIA_RE.exec(src.trim())
  if (!m) return src
  let path: string
  try {
    path = decodeURIComponent(m[1])
  } catch {
    return src
  }
  return vaultMediaUrl(path) ?? src
}
