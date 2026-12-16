// Build gate: the page copy must be present in dist/index.html without running JavaScript.
import { readFileSync } from 'node:fs'

const html = readFileSync(new URL('../dist/index.html', import.meta.url), 'utf8')
const decode = (s) => s.replace(/&#x27;|&#39;/g, "'").replace(/&quot;/g, '"').replace(/&amp;/g, '&').replace(/ |&nbsp;/g, ' ')
const body = html.slice(html.indexOf('<body'))
const text = decode(body.replace(/<script[\s\S]*?<\/script>/g, ' ').replace(/<!--[\s\S]*?-->/g, '').replace(/<\/?span[^>]*>/g, '').replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ')

const fails = []
const need = [
  'Helios', 'A study of light', 'Light is the oldest material we have.',
  'Refraction', 'Dispersion', 'Iridescence', 'Penumbra', 'Eclipse',
  'The pencil bends', 'White is not a colour.', 'The colour is not in the feather.', 'The umbra is the certain part', 'For four minutes the birds',
  'A wedge of glass is placed', 'For sixty seconds nothing happens.', 'When the cloud comes',
  'We are two', 'For commissions, conversations', 'Contact the studio', 'Set in Cormorant Garamond', 'Built by', 'About this build', 'GrowthSite portfolio demo',
]
for (const s of need) if (!text.toLowerCase().includes(s.toLowerCase())) fails.push(`missing text: ${s}`)
if ((body.match(/<h1[\s>]/g) || []).length !== 1) fails.push('H1 count != 1')
if (!body.includes('<main id="main"')) fails.push('missing <main id="main">')
if (!html.includes('application/ld+json')) fails.push('missing JSON-LD')
if (/style="[^"]*opacity:\s*0[;"]/.test(body)) fails.push('hidden initial state (opacity:0) in static HTML')
if (fails.length) {
  console.error('check-prerender FAILED\n  ' + fails.join('\n  '))
  process.exit(1)
}
console.log(`check-prerender: OK (${text.length} characters of text without JavaScript)`)
