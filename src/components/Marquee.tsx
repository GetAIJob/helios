const phrases = [
  '— a study of light',
  '— five phenomena, observed',
  '— from a north-facing room',
  '— Helios, MMXXVI',
  '— for the patient eye',
  '— refraction · dispersion · iridescence',
]

/** Decorative repetition of phrases used elsewhere on the page: hidden from assistive technology. */
export default function Marquee() {
  const line = `${phrases.join('  · ')}  · `

  return (
    <div aria-hidden="true" data-anim className="relative py-16 overflow-hidden border-y border-ink/10">
      <div className="marquee whitespace-pre font-display italic font-normal text-7xl md:text-9xl leading-none text-ink" data-text={line}>
        {line}
      </div>
      <div className="absolute left-0 top-0 bottom-0 w-16 md:w-32 pointer-events-none bg-linear-to-r from-bg to-transparent" />
      <div className="absolute right-0 top-0 bottom-0 w-16 md:w-32 pointer-events-none bg-linear-to-l from-bg to-transparent" />
    </div>
  )
}
