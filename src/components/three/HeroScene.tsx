import { useEffect, useRef, useState } from 'react'
import { Canvas } from '@react-three/fiber'
import * as THREE from 'three'
import { Prism, IncidentBeam, SpectrumFan, DustField, GoldHalo, SceneClock } from './Prism'
import PaperStage from './PaperStage'
import { useMediaQuery, usePrefersReducedMotion } from '@/lib/media'
import { listenPointer } from '@/lib/pointer'

/**
 * HELIOS hero — a luminous study scene.
 * The paper shader is the stage; the glass prism, beams and dust sit on it.
 * The loop stops under reduced motion (one still frame), off-screen and in hidden tabs.
 */
export default function HeroScene() {
  const wrap = useRef<HTMLDivElement>(null)
  const still = usePrefersReducedMotion()
  const coarse = useMediaQuery('(pointer: coarse)')
  const [visible, setVisible] = useState(true)

  useEffect(() => {
    let inView = true
    const sync = () => setVisible(inView && !document.hidden)
    const io = new IntersectionObserver(
      ([e]) => {
        inView = e.intersectionRatio >= 0.1
        sync()
      },
      { threshold: [0, 0.1] },
    )
    io.observe(wrap.current!)
    document.addEventListener('visibilitychange', sync)
    return () => {
      io.disconnect()
      document.removeEventListener('visibilitychange', sync)
    }
  }, [])

  useEffect(() => (still ? undefined : listenPointer()), [still])

  return (
    <div ref={wrap} className="h-full w-full">
      <Canvas
        frameloop={still ? 'demand' : visible ? 'always' : 'never'}
        camera={{ position: [0, 0, 5.0], fov: 42 }}
        dpr={coarse ? [1, 1.25] : [1, 1.75]}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: 'high-performance',
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.05,
        }}
        onCreated={({ gl }) => gl.domElement.addEventListener('webglcontextlost', (e) => e.preventDefault())}
      >
        <SceneClock still={still} />
        <fog attach="fog" args={['#E8DDC4', 7, 18]} />

        {/* Studio lighting — north-facing room aesthetic */}
        <ambientLight intensity={0.85} />
        <directionalLight position={[3, 4, 2]} intensity={1.05} color="#FFF6E2" />
        <pointLight position={[-3, -2, 1]} intensity={0.55} color="#BE9B60" />
        <pointLight position={[2.5, 1, 2]} intensity={0.45} color="#FFFFFF" />
        <pointLight position={[0, 3, -1]} intensity={0.35} color="#D4B97D" />

        <PaperStage coarse={coarse} still={still} />
        <GoldHalo />
        <IncidentBeam />
        <Prism still={still} />
        <SpectrumFan />
        <DustField count={coarse ? 120 : 260} />
      </Canvas>
    </div>
  )
}
