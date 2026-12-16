const head = 'mb-2 text-ink'

export default function Footer() {
  return (
    <footer id="site-footer" className="relative px-6 md:px-14 pb-20 pt-20">
      <div className="hairline mb-10" />
      <div className="max-w-[88rem] mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 font-mono text-[10px] tracking-[0.4em] uppercase text-ink-meta">
        <div>
          <div className={head}>Helios — by GrowthSite</div>
          <div>North-facing</div>
        </div>
        <div>
          <div className={head}>Colophon</div>
          <div>Set in Cormorant Garamond &amp; JetBrains Mono</div>
        </div>
        <div>
          <div className={head}>Build</div>
          <div>R3F · GSAP · paper grain · 1 prism</div>
        </div>
        <div className="md:text-right">
          <div className={head}>© MMXXVI</div>
          <div>All rights, gently, reserved.</div>
        </div>
      </div>
      <p className="text-center mt-8 font-mono text-[11px] text-ink-meta">
        Built by{' '}
        <a href="https://risesitelab.com/" target="_blank" rel="noopener" className="inline-block py-1.5 underline">
          GrowthSite
        </a>
      </p>
    </footer>
  )
}
