import { motion } from 'framer-motion'
import { useRef, useState } from 'react'

const hidden = `We are two — an optician and a writer — working from a north-facing room above a closed bookshop in Brussels. Most of our work is unmade. The work below is the small part of it that has happened to be photographed.`

export default function Atelier() {
  const stageRef = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState(false)

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = stageRef.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const x = ((e.clientX - rect.left) / rect.width) * 100
    const y = ((e.clientY - rect.top) / rect.height) * 100
    el.style.setProperty('--mx', `${x}%`)
    el.style.setProperty('--my', `${y}%`)
  }

  return (
    <section id="atelier" className="relative py-44 px-8 md:px-14">
      <div className="max-w-[88rem] mx-auto">
        <div className="flex items-baseline justify-between font-mono text-[10px] tracking-[0.4em] uppercase mb-20" style={{ color: 'rgba(31,24,18,0.55)' }}>
          <span>§ 04 — Atelier</span>
          <span style={{ color: 'rgba(31,24,18,0.35)' }}>Cast a shadow to reveal</span>
        </div>

        <div className="grid grid-cols-12 gap-6 lg:gap-12">
          <div className="col-span-12 lg:col-span-5">
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-10%' }}
              transition={{ duration: 1, ease: 'easeOut' }}
              className="font-display text-5xl md:text-6xl lg:text-7xl leading-[0.88] tracking-[-0.04em] mb-8"
              style={{ color: '#1F1812', fontWeight: 400 }}
            >
              On the
              <br />
              <span className="font-display italic">studio,</span>
              <br />
              and what
              <br />
              <span className="font-display italic">the light keeps.</span>
            </motion.h2>

            <p className="font-display text-lg md:text-xl leading-relaxed max-w-md" style={{ color: 'rgba(31,24,18,0.7)' }}>
              There is a paragraph below. It only appears where your cursor casts a shadow. The rest of the studio remains in the daylight, where the work is being done.
            </p>

            <div className="mt-10 grid grid-cols-2 gap-6 max-w-md">
              <div>
                <div className="font-mono text-[10px] tracking-[0.4em] uppercase mb-2" style={{ color: 'rgba(31,24,18,0.45)' }}>Founded</div>
                <div className="font-display text-xl" style={{ color: '#1F1812' }}>MMXXIV</div>
              </div>
              <div>
                <div className="font-mono text-[10px] tracking-[0.4em] uppercase mb-2" style={{ color: 'rgba(31,24,18,0.45)' }}>Practice</div>
                <div className="font-display text-xl" style={{ color: '#1F1812' }}>Two pairs of eyes</div>
              </div>
              <div>
                <div className="font-mono text-[10px] tracking-[0.4em] uppercase mb-2" style={{ color: 'rgba(31,24,18,0.45)' }}>Located</div>
                <div className="font-display text-xl" style={{ color: '#1F1812' }}>BE — Brussels</div>
              </div>
              <div>
                <div className="font-mono text-[10px] tracking-[0.4em] uppercase mb-2" style={{ color: 'rgba(31,24,18,0.45)' }}>Available</div>
                <div className="font-display text-xl" style={{ color: '#BE9B60' }}>Q3 MMXXVI</div>
              </div>
            </div>
          </div>

          {/* Shadow-reveal stage (inverted torch — light page, cursor casts shadow) */}
          <div className="col-span-12 lg:col-span-7">
            <motion.div
              ref={stageRef}
              data-cursor="pointer"
              onMouseMove={onMove}
              onMouseEnter={() => setActive(true)}
              onMouseLeave={() => setActive(false)}
              data-active={active}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, margin: '-10%' }}
              transition={{ duration: 1, ease: 'easeOut' }}
              className="shadow-stage relative aspect-[5/4] overflow-hidden"
              style={{
                border: '1px solid rgba(31,24,18,0.10)',
              }}
            >
              {/* underlying revealed content — dark velvet panel beneath the ivory plate */}
              <div className="absolute inset-0 p-12 md:p-16 flex flex-col justify-center" style={{
                background: 'linear-gradient(160deg, #1F1812 0%, #2C211A 50%, #15100A 100%)',
              }}>
                <div className="font-mono text-[10px] tracking-[0.4em] uppercase mb-6" style={{ color: 'rgba(212,185,125,0.75)' }}>
                  // private notes — reveal where the light falls away
                </div>
                <p className="font-display text-2xl md:text-3xl lg:text-4xl leading-[1.4] max-w-[36rem]" style={{ color: '#F5F1E8', fontWeight: 400 }}>
                  {hidden}
                </p>
                <div className="mt-10 font-display italic text-base" style={{ color: '#D4B97D' }}>
                  — signed, the studio
                </div>
              </div>

              {/* faint outline grid behind */}
              <div className="absolute inset-0 pointer-events-none" style={{
                backgroundImage: 'linear-gradient(rgba(31,24,18,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(31,24,18,0.05) 1px, transparent 1px)',
                backgroundSize: '60px 60px',
              }} />

              {/* idle state hint (when not hovering) */}
              {!active && (
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-10">
                  <div className="font-mono text-[10px] tracking-[0.5em] uppercase" style={{ color: 'rgba(31,24,18,0.4)' }}>
                    ← Move your cursor here →
                  </div>
                </div>
              )}
            </motion.div>
            <div className="mt-4 font-mono text-[10px] tracking-[0.4em] uppercase" style={{ color: 'rgba(31,24,18,0.45)' }}>
              Plate XII — A shadow reveal · MMXXVI
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
