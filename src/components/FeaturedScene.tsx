import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'

const paragraphs = [
  'A wedge of glass is placed on the south sill of a north-facing room. The morning sun, finally arriving, is asked to enter through it at an oblique angle. A sheet of cold-press paper is placed on the floor, three feet away.',
  'For sixty seconds nothing happens. Then, all at once, six colours arrive on the paper in the order they have always been in: red, amber, yellow, jade, azure, violet. They are not painted. They were inside the white the whole time, waiting to be asked to step apart.',
  'When the cloud comes, the colours leave together — politely, in single file, the way they came. The paper is white again. We sign the back of it, and put it in the drawer with the others.',
]

export default function FeaturedScene() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['8%', '-8%'])
  const numeralY = useTransform(scrollYProgress, [0, 1], ['0%', '-30%'])
  const glowOpacity = useTransform(scrollYProgress, [0, 0.5, 1], [0.3, 1, 0.3])

  return (
    <section ref={ref} className="relative min-h-[140vh] py-44 px-8 md:px-14 overflow-hidden" style={{ background: 'linear-gradient(180deg, #F5F1E8 0%, #ECE5D2 50%, #F5F1E8 100%)' }}>
      {/* faint chromatic halo behind the long-form */}
      <motion.div style={{ opacity: glowOpacity }} className="absolute inset-0 pointer-events-none">
        <div
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[80vw] h-[80vw] rounded-full"
          style={{
            background: 'conic-gradient(from 90deg, rgba(219,92,92,0.08), rgba(224,149,75,0.08), rgba(217,194,110,0.08), rgba(111,174,142,0.08), rgba(91,150,200,0.08), rgba(156,123,200,0.08), rgba(219,92,92,0.08))',
            filter: 'blur(80px)',
          }}
        />
      </motion.div>

      <motion.div style={{ y: numeralY }} className="absolute top-0 left-0 right-0 flex justify-center font-display italic select-none pointer-events-none">
        <span style={{ fontSize: '60vw', lineHeight: 0.78, color: 'rgba(190,155,96,0.07)', fontWeight: 400, letterSpacing: '-0.06em' }}>
          02
        </span>
      </motion.div>

      <div className="max-w-[80rem] mx-auto relative z-10">
        <div className="flex items-baseline justify-between font-mono text-[10px] tracking-[0.4em] uppercase mb-16" style={{ color: 'rgba(31,24,18,0.55)' }}>
          <span>§ 03 — Featured plate</span>
          <span style={{ color: 'rgba(31,24,18,0.35)' }}>01:18 · sustained observation</span>
        </div>

        <motion.div style={{ y }} className="grid grid-cols-12 gap-6 mb-32">
          <div className="col-span-12 md:col-span-3">
            <div className="font-mono text-[10px] tracking-[0.4em] uppercase mb-4" style={{ color: '#BE9B60' }}>
              Plate · 02
            </div>
            <h2 className="font-display text-5xl md:text-6xl leading-[0.85] tracking-[-0.04em]" style={{ color: '#1F1812', fontWeight: 400 }}>
              Dispersion,
              <br />
              <span className="font-display italic">in six colours.</span>
            </h2>
            <div className="mt-6 font-display italic text-lg" style={{ color: 'rgba(31,24,18,0.6)' }}>
              "White is not a colour. White is the loudest argument the colours have ever had."
            </div>
          </div>

          <div className="col-span-12 md:col-span-7 md:col-start-6">
            {paragraphs.map((p, i) => (
              <motion.p
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-10%' }}
                transition={{ duration: 0.9, delay: 0.1 * i, ease: 'easeOut' }}
                className="font-display text-xl md:text-2xl leading-[1.5] mb-8 last:mb-0"
                style={{ color: 'rgba(31,24,18,0.92)', fontWeight: 400 }}
              >
                {i === 0 && <span className="font-display italic text-7xl md:text-8xl float-left mr-3 mt-1 leading-[0.85]" style={{ color: '#BE9B60', fontWeight: 400 }}>A</span>}
                {i === 0 ? p.slice(1) : p}
              </motion.p>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 1.2 }}
          className="mt-24 grid grid-cols-2 md:grid-cols-4 gap-8 pt-10"
          style={{ borderTop: '1px solid rgba(31,24,18,0.15)' }}
        >
          {[
            ['Medium', 'Crown glass · 60° wedge'],
            ['Source', 'Direct sunlight · 9:42'],
            ['Recorded on', 'Cold-press 300gsm'],
            ['Procedure', 'Single-pass observation'],
          ].map(([k, v]) => (
            <div key={k}>
              <div className="font-mono text-[10px] tracking-[0.4em] uppercase mb-2" style={{ color: 'rgba(31,24,18,0.45)' }}>{k}</div>
              <div className="font-display text-xl" style={{ color: '#1F1812', fontWeight: 400 }}>{v}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
