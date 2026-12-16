export interface Phenomenon {
  id: string
  number: string
  title: string
  setting: string
  excerpt: string
  duration: string
  palette: string
  hue: string
  /** AA text variant of the hue */
  hueText: string
}

/**
 * Five phenomena observed in the Helios studio.
 * Each is a brief, contemplative study of a single optical event.
 *
 * Kept exported as `scenes` so existing imports in Scenes.tsx continue
 * to work without churn — the type alias above is the canonical name.
 */
export const scenes: Phenomenon[] = [
  {
    id: 'refraction',
    number: '01',
    title: 'Refraction',
    setting: 'A pencil, in a glass of water. The afternoon. A Tuesday.',
    excerpt: 'The pencil bends, and does not bend, depending on where you are standing. We have spent an hour on this question.',
    duration: '00:42',
    palette: 'Bone, water, slate',
    hue: '#5B96C8',
    hueText: 'var(--color-hue-azure-text)',
  },
  {
    id: 'dispersion',
    number: '02',
    title: 'Dispersion',
    setting: 'A wedge of glass, the morning sun, and a sheet of paper. March.',
    excerpt: 'White is not a colour. White is the loudest argument the colours have ever had. The wedge of glass is what makes them stop arguing for a moment, and stand in a row.',
    duration: '01:18',
    palette: 'Spectrum — full',
    hue: '#E0954B',
    hueText: 'var(--color-hue-amber-text)',
  },
  {
    id: 'iridescence',
    number: '03',
    title: 'Iridescence',
    setting: 'A single feather, pulled from an oil-spilled puddle. The 14th of April.',
    excerpt: 'The colour is not in the feather. The colour is in the way the light is asked, by the feather, to take a slightly longer or shorter route home.',
    duration: '02:04',
    palette: 'Petrol, copper, mauve',
    hue: '#9C7BC8',
    hueText: 'var(--color-hue-violet-text)',
  },
  {
    id: 'penumbra',
    number: '04',
    title: 'Penumbra',
    setting: 'The soft fringe of a shadow, where the sun is partly seen and partly not.',
    excerpt: 'The umbra is the certain part of the dark. The penumbra is the part that is still arguing with itself. Most of life happens in the penumbra.',
    duration: '00:55',
    palette: 'Cream, ash, warm grey',
    hue: '#A09587',
    hueText: 'var(--color-hue-penumbra-text)',
  },
  {
    id: 'eclipse',
    number: '05',
    title: 'Eclipse',
    setting: 'Light, briefly interrupted. The street goes quiet without being asked.',
    excerpt: 'For four minutes the birds were unsure what to do with themselves. The cold came in early. We did not photograph it. We took a note.',
    duration: '01:32',
    palette: 'Indigo, gold-corona, hush',
    hue: '#BE9B60',
    hueText: 'var(--color-gold-text)',
  },
]
