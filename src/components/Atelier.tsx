import { useRef, useState, type CSSProperties } from 'react'

const hidden = `We are two — an optician and a writer — working from a north-facing room above a closed bookshop. Most of our work is unmade. The work below is the small part of it that has happened to be photographed.`

const label = 'font-mono text-[10px] tracking-[0.4em] uppercase'
const facts = [
  ['Founded', 'MMXXIV', 'text-ink'],
  ['Practice', 'Two pairs of eyes', 'text-ink'],
  ['Located', 'North-facing room', 'text-ink'],
  ['Available', 'By commission', 'text-gold-text'],
]

export default function Atelier() {
  const stageRef = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState(false)

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = stageRef.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    el.style.setProperty('--mx', `${((e.clientX - rect.left) / rect.width) * 100}%`)
    el.style.setProperty('--my', `${((e.clientY - rect.top) / rect.height) * 100}%`)
  }

  return (
    <section id="atelier" aria-labelledby="atelier-title" className="relative py-32 md:py-44 px-6 md:px-14">
      <div className="max-w-[88rem] mx-auto">
        <div className={`${label} flex flex-wrap items-baseline justify-between gap-2 mb-14 md:mb-20 text-ink-meta`}>
          <p>§ 04 — Atelier</p>
          <p className="shadow-hint">Cast a shadow to reveal</p>
        </div>

        <div className="grid grid-cols-12 gap-6 lg:gap-12">
          <div className="col-span-12 lg:col-span-5">
            <h2 id="atelier-title" data-reveal style={{ '--ry': '30px', '--dur': '1s' } as CSSProperties}
              className="font-display font-normal text-5xl md:text-6xl lg:text-7xl leading-[0.88] tracking-[-0.04em] mb-8 text-ink">
              On the<br /> <span className="italic">studio,</span>
              <br /> and what<br /> <span className="italic">the light keeps.</span>
            </h2>

            <p className="font-display text-lg md:text-xl leading-relaxed max-w-md text-ink-body">
              There is a paragraph on the dark plate, where the light falls away. The rest of the studio remains in the daylight, where the work is being done.
            </p>

            <dl className="mt-10 grid grid-cols-2 gap-6 max-w-md">
              {facts.map(([k, v, c]) => (
                <div key={k}>
                  <dt className={`${label} mb-2 text-ink-meta`}>{k}</dt>
                  <dd className={`font-display text-xl ${c}`}>{v}</dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Shadow-reveal stage (inverted torch: light page, the cursor casts a shadow) */}
          <div className="col-span-12 lg:col-span-7">
            <div
              ref={stageRef}
              data-cursor="pointer"
              data-reveal
              onMouseMove={onMove}
              onMouseEnter={() => setActive(true)}
              onMouseLeave={() => setActive(false)}
              data-active={active}
              className="shadow-stage relative overflow-hidden border border-ink/10"
              style={{ '--ry': '0px', '--dur': '1s' } as CSSProperties}
            >
              <div className="flex flex-col justify-center p-6 sm:p-12 md:p-16 lg:aspect-[5/4]" style={{ background: 'linear-gradient(160deg, #1F1812 0%, #2C211A 50%, #15100A 100%)' }}>
                <p className={`${label} mb-6 text-gold-soft`}>{'// private notes — reveal where the light falls away'}</p>
                <p className="font-display font-normal text-2xl md:text-3xl lg:text-4xl leading-[1.4] max-w-[36rem] text-bg">{hidden}</p>
                <p className="mt-10 font-display italic text-base text-gold-soft">— signed, the studio</p>
              </div>

              <div aria-hidden="true" className="shadow-cover pointer-events-none absolute inset-0 z-[5]" />
              {!active && (
                <div aria-hidden="true" className={`shadow-hint ${label} pointer-events-none absolute inset-0 z-10 items-center justify-center text-ink-meta`}>
                  ← Move your cursor here →
                </div>
              )}
            </div>
            <p className={`${label} mt-4 text-ink-meta`}>Plate XII — A shadow reveal · MMXXVI</p>
          </div>
        </div>
      </div>
    </section>
  )
}
