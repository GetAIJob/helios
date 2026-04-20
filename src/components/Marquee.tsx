const phrases = [
  '— a study of light',
  '— five phenomena, observed',
  '— from a north-facing room',
  '— Helios, MMXXVI',
  '— for the patient eye',
  '— refraction · dispersion · iridescence',
]

export default function Marquee() {
  const line = phrases.join('  · ')
  const doubled = `${line}  · ${line}  · `

  return (
    <section className="relative py-16 overflow-hidden" style={{ borderTop: '1px solid rgba(31,24,18,0.12)', borderBottom: '1px solid rgba(31,24,18,0.12)' }}>
      <div className="marquee whitespace-nowrap font-display italic text-7xl md:text-9xl leading-none" style={{ color: 'rgba(31,24,18,0.85)', fontWeight: 400, willChange: 'transform' }}>
        {doubled}
      </div>
      {/* gradient fade edges */}
      <div className="absolute left-0 top-0 bottom-0 w-32 pointer-events-none" style={{ background: 'linear-gradient(to right, #F5F1E8, transparent)' }} />
      <div className="absolute right-0 top-0 bottom-0 w-32 pointer-events-none" style={{ background: 'linear-gradient(to left, #F5F1E8, transparent)' }} />
    </section>
  )
}
