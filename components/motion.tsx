'use client'
import { useEffect } from 'react'
import gsap from 'gsap'
import { Draggable } from 'gsap/Draggable'

export function Motion() {
  useEffect(() => {
    gsap.registerPlugin(Draggable)
    const ctx = gsap.context(() => {
      gsap.to('.win svg.lucide, .engine-branch svg, .flow-icon svg', { y: -6, duration: 1.8, repeat: -1, yoyo: true, ease: 'sine.inOut', stagger: { each: .15, from: 'random' } })
      Draggable.create('.principle, .repo, .profile-console, .lab-feature, .terminal-card, .timeline-item, .status-panel, .build-card, .message', {
        type: 'x,y', edgeResistance: .65, zIndexBoost: true, cursor: 'grab', activeCursor: 'grabbing',
        onPress() { gsap.to(this.target, { scale: 1.04, boxShadow: '0 30px 80px rgba(139,92,246,.35)', duration: .25 }) },
        onRelease() { gsap.to(this.target, { x: 0, y: 0, scale: 1, boxShadow: '0 0 0 rgba(0,0,0,0)', duration: 1.1, ease: 'elastic.out(1,.5)' }) },
      })
      document.querySelectorAll<HTMLElement>('.button, .chips button, .engine-branch button, .prompt-list button').forEach(b => {
        b.addEventListener('pointermove', e => { const r = b.getBoundingClientRect(); gsap.to(b, { x: (e.clientX - r.left - r.width / 2) * .25, y: (e.clientY - r.top - r.height / 2) * .25, duration: .3 }) })
        b.addEventListener('pointerleave', () => gsap.to(b, { x: 0, y: 0, duration: .6, ease: 'elastic.out(1,.4)' }))
      })
    })
    return () => ctx.revert()
  }, [])
  return null
}
