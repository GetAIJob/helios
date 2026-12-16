import { useRef, type CSSProperties } from 'react'
import { useGsapMedia } from '@/lib/gsap'
import { usePrefersReducedMotion } from '@/lib/media'

const paragraphs = [
  'A wedge of glass is placed on the south sill of a north-facing room. The morning sun, finally arriving, is asked to enter through it at an oblique angle. A sheet of cold-press paper is placed on the floor, three feet away.',
  'For sixty seconds nothing happens. Then, all at once, six colours arrive on the paper in the order they have always been in: red, amber, yellow, jade, azure, violet. They are not painted. They were inside the white the whole time, waiting to be asked to step apart.',
  'When the cloud comes, the colours leave together — politely, in single file, the way they came. The paper is white again. We sign the back of it, and put it in the drawer with the others.',
]

export default function FeaturedScene() {
  const ref = useRef<HTMLElement>(null)
  const reduced = usePrefersReducedMotion()

  useGsapMedia(!reduced, '(prefers-reduced-motion: no-preference)', ({ gsap }) => {
    const q = gsap.utils.selector(ref)
    const scrub = { trigger: ref.current, start: 'top bottom', end: 'bottom top', scrub: true }
    gsap.fromTo(q('.f-body'), { yPercent: 8 }, { yPercent: -8, ease: 'none', scrollTrigger: scrub })
    gsap.fromTo(q('.f-numeral'), { yPercent: 0 }, { yPercent: -30, ease: 'none', scrollTrigger: scrub })
    gsap
      .timeline({ scrollTrigger: scrub })
      .fromTo(q('.f-glow'), { opacity: 0.3 }, { opacity: 1, ease: 'none' })
      .to(q('.f-glow'), { opacity: 0.3, ease: 'none' })
  })

  return (
    <section ref={ref} aria-labelledby="featured-title" className="relative min-h-[140vh] py-32 md:py-44 px-6 md:px-14 overflow-hidden" style={{ background: "url('/img/paper-grain.webp'), linear-gradient(180deg, #F5F1E8 0%, #ECE5D2 50%, #F5F1E8 100%)" }}>
      {/* faint chromatic halo behind the long-form */}
      <div aria-hidden="true" className="f-glow absolute inset-0 pointer-events-none">
        <div
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[80vw] h-[80vw] rounded-full"
          style={{
            background: 'conic-gradient(from 90deg, rgba(219,92,92,0.08), rgba(224,149,75,0.08), rgba(217,194,110,0.08), rgba(111,174,142,0.08), rgba(91,150,200,0.08), rgba(156,123,200,0.08), rgba(219,92,92,0.08))',
            filter: 'blur(80px)',
          }}
        />
      </div>

      <div aria-hidden="true" className="f-numeral absolute top-0 left-0 right-0 flex justify-center font-display italic select-none pointer-events-none">
        <span style={{ fontSize: '60vw', lineHeight: 0.78, color: 'rgba(190,155,96,0.07)', fontWeight: 400, letterSpacing: '-0.06em' }}>
          02
        </span>
      </div>

      <div className="max-w-[80rem] mx-auto relative z-10">
        <div className="flex flex-wrap items-baseline justify-between gap-2 font-mono text-[10px] tracking-[0.4em] uppercase mb-16 text-ink-meta">
          <p>§ 03 — Featured plate</p>
          <p>01:18 · sustained observation</p>
        </div>

        <div className="f-body grid grid-cols-12 gap-6 mb-32">
          <div className="col-span-12 md:col-span-3">
            <div className="font-mono text-[10px] tracking-[0.4em] uppercase mb-4 text-gold-text">
              Plate · 02
            </div>
            <h2 id="featured-title" className="font-display font-normal text-5xl md:text-6xl leading-[0.85] tracking-[-0.04em] text-ink">
              Dispersion,
              <br />
              <span className="font-display italic">in six colours.</span>
            </h2>
            <div className="mt-6 font-display italic text-lg text-ink-body">
              "White is not a colour. White is the loudest argument the colours have ever had."
            </div>
          </div>

          <div className="col-span-12 md:col-span-7 md:col-start-6">
            {paragraphs.map((p, i) => (
              <p
                key={i}
                data-reveal
                style={{ '--rd': `${0.1 * i}s` } as CSSProperties}
                className="font-display font-normal text-xl md:text-2xl leading-[1.5] mb-8 last:mb-0 text-ink"
              >
                {i === 0 && <span className="font-display italic text-7xl md:text-8xl float-left mr-3 mt-1 leading-[0.85] font-normal text-gold-deep">A</span>}
                {i === 0 ? p.slice(1) : p}
              </p>
            ))}
          </div>
        </div>

        <div data-reveal style={{ '--ry': '0px' } as CSSProperties} className="mt-24 grid grid-cols-2 md:grid-cols-4 gap-8 pt-10 border-t border-ink/15">
          {[
            ['Medium', 'Crown glass · 60° wedge'],
            ['Source', 'Direct sunlight · 9:42'],
            ['Recorded on', 'Cold-press 300gsm'],
            ['Procedure', 'Single-pass observation'],
          ].map(([k, v]) => (
            <div key={k}>
              <div className="font-mono text-[10px] tracking-[0.4em] uppercase mb-2 text-ink-meta">{k}</div>
              <div className="font-display font-normal text-xl text-ink">{v}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
