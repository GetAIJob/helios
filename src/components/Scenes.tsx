import { useRef } from 'react'
import { scenes } from '@/data/scenes'
import { useGsapMedia } from '@/lib/gsap'
import { usePrefersReducedMotion } from '@/lib/media'

const label = 'font-mono text-[10px] tracking-[0.4em] uppercase'

export default function Scenes() {
  const sectionRef = useRef<HTMLElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)
  const reduced = usePrefersReducedMotion()

  // Pinned horizontal sequence only on wide screens with motion allowed; everywhere else the plates stack.
  useGsapMedia(!reduced, '(min-width: 1024px) and (prefers-reduced-motion: no-preference)', ({ gsap }) => {
    const section = sectionRef.current!
    const track = trackRef.current!
    const panels = scenes.length + 1 // intro + 5 phenomena
    section.classList.add('is-pinned')

    const slide = gsap.to(track, {
      xPercent: -((panels - 1) / panels) * 100,
      ease: 'none',
      scrollTrigger: {
        trigger: section,
        pin: true,
        refreshPriority: 1,
        scrub: 0.8,
        snap: 1 / (panels - 1),
        invalidateOnRefresh: true,
        end: () => `+=${window.innerWidth * (panels - 1)}`,
      },
    })

    track.querySelectorAll('.scene-panel').forEach((panel, i) => {
      if (i === 0) return
      gsap.fromTo(
        panel.querySelector('.scene-inner'),
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          scrollTrigger: { trigger: panel, containerAnimation: slide, start: 'left 60%', toggleActions: 'play none none reverse' },
        },
      )
    })

    return () => section.classList.remove('is-pinned')
  })

  return (
    <section ref={sectionRef} id="phenomena" aria-labelledby="phenomena-title" className="paper relative bg-bg-soft overflow-hidden">
      <div ref={trackRef} className="scene-track flex flex-col">
        {/* Intro panel */}
        <div className="scene-panel relative flex flex-col justify-end px-6 md:px-20 py-20">
          <div data-anim className="scene-inner relative z-10 max-w-[40rem]">
            <p className={`${label} mb-8 text-ink-meta`}>§ 02 — The phenomena</p>
            <h2 id="phenomena-title" className="font-display font-normal text-6xl md:text-8xl lg:text-[8.5rem] leading-[0.85] tracking-[-0.04em] mb-8 text-ink">
              Five <span className="italic text-prismatic">phenomena,</span>
              <br /> held to the light.
            </h2>
            <p className="font-display text-xl md:text-2xl leading-relaxed max-w-[32rem] text-ink-body">
              Scroll — each plate holds for as long as the eye does.
            </p>
            <div className={`${label} mt-12 flex items-center gap-3 text-gold-text`}>
              <span><span aria-hidden="true" className="scene-arrow">↓</span> scroll to enter</span>
              <span aria-hidden="true" className="h-px flex-1 max-w-[200px] bg-gold/40" />
            </div>
          </div>
          <div aria-hidden="true" className="absolute top-1/2 -translate-y-1/2 right-6 md:right-12 font-display italic select-none pointer-events-none" style={{ fontSize: '32vw', lineHeight: 0.78, color: 'rgba(190,155,96,0.10)' }}>
            I
          </div>
        </div>

        {/* Phenomenon panels */}
        {scenes.map((s) => (
          <article key={s.id} aria-labelledby={`plate-${s.id}`} className="scene-panel relative flex flex-col justify-end px-6 md:px-20 py-20 border-t border-ink/10">
            <div aria-hidden="true" className="absolute inset-0 pointer-events-none" style={{ background: `radial-gradient(ellipse at 70% 40%, ${s.hue}28 0%, transparent 60%)` }} />
            <div aria-hidden="true" className="absolute top-1/2 -translate-y-1/2 right-6 md:right-12 font-display italic font-normal select-none pointer-events-none" style={{ fontSize: '36vw', lineHeight: 0.78, color: `${s.hue}1A` }}>
              {s.number}
            </div>

            <div className="scene-inner relative z-10 max-w-[44rem]">
              <div className={`${label} flex flex-wrap items-center gap-x-4 gap-y-2 mb-6 text-ink-meta`}>
                <span style={{ color: s.hueText }}>Plate · {s.number}</span>
                <span aria-hidden="true">·</span>
                <span>{s.duration}</span>
                <span aria-hidden="true">·</span>
                <span>{s.palette}</span>
              </div>

              <h3 id={`plate-${s.id}`} className="font-display italic font-normal text-5xl md:text-6xl lg:text-7xl leading-[0.88] tracking-[-0.03em] mb-6 text-ink">
                {s.title}
              </h3>
              <p className="font-display italic text-lg md:text-xl mb-6 text-ink-body">{s.setting}</p>
              <p className="font-display font-normal text-xl md:text-2xl leading-[1.5] max-w-[40rem] text-ink">{s.excerpt}</p>
            </div>

            <div className={`scene-dots absolute bottom-10 right-12 z-10 items-center gap-2 ${label} text-ink-meta`}>
              <span>{s.number} / 05</span>
              <div aria-hidden="true" className="flex gap-1.5 ml-3">
                {scenes.map((d) => (
                  <span key={d.id} className="w-1.5 h-1.5 rounded-full" style={{ background: d.id === s.id ? s.hue : 'rgba(31,24,18,0.20)' }} />
                ))}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
