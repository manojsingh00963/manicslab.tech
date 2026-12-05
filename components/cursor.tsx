'use client'
import { useEffect, useRef } from 'react'
import gsap from 'gsap'

const DRAG = '.principle,.repo,.profile-console,.lab-feature,.terminal-card,.timeline-item,.status-panel,.build-card,.message'
export function Cursor() {
  const dot = useRef<HTMLDivElement>(null), ring = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (!matchMedia('(pointer:fine)').matches) return
    const dx = gsap.quickTo(dot.current, 'x', { duration: .08 }), dy = gsap.quickTo(dot.current, 'y', { duration: .08 })
    const rx = gsap.quickTo(ring.current, 'x', { duration: .45, ease: 'power3' }), ry = gsap.quickTo(ring.current, 'y', { duration: .45, ease: 'power3' })
    const move = (e: PointerEvent) => { dx(e.clientX); dy(e.clientY); rx(e.clientX); ry(e.clientY) }
    const over = (e: PointerEvent) => { const t = e.target as HTMLElement; document.body.dataset.cur = t.closest('input,textarea') ? 'text' : t.closest('a,button') ? 'link' : t.closest(DRAG) ? 'drag' : '' }
    const down = () => { document.body.classList.add('cur-down'); gsap.fromTo(ring.current, { scale: 1.8 }, { scale: 1, duration: .5, ease: 'expo.out' }) }
    const up = () => document.body.classList.remove('cur-down')
    addEventListener('pointermove', move); addEventListener('pointerover', over); addEventListener('pointerdown', down); addEventListener('pointerup', up)
    return () => { removeEventListener('pointermove', move); removeEventListener('pointerover', over); removeEventListener('pointerdown', down); removeEventListener('pointerup', up) }
  }, [])
  return <><div className="cur-dot" ref={dot}><i /><i /></div><div className="cur-ring" ref={ring} /></>
}
