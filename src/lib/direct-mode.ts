const KNOWN_TOP_LEVEL_DIRECT_MODE_HOSTS = [
  'youtube.com',
  'youtu.be',
  'news.ycombinator.com',
  'lobste.rs',
  'lite.cnn.com',
] as const

export type DirectModeReason = 'blocked' | 'mayFail'

/**
 * Sites known to refuse being embedded. Any other site is tried in the iframe,
 * and the watchdog in PageView falls back to the live page if it does not load.
 */
export function blocksDirectMode(url: string): boolean {
  try {
    const hostname = new URL(url).hostname.toLowerCase()
    return KNOWN_TOP_LEVEL_DIRECT_MODE_HOSTS.some((host) => hostname === host || hostname.endsWith(`.${host}`))
  } catch {
    return false
  }
}
