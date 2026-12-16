import { Fragment, useRef, type CSSProperties } from 'react'
import { useGsapMedia } from '@/lib/gsap'
import { usePrefersReducedMotion } from '@/lib/media'

const text = `Light is the oldest material we have. Older than stone, older than ink, older than thought. The pages that follow are five attempts to look at it directly, and to keep our eyes open while we do.`

const words = text.split(' ')

export default function Manifesto() {
  const ref = useRef<HTMLParagraphElement>(null)
  const reduced = usePrefersReducedMotion()

  useGsapMedia(!reduced, '(prefers-reduced-motion: no-preference)', ({ gsap }) => {
    gsap.from(ref.current!.querySelectorAll('.word'), {
      opacity: 0,
      y: 14,
      duration: 0.5,
      ease: 'power1.out',
      stagger: 0.04,
      scrollTrigger: { trigger: ref.current, start: 'top 85%', once: true },
    })
  })

  return (
    <section id="manifesto" aria-labelledby="manifesto-title" className="relative py-32 md:py-56 px-6 md:px-14">
      <div aria-hidden="true" className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-20" style={{ background: 'linear-gradient(to bottom, transparent, rgba(31,24,18,0.20))' }} />

      <div className="max-w-[80rem] mx-auto">
        <div className="flex items-baseline justify-between font-mono text-[10px] tracking-[0.4em] uppercase mb-14 md:mb-20 text-ink-meta">
          <h2 id="manifesto-title">§ 01 — Manifesto</h2>
          <p className="hidden md:block">For the patient eye</p>
        </div>

        <div className="grid grid-cols-12 gap-6">
          <div className="col-span-12 md:col-span-3 relative">
            <div aria-hidden="true" data-reveal style={{ '--ry': '0px', '--dur': '1.4s' } as CSSProperties}
              className="font-display italic font-normal text-[10rem] md:text-[20rem] leading-[0.8] tracking-[-0.06em] text-gold">
              L
            </div>
            <p className="absolute top-2 left-28 md:left-44 font-mono text-[10px] tracking-[0.4em] uppercase text-ink-meta">The first ray</p>
          </div>

          <div className="col-span-12 md:col-span-8 md:col-start-5 mt-8 md:mt-6">
            <p ref={ref} className="font-display font-normal text-2xl md:text-3xl lg:text-4xl leading-[1.35] text-ink">
              {words.map((w, i) => (
                <Fragment key={i}>
                  <span className="word inline-block">{w}</span>
                  {i < words.length - 1 ? ' ' : ''}
                </Fragment>
              ))}
            </p>

            <div data-reveal style={{ '--ry': '0px' } as CSSProperties} className="mt-14 flex items-center gap-6">
              <div className="hairline flex-1" />
              <span className="font-display italic text-base text-ink-meta">— H. Studio, Anno MMXXVI</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
