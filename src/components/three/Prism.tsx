import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import type { MousePosition } from '@/hooks/useMousePosition'

/**
 * The HELIOS centerpiece.
 *
 * A glass triangular prism rotates at scene center, suspended in a
 * warm-taupe stage. A single white incident beam strikes its face from
 * the upper left. Six saturated coloured beams fan outward from the
 * lower right — the dispersion. Dust drifts through the spectrum.
 *
 * High-key palette tuning notes:
 *   - Bright pages flatten low-opacity emissives. Beams use opacity 0.92+
 *     with two-layer construction (outer wide halo + inner crisp core).
 *   - Glass transmission alone is invisible on cream bg; gold wireframe
 *     contour at 0.55 opacity provides the silhouette.
 */

/* ─────────────────────────── PRISM ─────────────────────────── */

export function Prism({ mouse }: { mouse: MousePosition }) {
  const groupRef = useRef<THREE.Group>(null)
  const glassRef = useRef<THREE.Mesh>(null)
  const wireRef  = useRef<THREE.Mesh>(null)
  const wire2Ref = useRef<THREE.Mesh>(null)

  useFrame((state) => {
    if (!groupRef.current) return
    const t = state.clock.getElapsedTime()
    // gentle parallax — slower than NOCTURNE, more meditative
    groupRef.current.rotation.y +=
      (mouse.normalizedX * 0.35 + t * 0.05 - groupRef.current.rotation.y) * 0.04
    groupRef.current.rotation.x +=
      (-mouse.normalizedY * 0.22 + Math.sin(t * 0.22) * 0.05 - groupRef.current.rotation.x) * 0.04

    if (glassRef.current) {
      const mat = glassRef.current.material as THREE.MeshPhysicalMaterial
      // Subtle breathing of the chromatic dispersion
      mat.dispersion = 1.4 + Math.sin(t * 0.7) * 0.4
    }
    if (wireRef.current) {
      wireRef.current.rotation.z = t * 0.04
      const mat = wireRef.current.material as THREE.MeshBasicMaterial
      mat.opacity = 0.50 + Math.sin(t * 0.9) * 0.10
    }
    if (wire2Ref.current) {
      wire2Ref.current.rotation.z = -t * 0.06
    }
  })

  return (
    <group ref={groupRef}>
      {/* Outer wireframe halo — wider gold contour */}
      <mesh ref={wireRef}>
        <cylinderGeometry args={[1.42, 1.42, 1.65, 3, 1, false]} />
        <meshBasicMaterial color="#BE9B60" wireframe transparent opacity={0.50} />
      </mesh>

      {/* Inner wireframe — slightly larger than glass for edge definition */}
      <mesh ref={wire2Ref}>
        <cylinderGeometry args={[1.07, 1.07, 1.42, 3, 1, false]} />
        <meshBasicMaterial color="#8B6F3E" wireframe transparent opacity={0.55} />
      </mesh>

      {/* The glass prism — triangular */}
      <mesh ref={glassRef}>
        <cylinderGeometry args={[1.05, 1.05, 1.4, 3, 1, false]} />
        <meshPhysicalMaterial
          color="#F4ECDC"
          metalness={0}
          roughness={0.10}
          transmission={0.78}
          thickness={1.5}
          ior={1.52}
          attenuationColor="#D4B97D"
          attenuationDistance={2.2}
          clearcoat={1}
          clearcoatRoughness={0.04}
          envMapIntensity={1.3}
          dispersion={1.5}
          specularIntensity={1.4}
          transparent
          opacity={0.92}
        />
      </mesh>

      {/* Tiny luminous core */}
      <mesh>
        <sphereGeometry args={[0.12, 24, 24]} />
        <meshStandardMaterial color="#FFFFFF" emissive="#FFE9C2" emissiveIntensity={2.2} transparent opacity={0.85} />
      </mesh>
    </group>
  )
}

/* ─────────────────── INCIDENT WHITE BEAM ─────────────────── */

export function IncidentBeam() {
  const innerRef = useRef<THREE.Mesh>(null)
  const haloRef  = useRef<THREE.Mesh>(null)
  useFrame((state) => {
    const t = state.clock.getElapsedTime()
    if (innerRef.current) {
      const m = innerRef.current.material as THREE.MeshBasicMaterial
      m.opacity = 0.85 + Math.sin(t * 1.6) * 0.05
    }
    if (haloRef.current) {
      const m = haloRef.current.material as THREE.MeshBasicMaterial
      m.opacity = 0.30 + Math.sin(t * 1.6) * 0.05
    }
  })
  return (
    <group position={[-1.6, 1.0, 0]} rotation={[0, 0, -Math.PI / 4.6]}>
      {/* outer halo */}
      <mesh ref={haloRef} position={[-2.1, 0, 0]}>
        <cylinderGeometry args={[0.075, 0.075, 4.2, 16, 1, true]} />
        <meshBasicMaterial color="#FFFFFF" transparent opacity={0.30} blending={THREE.AdditiveBlending} depthWrite={false} />
      </mesh>
      {/* crisp inner core */}
      <mesh ref={innerRef} position={[-2.1, 0, 0]}>
        <cylinderGeometry args={[0.022, 0.022, 4.2, 16, 1, true]} />
        <meshBasicMaterial color="#FFFFFF" transparent opacity={0.90} blending={THREE.AdditiveBlending} depthWrite={false} />
      </mesh>
    </group>
  )
}

