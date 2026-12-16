import type { CSSProperties } from 'react'

const label = 'font-mono text-[10px] tracking-[0.4em] uppercase'

export default function Closing() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="relative py-32 md:py-56 px-6 md:px-14 overflow-hidden">
      <div aria-hidden="true" className="absolute inset-0 pointer-events-none" style={{ background: 'radial-gradient(ellipse at 50% 70%, rgba(190,155,96,0.10) 0%, transparent 60%)' }} />

      <div className="max-w-[80rem] mx-auto relative z-10">
        <div className={`${label} flex flex-wrap items-baseline justify-between gap-2 mb-24 text-ink-meta`}>
          <p>§ 05 — Colophon</p>
          <p>Towards a beginning</p>
        </div>

        <div data-reveal data-anim style={{ '--ry': '30px', '--dur': '1.2s' } as CSSProperties} className="text-center">
          <p className="font-display text-2xl md:text-3xl leading-relaxed mb-10 text-ink-body">
            For commissions, conversations,
            <br /> or to be sent the next plate —
          </p>
          <h2 id="contact-title" className="font-display font-normal text-6xl md:text-8xl lg:text-[9rem] leading-[0.9] tracking-[-0.04em] text-ink">
            <span className="italic text-prismatic">write</span> to the studio.
          </h2>
        </div>

        <div data-reveal style={{ '--rd': '0.3s' } as CSSProperties} className="mt-20 flex justify-center">
          <a
            href="https://risesitelab.com/#contact"
            target="_blank"
            rel="noopener"
            data-cursor="pointer"
            className="flex min-h-11 items-center border border-ink-meta px-8 py-5 transition-colors hover:bg-gold/15"
          >
            <span className="font-display font-normal text-2xl md:text-3xl text-ink">Contact the studio ↗</span>
          </a>
        </div>

        <div data-reveal data-anim style={{ '--ry': '0px', '--rd': '0.6s' } as CSSProperties} className="mt-32 flex flex-col items-center gap-4">
          <div aria-hidden="true" className="chromatic-line w-48" />
          <div aria-hidden="true" className="font-display italic text-prismatic text-3xl">H</div>
          <p className={`${label} text-center text-ink-meta`}>End of Vol. I · Phenomena I — V</p>
        </div>
      </div>
    </section>
  )
}
