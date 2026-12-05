'use client'
import { useEffect, useRef } from 'react'
import { SiHtml5, SiCss, SiJavascript, SiTypescript, SiReact, SiNextdotjs, SiNodedotjs, SiPython, SiDjango, SiMongodb, SiPostgresql, SiMysql } from 'react-icons/si'

const rings = [
  { r: 150, dur: 16, items: [[SiHtml5, '#e34f26'], [SiCss, '#1572b6'], [SiJavascript, '#f7df1e']] },
  { r: 255, dur: 26, items: [[SiTypescript, '#3178c6'], [SiReact, '#61dafb'], [SiNextdotjs, '#ffffff'], [SiNodedotjs, '#5fa04e']] },
  { r: 360, dur: 40, items: [[SiPython, '#ffd43b'], [SiDjango, '#44b78b'], [SiMongodb, '#47a248'], [SiPostgresql, '#4f8bc9'], [SiMysql, '#00758f']] },
] as const

export function Cosmos() {
  const ref = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const cv = ref.current!, ctx = cv.getContext('2d')!
    let w = 0, h = 0, raf = 0, mx = 0, my = 0, sy = 0
    const stars = Array.from({ length: 180 }, () => ({ x: Math.random(), y: Math.random(), z: Math.random() * 1.6 + .3, t: Math.random() * 6 }))
    const resize = () => { w = cv.width = innerWidth; h = cv.height = innerHeight }
    const move = (e: PointerEvent) => { mx = e.clientX / w - .5; my = e.clientY / h - .5 }
    const scroll = () => { sy = scrollY }
    const draw = (t: number) => {
      ctx.clearRect(0, 0, w, h); const L = document.documentElement.dataset.theme === 'light'
      for (const s of stars) {
        const x = ((s.x * w - mx * 30 * s.z) % w + w) % w
        const y = ((s.y * h - sy * .08 * s.z - my * 30 * s.z) % h + h) % h
        ctx.globalAlpha = .35 + .65 * Math.abs(Math.sin(t / 1200 + s.t))
        ctx.fillStyle = s.z > 1.4 ? '#8b5cf6' : L ? '#4338ca' : '#fff'
        ctx.beginPath(); ctx.arc(x, y, s.z * .8, 0, 7); ctx.fill()
      }
      raf = requestAnimationFrame(draw)
    }
    resize(); scroll(); raf = requestAnimationFrame(draw)
    addEventListener('resize', resize); addEventListener('pointermove', move); addEventListener('scroll', scroll, { passive: true })
    return () => { cancelAnimationFrame(raf); removeEventListener('resize', resize); removeEventListener('pointermove', move); removeEventListener('scroll', scroll) }
  }, [])
  return <div className="cosmos" aria-hidden="true">
    <canvas ref={ref} />
    <div className="nebula" />
    <div className="orbit-system">
      <div className="sun">MS</div>
      {rings.map((ring, i) => <div className="ring" key={i} style={{ width: ring.r * 2, height: ring.r * 2, ['--dur' as string]: `${ring.dur}s`, animationDirection: i === 1 ? 'reverse' : 'normal', ['--rev' as string]: i === 1 ? 'normal' : 'reverse', ['--c' as string]: '#8b5cf6' }}>
        {ring.items.map(([Icon, col], j) => <span className="planet" key={j} style={{ ['--a' as string]: `${(360 / ring.items.length) * j}deg`, ['--pc' as string]: col }}><i><Icon /></i></span>)}
      </div>)}
    </div>
  </div>
}
