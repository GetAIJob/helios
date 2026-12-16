import { Suspense, lazy, useEffect, useRef, useState, type CSSProperties } from 'react'
import ErrorBoundary from './ErrorBoundary'
import { useGsapMedia } from '@/lib/gsap'
import { usePrefersReducedMotion } from '@/lib/media'
import { heroExit } from '@/lib/pointer'

const HeroScene = lazy(() => import('./three/HeroScene'))

const delay = (s: number) => ({ '--rd': `${s}s` }) as CSSProperties
const wash = 'radial-gradient(ellipse 65% 55% at 50% 55%, #E8DDC4 0%, rgba(232,221,196,0.55) 50%, transparent 100%)'
const mask = 'radial-gradient(ellipse 65% 55% at 50% 55%, black 0%, black 50%, transparent 100%)'
const meta = 'font-mono text-[10px] tracking-[0.4em] uppercase text-ink-meta sm:absolute sm:z-10'

const hasWebGL = () => {
  const c = document.createElement('canvas')
  return !!c.getContext('webgl2') // three r163+ needs WebGL2
}

/** True once the page has loaded and the main thread is idle. */
function useIdleAfterLoad() {
  const [ready, setReady] = useState(false)
  useEffect(() => {
    let idle = 0
    let timer = 0
    const done = () => setReady(hasWebGL())
    const go = () => {
      if (window.requestIdleCallback) idle = window.requestIdleCallback(done, { timeout: 1500 })
      else timer = window.setTimeout(done, 200)
    }
    if (document.readyState === 'complete') go()
    else window.addEventListener('load', go, { once: true })
    return () => {
      window.removeEventListener('load', go)
      if (idle) window.cancelIdleCallback(idle)
      window.clearTimeout(timer)
    }
  }, [])
  return ready
}

export default function Hero() {
  const section = useRef<HTMLElement>(null)
  const ready = useIdleAfterLoad()
  const reduced = usePrefersReducedMotion()

  useGsapMedia(!reduced, '(prefers-reduced-motion: no-preference)', ({ ScrollTrigger }) => {
    ScrollTrigger.create({
      trigger: section.current,
      start: 'top top',
      end: 'bottom top',
      onUpdate: (self) => { heroExit.value = self.progress },
    })
    return () => { heroExit.value = 0 }
  })

  return (
    <section ref={section} id="top" aria-labelledby="hero-title" data-anim className="relative flex w-full flex-col overflow-hidden min-h-[100svh]">
      {/* 3D stage: a CSS wash first (no layout shift), the canvas is added after first paint */}
      <div aria-hidden="true" className="absolute inset-0" style={{ background: wash }} />
      <div aria-hidden="true" className="absolute inset-0" style={{ WebkitMaskImage: mask, maskImage: mask }}>
        {ready && (
          <ErrorBoundary>
            <Suspense fallback={null}>
              <HeroScene />
            </Suspense>
          </ErrorBoundary>
        )}
      </div>
      <div aria-hidden="true" className="pointer-events-none absolute inset-0" style={{ background: 'radial-gradient(circle at 50% 60%, rgba(190,155,96,0.08) 0%, transparent 55%), radial-gradient(ellipse at center, transparent 40%, rgba(139,111,62,0.16) 100%)' }} />

      <div className={`${meta} relative z-10 px-6 pt-24 sm:p-0 sm:top-28 sm:left-14`}>
        <div>Helios · MMXXVI</div>
        <div className="mt-1">Vol. I — V phenomena</div>
      </div>

      <div className="pointer-events-none relative z-10 flex flex-1 flex-col items-center justify-center px-6 py-6 text-center sm:absolute sm:inset-0 sm:py-0">
        <p className="rise tagline font-mono text-[10px] tracking-[0.5em] uppercase mb-8 text-ink-body" style={delay(0.2)}>
          — A study of light —
        </p>
        <h1 id="hero-title" className="fade font-display font-normal text-[20vw] md:text-[15vw] lg:text-[12vw] leading-[0.85] tracking-[-0.04em] text-ink">
          He<span className="italic text-prismatic">lios</span>
        </h1>
        <p className="rise tagline tagline-pad font-display italic text-xl md:text-2xl mt-1 max-w-2xl text-ink" style={delay(0.9)}>
          Five phenomena, observed from <span className="text-gold-text">a north-facing room.</span>
        </p>
      </div>

      <div className="fade relative z-10 flex flex-col items-center gap-3 px-6 pb-6 sm:absolute sm:bottom-10 sm:left-1/2 sm:-translate-x-1/2 sm:p-0" style={delay(1.6)}>
        <a href="#manifesto" data-cursor="pointer" className="flex min-h-11 items-center whitespace-nowrap border border-ink-meta bg-bg/70 px-5 font-mono text-[10px] tracking-[0.4em] uppercase text-ink">
          Begin observation
        </a>
        <span aria-hidden="true" className="cue-line hidden sm:block h-8 w-px" style={{ background: 'linear-gradient(to bottom, #8B6F3E, transparent)' }} />
      </div>

      <div className="relative z-10 flex flex-col gap-2 px-6 pb-20 sm:contents">
        <div className={`${meta} sm:top-28 sm:right-14 sm:text-right`}>
          <div>Aperture</div>
          <div className="mt-1 text-gold-text">● f/2.8 · open</div>
        </div>
        <div className={`${meta} sm:bottom-16 sm:left-14`}>
          <div>Wavelength</div>
          <div className="mt-1 text-ink">380 — 740 nm</div>
        </div>
        <div className={`${meta} sm:bottom-16 sm:right-14 sm:text-right`}>
          <div>Index of refraction</div>
          <div className="mt-1 text-ink">n = 1.52 · crown glass</div>
        </div>
      </div>
    </section>
  )
}
