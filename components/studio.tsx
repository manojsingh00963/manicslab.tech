'use client'
import { useEffect, useRef } from 'react'
import * as THREE from 'three'
import gsap from 'gsap'

const GAP = 42
export function Studio() {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const el = ref.current!, scene = new THREE.Scene()
    scene.fog = new THREE.FogExp2(0x050507, 0.018)
    const cam = new THREE.PerspectiveCamera(65, innerWidth / innerHeight, .1, 400); cam.position.set(0, 2, 12)
    const low = innerWidth < 800 || (navigator.hardwareConcurrency || 8) <= 4
    const gl = new THREE.WebGLRenderer({ alpha: true, antialias: true }); gl.setPixelRatio(low ? 1 : Math.min(devicePixelRatio, 2)); gl.setSize(innerWidth, innerHeight); el.appendChild(gl.domElement)
    const cols = [0x3b82f6, 0x8b5cf6, 0xfacc15], spinners: THREE.Object3D[] = []
    const grid = new THREE.GridHelper(600, 120, 0x8b5cf6, 0x1e1b4b); grid.position.set(0, -4, -250); scene.add(grid)
    const ceil = grid.clone(); ceil.position.y = 14; scene.add(ceil)
    for (let n = 0; n < 12; n++) {
      const z = -n * GAP, c = cols[n % 3]
      // archway portal
      const arch = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(22, 18, .6)), new THREE.LineBasicMaterial({ color: c })); arch.position.set(0, 5, z - 14); scene.add(arch)
      // library shelves with books both sides
      for (const side of [-1, 1]) for (let r = 0; r < (low ? 2 : 4); r++) for (let b = 0; b < (low ? 6 : 14); b++) {
        const h = 1.6 + Math.random() * 1.6, bk = new THREE.Mesh(new THREE.BoxGeometry(.5, h, 1.8), new THREE.MeshBasicMaterial({ color: cols[(b + r) % 3], transparent: true, opacity: .22 + Math.random() * .25 }))
        bk.position.set(side * 13, -3.5 + r * 4.2 + h / 2, z + 10 - b * .75 - 16); scene.add(bk)
        const e = new THREE.LineSegments(new THREE.EdgesGeometry(bk.geometry), new THREE.LineBasicMaterial({ color: cols[(b + r) % 3], transparent: true, opacity: .5 })); e.position.copy(bk.position); scene.add(e)
      }
      // floating holo core
      const core = new THREE.Mesh(new THREE.IcosahedronGeometry(2.2, 1), new THREE.MeshBasicMaterial({ color: c, wireframe: true })); core.position.set(0, 3, z - 6); scene.add(core); spinners.push(core)
      const ring = new THREE.Mesh(new THREE.TorusGeometry(3.6, .04, 8, 80), new THREE.MeshBasicMaterial({ color: c })); ring.position.copy(core.position); scene.add(ring); spinners.push(ring)
    }
    let mx = 0, my = 0, idx = 0; const base = { x: 0, look: 0 }, side = [0, -8, 0, 8]
    const move = (e: PointerEvent) => { mx = e.clientX / innerWidth - .5; my = e.clientY / innerHeight - .5 }
    const go = (e: Event) => { const prev = idx; idx = (e as CustomEvent).detail; const far = Math.abs(idx - prev) > 1, d = far ? 2.4 : 1.6, sx = side[idx % 4]
      gsap.to(cam.position, { z: -idx * GAP + 12, duration: d, ease: far ? 'expo.inOut' : 'power3.inOut' }); gsap.to(base, { x: sx, look: sx * 2.2, duration: d, ease: 'power3.inOut' })
      gsap.fromTo(cam, { fov: far ? 125 : 90 }, { fov: 65, duration: d, ease: 'power3.out', onUpdate: () => cam.updateProjectionMatrix() }) }
    const resize = () => { cam.aspect = innerWidth / innerHeight; cam.updateProjectionMatrix(); gl.setSize(innerWidth, innerHeight) }
    const applyTheme = () => { const l = document.documentElement.dataset.theme === 'light'; (scene.fog as THREE.FogExp2).color.set(l ? 0xf4f5fb : 0x050507); (scene.fog as THREE.FogExp2).density = l ? .012 : .018 }
    let raf = 0; const clock = new THREE.Clock()
    const loop = () => { const t = clock.getElapsedTime(); spinners.forEach((s, i) => { s.rotation.y = t * .4 + i; s.rotation.x = t * .25 }); cam.position.x += (base.x + mx * 4 - cam.position.x) * .06; cam.position.y += (2 - my * 3 - cam.position.y) * .04; cam.lookAt(base.look + mx * 3, 2, cam.position.z - 20); gl.render(scene, cam); raf = requestAnimationFrame(loop) }
    loop(); addEventListener('pointermove', move); addEventListener('scene', go); addEventListener('theme', applyTheme); applyTheme(); addEventListener('resize', resize)
    return () => { cancelAnimationFrame(raf); removeEventListener('pointermove', move); removeEventListener('scene', go); removeEventListener('theme', applyTheme); removeEventListener('resize', resize); gl.dispose(); el.innerHTML = '' }
  }, [])
  return <div className="studio" ref={ref} aria-hidden="true" />
}
