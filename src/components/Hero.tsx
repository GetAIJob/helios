import { Suspense, lazy } from 'react'
import { motion } from 'framer-motion'
import { useMousePosition } from '@/hooks/useMousePosition'
import ErrorBoundary from './ErrorBoundary'

const HeroScene = lazy(() => import('./three/HeroScene'))

export default function Hero() {
  const mouse = useMousePosition()

  return (
    <section id="top" className="relative h-screen w-screen overflow-hidden">
      {/* 3D background — radial mask blends canvas (warm taupe stage) into page (ivory) */}
      <div className="absolute inset-0" style={{
        WebkitMaskImage: 'radial-gradient(ellipse 65% 55% at 50% 55%, black 0%, black 50%, transparent 100%)',
        maskImage: 'radial-gradient(ellipse 65% 55% at 50% 55%, black 0%, black 50%, transparent 100%)',
      }}>
        <ErrorBoundary fallback={<div className="h-full w-full" style={{ background: 'radial-gradient(circle at 50% 55%, #E8DDC4 0%, #F5F1E8 70%)' }} />}>
          <Suspense fallback={<div className="h-full w-full" style={{ background: '#F5F1E8' }} />}>
            <HeroScene mouse={mouse} />
          </Suspense>
        </ErrorBoundary>
      </div>

      {/* warm radial wash sitting under the prism */}
      <div className="absolute inset-0 pointer-events-none" style={{
        background: 'radial-gradient(circle at 50% 60%, rgba(190,155,96,0.08) 0%, transparent 55%)',
      }} />

      {/* top-left header */}
      <div className="absolute top-28 left-8 md:left-14 z-10 font-mono text-[10px] tracking-[0.4em] uppercase" style={{ color: 'rgba(31,24,18,0.55)' }}>
        <div>Helios · MMXXVI</div>
        <div className="mt-1">Vol. I — V phenomena</div>
      </div>

      {/* top-right meta */}
      <div className="absolute top-28 right-8 md:right-14 z-10 text-right font-mono text-[10px] tracking-[0.4em] uppercase" style={{ color: 'rgba(31,24,18,0.45)' }}>
        <div>Aperture</div>
        <div className="mt-1" style={{ color: '#BE9B60' }}>● f/2.8 · open</div>
      </div>

      {/* center title */}
      <div className="absolute inset-0 z-10 flex flex-col justify-center items-center pointer-events-none px-6 text-center">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.0, delay: 0.2, ease: 'easeOut' }}
          className="font-mono text-[10px] tracking-[0.5em] uppercase mb-8"
          style={{ color: 'rgba(31,24,18,0.6)' }}
        >
          — A study of light —
        </motion.p>

        <motion.h1
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.6, delay: 0.4, ease: 'easeOut' }}
          className="font-display text-[20vw] md:text-[15vw] lg:text-[12vw] leading-[0.85] tracking-[-0.04em]"
          style={{ color: '#1F1812', fontWeight: 400 }}
        >
          He<span className="font-display italic text-prismatic">lios</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.0, delay: 0.9, ease: 'easeOut' }}
          className="font-display italic text-xl md:text-2xl mt-6 max-w-md"
          style={{ color: 'rgba(31,24,18,0.78)' }}
        >
          Five phenomena, observed from <span style={{ color: '#BE9B60' }}>a north-facing room.</span>
        </motion.p>
      </div>

      {/* scroll cue */}
      <motion.div
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1.0, delay: 1.6 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-3 font-mono text-[10px] tracking-[0.4em] uppercase pointer-events-none"
        style={{ color: 'rgba(31,24,18,0.55)' }}
      >
        <span>Begin observation</span>
        <motion.div
          animate={{ scaleY: [0.4, 1, 0.4], opacity: [0.3, 0.9, 0.3] }}
          transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
          className="w-px h-10 origin-top"
          style={{ background: 'linear-gradient(to bottom, #BE9B60, transparent)' }}
        />
      </motion.div>

      {/* bottom-left credit */}
      <div className="absolute bottom-10 left-8 md:left-14 z-10 font-mono text-[10px] tracking-[0.4em] uppercase max-w-[14rem]" style={{ color: 'rgba(31,24,18,0.45)' }}>
        <div>Wavelength</div>
        <div className="mt-1" style={{ color: 'rgba(31,24,18,0.7)' }}>380 — 740 nm</div>
      </div>

      {/* bottom-right credit */}
      <div className="absolute bottom-10 right-8 md:right-14 z-10 text-right font-mono text-[10px] tracking-[0.4em] uppercase max-w-[16rem]" style={{ color: 'rgba(31,24,18,0.45)' }}>
        <div>Index of refraction</div>
        <div className="mt-1" style={{ color: 'rgba(31,24,18,0.7)' }}>n = 1.52 · crown glass</div>
      </div>
    </section>
  )
}
