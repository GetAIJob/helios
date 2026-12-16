import { useCallback, useEffect, useRef, useState } from 'react'
import { lockScroll, unlockScroll } from '@/lib/scroll'

const links = [
  { href: '#manifesto', label: 'Manifesto' },
  { href: '#phenomena', label: 'Phenomena' },
  { href: '#atelier', label: 'Atelier' },
  { href: '#contact', label: 'Write' },
]

export default function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [time, setTime] = useState('')
  const [open, setOpen] = useState(false)
  const sentinel = useRef<HTMLDivElement>(null)
  const button = useRef<HTMLButtonElement>(null)
  const sheet = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setScrolled(!e.isIntersecting))
    io.observe(sentinel.current!)
    return () => io.disconnect()
  }, [])

  useEffect(() => {
    const update = () => {
      const d = new Date()
      setTime(`${String(d.getUTCHours()).padStart(2, '0')}:${String(d.getUTCMinutes()).padStart(2, '0')} UTC`)
    }
    update()
    const id = setInterval(update, 30_000)
    return () => clearInterval(id)
  }, [])

  const close = useCallback(() => setOpen(false), [])

  useEffect(() => {
    if (!open) return
    const behind = document.querySelectorAll('#main, #about-build, #site-footer, #brand')
    behind.forEach((el) => el.setAttribute('inert', ''))
    lockScroll()
    const trigger = button.current!
    const items = () => [trigger, ...sheet.current!.querySelectorAll<HTMLElement>('a')]
    items()[1]?.focus()
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') return close()
      if (e.key !== 'Tab') return
      const all = items()
      const i = all.indexOf(document.activeElement as HTMLElement)
      e.preventDefault()
      all[(i + (e.shiftKey ? -1 : 1) + all.length) % all.length].focus()
    }
    const wide = window.matchMedia('(min-width: 768px)')
    document.addEventListener('keydown', onKey)
    wide.addEventListener('change', close)
    window.addEventListener('hashchange', close)
    return () => {
      document.removeEventListener('keydown', onKey)
      wide.removeEventListener('change', close)
      window.removeEventListener('hashchange', close)
      behind.forEach((el) => el.removeAttribute('inert'))
      unlockScroll()
      trigger.focus({ preventScroll: true })
    }
  }, [open, close])

  return (
    <>
      <div ref={sentinel} aria-hidden="true" className="pointer-events-none absolute left-0 top-0 h-20 w-px" />
      <header className="fixed inset-x-0 top-0 z-50">
        <div
          aria-hidden="true"
          className={`absolute inset-0 transition-opacity duration-300 ${scrolled && !open ? 'opacity-100 backdrop-blur-md' : 'opacity-0'}`}
          style={{ background: 'linear-gradient(to bottom, rgba(245,241,232,0.96) 0%, rgba(245,241,232,0.9) 65%, rgba(245,241,232,0) 100%)' }}
        />
        <div className="relative flex items-center justify-between px-6 md:px-14 pb-4" style={{ paddingTop: 'calc(env(safe-area-inset-top) + 1rem)' }}>
          <a id="brand" href="#top" className="flex min-h-11 items-center gap-3">
            <span className="font-display italic text-2xl leading-8 text-ink">Helios</span>
            <span className="font-mono text-[10px] tracking-[0.4em] uppercase hidden lg:inline text-ink-meta">/ Vol. I</span>
          </a>

          <nav aria-label="Primary" className="hidden md:flex items-center gap-5 lg:gap-10 font-mono text-[10px] tracking-[0.4em] uppercase text-ink-meta">
            {links.map((l) => (
              <a key={l.href} href={l.href} className="draw-underline py-2">{l.label}</a>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-4 whitespace-nowrap font-mono text-[10px] tracking-[0.4em] uppercase text-ink-meta">
            <span aria-hidden="true" className="hidden lg:block w-[15ch] text-right whitespace-nowrap">{time}</span>
            <span aria-hidden="true" className="hidden lg:block w-px h-3 bg-ink/20" />
            <span className="text-gold-text">● Daylight</span>
          </div>

          <button
            ref={button}
            type="button"
            className="burger md:hidden flex h-11 w-11 flex-col items-center justify-center gap-1.5"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((v) => !v)}
          >
            <span />
            <span />
          </button>
        </div>
      </header>

      <div
        id="mobile-nav"
        ref={sheet}
        hidden={!open}
        className="sheet paper fixed inset-0 z-[48] overflow-y-auto bg-bg md:hidden"
        style={{ padding: 'calc(env(safe-area-inset-top) + 6rem) calc(env(safe-area-inset-right) + 1.5rem) calc(env(safe-area-inset-bottom) + 2rem) calc(env(safe-area-inset-left) + 1.5rem)' }}
        onClick={(e) => { if (e.target === e.currentTarget) close() }}
      >
        <nav aria-label="Mobile">
          {links.map((l, i) => (
            <a key={l.href} href={l.href} onClick={close} className="flex min-h-16 items-baseline justify-between border-b border-ink/15 py-4">
              <span className="font-display italic text-4xl text-ink">{l.label}</span>
              <span aria-hidden="true" className="font-mono text-[10px] tracking-[0.4em] text-ink-meta">0{i + 1}</span>
            </a>
          ))}
        </nav>
      </div>
    </>
  )
}
