import { Canvas } from '@react-three/fiber'
import * as THREE from 'three'
import { Prism, IncidentBeam, SpectrumFan, DustField, GoldHalo, StageBackdrop } from './Prism'
import type { MousePosition } from '@/hooks/useMousePosition'

/**
 * HELIOS hero — a luminous study scene.
 *
 * High-key strategy:
 *   - Canvas paints a soft warm-taupe stage backdrop that flows into the
 *     ivory page bg via a radial-mask gradient overlay in Hero.tsx.
 *   - This gives the glass prism + dispersion fan a stable contrast to
 *     register against. Pure-transparent canvas on a near-white page made
 *     the prism invisible.
 *   - No HDR Environment, no postprocessing Bloom — five-light setup is
 *     enough variation for the prism's transmission material to read.
 */
export default function HeroScene({ mouse }: { mouse: MousePosition }) {
  return (
    <Canvas
      camera={{ position: [0, 0, 5.0], fov: 42 }}
      dpr={[1, 1.5]}
      gl={{
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
        toneMapping: THREE.ACESFilmicToneMapping,
        toneMappingExposure: 1.05,
      }}
    >
      <fog attach="fog" args={['#E8DDC4', 7, 18]} />

      {/* Studio lighting — north-facing room aesthetic */}
      <ambientLight intensity={0.85} />
      <directionalLight position={[3, 4, 2]} intensity={1.05} color="#FFF6E2" />
      <pointLight position={[-3, -2, 1]} intensity={0.55} color="#BE9B60" />
      <pointLight position={[2.5, 1, 2]} intensity={0.45} color="#FFFFFF" />
      <pointLight position={[0, 3, -1]} intensity={0.35} color="#D4B97D" />

      <StageBackdrop />
      <GoldHalo />
      <IncidentBeam />
      <Prism mouse={mouse} />
      <SpectrumFan />
      <DustField count={260} />
    </Canvas>
  )
}
