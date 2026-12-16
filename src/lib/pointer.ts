/** Mutable pointer store: read inside useFrame, never triggers a React render. nx/ny are -1..1, y up. */
export const pointer = { nx: 0, ny: 0, moved: false }

let users = 0
const onMove = (e: PointerEvent) => {
  if (e.pointerType === 'touch') return
  pointer.nx = (e.clientX / window.innerWidth) * 2 - 1
  pointer.ny = 1 - (e.clientY / window.innerHeight) * 2
  pointer.moved = true
}

export function listenPointer() {
  if (users++ === 0) window.addEventListener('pointermove', onMove, { passive: true })
  return () => {
    if (--users === 0) window.removeEventListener('pointermove', onMove)
  }
}

/** 0..1 progress of the hero scrolling out, written by ScrollTrigger, read by the paper shader. */
export const heroExit = { value: 0 }
