/**
 * Loads web pages as markdown through Jina Reader (https://jina.ai/reader).
 *
 * The app calls it directly, without a key: no server of ours is involved.
 * No custom headers on purpose: they would add a CORS preflight to every page,
 * and Jina ignored the format headers in anonymous requests.
 */

const READER = 'https://r.jina.ai/'

export interface ReaderPage {
  title: string
  url: string
  markdown: string
}

function errorForStatus(status: number): string {
  if (status === 422) return 'Address not found'
  if (status === 429) return 'Too many pages in a minute. Wait a moment and retry.'
  if (status === 401 || status === 403 || status === 451) return 'The reader cannot open this site'
  return `Reader error (HTTP ${status})`
}

/** Split the reader's response into its header fields and the markdown body. */
export function parseReaderResponse(body: string, requestedUrl: string): ReaderPage {
  const [head, ...rest] = body.split(/^Markdown Content:\n?/m)
  const field = (name: string) => head.match(new RegExp(`^${name}: (.+)$`, 'm'))?.[1].trim() ?? ''

  const targetStatus = head.match(/^Warning: Target URL returned error (\d{3})/m)?.[1]
  if (targetStatus === '404' || targetStatus === '410') throw new Error('Page not found')
  if (targetStatus) throw new Error(`The site refused the page (HTTP ${targetStatus})`)
  if (/^Warning: .*CAPTCHA/m.test(head)) throw new Error('The site blocks automatic reading')

  const url = field('Final URL') || requestedUrl
  const markdown = rest.join('Markdown Content:\n')
    // Links to a section of the same page come back absolute: make them "#..." so the parser skips them.
    .split(`](${url}#`).join('](#')
    // Nested lists come back indented like code blocks: flatten them.
    .replace(/^[ \t]{4,}/gm, '')
    // Table rows become plain lines: markdown tables drop the cells beyond the first row's width.
    .replace(/^\|[\s:|-]+\|[ \t]*$/gm, '')
    .replace(/^\|(.*)\|[ \t]*$/gm, (_, row: string) => row.replace(/ \| /g, ' ').trim())
    // Numbered lists made with tables (Hacker News) come back on a single line.
    .replace(/ (?=\d+\.\[\]\()/g, '\n')
    // Every line is its own paragraph (the reader does not hard-wrap text).
    .replace(/\n+/g, '\n\n')
    // A heading inside a link leaves its marks in the middle of the line.
    .replace(/(\S) #{2,6} (?=\S)/g, '$1 ')
  return { title: field('Title'), url, markdown }
}

export async function readPage(url: string, signal?: AbortSignal): Promise<ReaderPage> {
  const pageUrl = url.replace(/#.*$/, '')
  const res = await fetch(`${READER}${pageUrl}`, { signal })
  if (!res.ok) throw new Error(errorForStatus(res.status))
  return parseReaderResponse(await res.text(), pageUrl)
}
