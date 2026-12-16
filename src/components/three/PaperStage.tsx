import { useEffect, useMemo } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { palette } from '@/lib/palette'
import { heroExit, pointer } from '@/lib/pointer'

const vertex = /* glsl */ `
void main() { gl_Position = vec4(position.xy, 0.999, 1.0); }
`

const fragment = /* glsl */ `
uniform float uTime, uExit, uLightAngle, uGrain;
uniform vec2 uResolution, uPointer;
uniform vec3 uPaper, uPaperHigh, uFiber, uGold, uAmber, uAzure;

float hash(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float vnoise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y);
}
float fbm(vec2 p) {
  float a = 0.5, s = 0.0;
  for (int i = 0; i < OCTAVES; i++) { s += a * vnoise(p); p = p * 2.03 + 17.1; a *= 0.5; }
  return s;
}
// fibres (stretched noise) plus a fine tooth
float height(vec2 p) { return fbm(p * vec2(180.0, 60.0)) * 0.6 + fbm(p * 420.0) * 0.4; }

void main() {
  vec2 uv = gl_FragCoord.xy / uResolution;
  vec2 p = uv * vec2(uResolution.x / uResolution.y, 1.0);
  float h = height(p);
  // bump from screen-space derivatives: one height evaluation per pixel
  vec3 n = normalize(vec3(-dFdx(h) * 6.0, -dFdy(h) * 6.0, 1.0));
  vec3 light = normalize(vec3(cos(uLightAngle), sin(uLightAngle), 0.35));
  float rake = clamp(dot(n, light), 0.0, 1.0);
  float spot = smoothstep(0.75, 0.0, distance(uv, uPointer));
  vec3 col = mix(uPaper, uPaperHigh, clamp(rake * (0.35 + 0.65 * spot), 0.0, 1.0));
  col = mix(col, uFiber, (h - 0.47) * uGrain * 0.22);
  col = mix(col, uGold, 0.05 * spot);
  // faint spectral fringe along the incident beam (upper left to the prism)
  vec2 a = vec2(0.02, 0.95), b = vec2(0.47, 0.55);
  float t = clamp(dot(uv - a, b - a) / dot(b - a, b - a), 0.0, 1.0);
  float d = dot(uv - a - (b - a) * t, normalize(vec2(b.y - a.y, a.x - b.x)));
  float fringe = exp(-pow(abs(d) / 0.035, 2.0)) * (0.8 + 0.2 * sin(uTime * 0.8));
  col = mix(col, d > 0.0 ? uAmber : uAzure, fringe * smoothstep(0.004, 0.03, abs(d)) * 0.10);
  // warm vignette
  col *= 1.0 - 0.10 * smoothstep(0.45, 1.0, distance(uv, vec2(0.5, 0.55)));
  // afterimage as the hero leaves: ember decaying into cobalt
  float ex = smoothstep(0.0, 1.0, uExit);
  col = mix(col, mix(uAmber, uAzure, ex), 0.14 * sin(3.14159 * ex) * smoothstep(0.9, 0.0, distance(uv, vec2(0.5, 0.4))));
  gl_FragColor = vec4(col, 1.0);
  #include <colorspace_fragment>
}
`

const BASE_ANGLE = 2.35 // light from the upper left

/** One clip-space quad: procedural paper grain, a raking light and the exit afterimage. */
export default function PaperStage({ coarse, still }: { coarse: boolean; still: boolean }) {
  const gl = useThree((s) => s.gl)
  const size = useThree((s) => s.size)
  const invalidate = useThree((s) => s.invalidate)

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uExit: { value: 0 },
      uLightAngle: { value: BASE_ANGLE },
      uGrain: { value: 0.55 },
      uResolution: { value: new THREE.Vector2(1, 1) },
      uPointer: { value: new THREE.Vector2(0.5, 0.55) },
      uPaper: { value: new THREE.Color(palette.paper) },
      uPaperHigh: { value: new THREE.Color(palette.paperHigh) },
      uFiber: { value: new THREE.Color(palette.fiber) },
      uGold: { value: new THREE.Color(palette.gold) },
      uAmber: { value: new THREE.Color(palette.amber) },
      uAzure: { value: new THREE.Color(palette.azure) },
    }),
    [],
  )
  const defines = useMemo(() => ({ OCTAVES: coarse ? 2 : 4 }), [coarse])
  const target = useMemo(() => new THREE.Vector2(), [])

  useEffect(() => {
    gl.getDrawingBufferSize(uniforms.uResolution.value)
    invalidate()
  }, [gl, size, uniforms, invalidate])

  useFrame((_, dt) => {
    const u = uniforms
    if (still) {
      u.uTime.value = 4.2
      u.uExit.value = 0
      u.uPointer.value.set(0.5, 0.55)
      u.uLightAngle.value = BASE_ANGLE
      return
    }
    const step = Math.min(dt, 0.05)
    u.uTime.value += step
    u.uExit.value = heroExit.value
    if (pointer.moved) {
      u.uPointer.value.lerp(target.set((pointer.nx + 1) / 2, (pointer.ny + 1) / 2), 1 - Math.exp(-6 * step))
      u.uLightAngle.value = BASE_ANGLE - 0.15 * (u.uPointer.value.x * 2 - 1)
    }
  })

  return (
    <mesh renderOrder={-10} frustumCulled={false}>
      <planeGeometry args={[2, 2]} />
      <shaderMaterial vertexShader={vertex} fragmentShader={fragment} uniforms={uniforms} defines={defines} depthTest={false} depthWrite={false} toneMapped={false} />
    </mesh>
  )
}