/* ───────────────────── SPECTRUM FAN ────────────────────── */

const SPECTRUM = [
  { color: '#DB5C5C', angle: -0.34 }, // red
  { color: '#E0954B', angle: -0.20 }, // amber
  { color: '#D9C26E', angle: -0.07 }, // yellow
  { color: '#6FAE8E', angle:  0.07 }, // jade
  { color: '#5B96C8', angle:  0.20 }, // azure
  { color: '#9C7BC8', angle:  0.34 }, // violet
]

export function SpectrumFan() {
  const groupRef = useRef<THREE.Group>(null)
  useFrame((state) => {
    if (!groupRef.current) return
    const t = state.clock.getElapsedTime()
    // each beam is a group of two cylinders; we breathe both layers together
    groupRef.current.children.forEach((child, i) => {
      child.children.forEach((mesh, layerIdx) => {
        const m = (mesh as THREE.Mesh).material as THREE.MeshBasicMaterial
        const baseOpacity = layerIdx === 0 ? 0.45 : 0.85   // halo : core
        const variance   = layerIdx === 0 ? 0.15 : 0.10
        m.opacity = baseOpacity + Math.sin(t * 0.8 + i * 0.5) * variance
      })
    })
  })
  return (
    <group ref={groupRef} position={[0.55, -0.05, 0]}>
      {SPECTRUM.map(({ color, angle }, i) => (
        <group key={i} rotation={[0, 0, angle]}>
          {/* outer halo cylinder — wider, more transparent */}
          <mesh position={[2.4, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.05, 0.20, 4.6, 20, 1, true]} />
            <meshBasicMaterial color={color} transparent opacity={0.45} blending={THREE.AdditiveBlending} depthWrite={false} />
          </mesh>
          {/* crisp inner cylinder — narrow, saturated */}
          <mesh position={[2.4, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.018, 0.075, 4.6, 16, 1, true]} />
            <meshBasicMaterial color={color} transparent opacity={0.90} blending={THREE.AdditiveBlending} depthWrite={false} />
          </mesh>
        </group>
      ))}
    </group>
  )
}

/* ────────────────────── DUST FIELD ─────────────────────── */

export function DustField({ count = 240 }: { count?: number }) {
  const pointsRef = useRef<THREE.Points>(null)

  const positions = useMemo(() => {
    const p = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      const inBeam = Math.random() > 0.45
      if (inBeam) {
        p[i * 3]     = 0.5 + Math.random() * 4.2
        p[i * 3 + 1] = -0.5 + (Math.random() - 0.5) * 2.0
        p[i * 3 + 2] = (Math.random() - 0.5) * 1.6
      } else {
        const r = 2.5 + Math.random() * 5
        const phi = Math.acos(2 * Math.random() - 1)
        const theta = Math.random() * Math.PI * 2
        p[i * 3]     = r * Math.sin(phi) * Math.cos(theta)
        p[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta)
        p[i * 3 + 2] = r * Math.cos(phi) - 1
      }
    }
    return p
  }, [count])

  useFrame((state) => {
    if (!pointsRef.current) return
    const t = state.clock.getElapsedTime()
    pointsRef.current.rotation.y = t * 0.012
    pointsRef.current.rotation.x = Math.sin(t * 0.05) * 0.06
  })

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        color="#8B6F3E"
        size={0.030}
        sizeAttenuation
        transparent
        opacity={0.75}
        depthWrite={false}
        blending={THREE.NormalBlending}
      />
    </points>
  )
}

/* ────────────────── SOFT GOLD HALO BACKDROP ────────────────── */

export function GoldHalo() {
  const ref = useRef<THREE.Mesh>(null)
  useFrame((state) => {
    if (!ref.current) return
    const t = state.clock.getElapsedTime()
    ref.current.scale.setScalar(2.6 + Math.sin(t * 0.45) * 0.18)
    const mat = ref.current.material as THREE.MeshBasicMaterial
    mat.opacity = 0.10 + Math.sin(t * 0.3) * 0.03
  })
  return (
    <mesh ref={ref} position={[0, 0, -1.8]}>
      <sphereGeometry args={[1, 32, 32]} />
      <meshBasicMaterial
        color="#D4B97D"
        transparent
        opacity={0.10}
        side={THREE.BackSide}
        blending={THREE.NormalBlending}
        depthWrite={false}
      />
    </mesh>
  )
}

/* ─── STAGE BACKDROP ──────────────────────────────────────────
 * A soft warm taupe disc sitting behind the prism — gives the
 * glass + spectrum the contrast they need on a bright page.
 * Rendered as a large radial sphere from the inside.
 */
export function StageBackdrop() {
  return (
    <mesh position={[0, 0, -3.5]}>
      <planeGeometry args={[18, 14]} />
      <meshBasicMaterial color="#E8DDC4" transparent opacity={1} depthWrite={false} />
    </mesh>
  )
}
