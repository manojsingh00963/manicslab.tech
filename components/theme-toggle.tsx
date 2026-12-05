'use client'
import { useEffect, useRef, useState } from 'react'
import { Moon, Sun } from 'lucide-react'
import gsap from 'gsap'

export function ThemeToggle() {
  const [light, setLight] = useState(false); const btn = useRef<HTMLButtonElement>(null)
  const apply = (l: boolean) => { document.documentElement.dataset.theme = l ? 'light' : 'dark'; dispatchEvent(new Event('theme')) }
  useEffect(() => { let l = false; try { l = localStorage.getItem('theme') === 'light' } catch {} setLight(l); apply(l) }, [])
  const toggle = () => {
    const l = !light; setLight(l); apply(l); try { localStorage.setItem('theme', l ? 'light' : 'dark') } catch {}
    gsap.fromTo(btn.current, { rotate: 0, scale: .6 }, { rotate: 360, scale: 1, duration: .8, ease: 'back.out(2)' })
    gsap.fromTo('.theme-flash', { opacity: .55, scale: 0 }, { opacity: 0, scale: 40, duration: 1, ease: 'power2.out' })
  }
  return <><span className="theme-flash" /><button ref={btn} className="theme-toggle" onClick={toggle} aria-label={light ? 'Switch to night mode' : 'Switch to day mode'} title={light ? 'Night mode' : 'Day mode'}>{light ? <Moon /> : <Sun />}</button></>
}
