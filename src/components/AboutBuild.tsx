const stack = [
  'React 18 and Vite, pre-rendered to static HTML',
  'React Three Fiber and three.js',
  'GSAP with ScrollTrigger for the plate sequence',
  'A custom paper-grain shader',
  'Cormorant Garamond and JetBrains Mono',
]

export default function AboutBuild() {
  return (
    <section id="about-build" aria-labelledby="about-build-title" className="px-6 md:px-14 pt-16">
      <div className="mx-auto max-w-[68ch] border-t border-ink/15 pt-12 text-lg leading-relaxed font-normal text-ink-meta">
        <h2 id="about-build-title" className="font-mono text-[11px] tracking-[0.3em] uppercase text-ink mb-6">About this build — Architecture &amp; Stack</h2>
        <p>
          HELIOS is an editorial homepage concept for a studio that wants its work to feel authored rather than templated. A paper-grain ivory canvas, a prism that disperses light in real time and a manifesto voice set the tone, then five numbered plates explain the phenomena of refraction, dispersion, iridescence, penumbra and eclipse. The purpose is to show that a 3D hero can carry a brand story without hiding the content.
        </p>
        <p className="mt-6 font-mono text-[10px] tracking-[0.4em] uppercase text-ink">Stack</p>
        <ul className="mt-3 list-disc pl-5">
          {stack.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ul>
        <p className="mt-6">
          The scene renders on a canvas while all headings and copy stay in real HTML. On small screens the corner labels stack into a single column, a menu replaces the navigation and the plates read as a vertical sequence. With prefers-reduced-motion the prism settles on a still frame and the animation loop stops. Small labels are set at AA contrast on ivory.
        </p>
        <p className="mt-6">
          Looking for a high-craft 3D homepage?{' '}
          <a href="https://risesitelab.com/#contact" target="_blank" rel="noopener" className="inline-block py-1 underline text-ink">Contact GrowthSite</a>
        </p>
      </div>
    </section>
  )
}
