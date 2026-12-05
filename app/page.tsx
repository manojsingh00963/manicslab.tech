'use client'

import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ThemeToggle } from '@/components/theme-toggle'
import { Cursor } from '@/components/cursor'
import { Studio } from '@/components/studio'
import { Cosmos } from '@/components/cosmos'
import { Motion } from '@/components/motion'
import {
  ArrowDown, ArrowUpRight, Bot, Braces, Check, ChevronRight, Circle,
  Cloud, Code2, Database, GitBranch, Globe2, Layers3, BriefcaseBusiness, Mail,
  Play, Radio, Download, Send, Server, Sparkles, Terminal, Workflow,
} from 'lucide-react'

const sections = [
  ['system', '01', 'SYSTEM'], ['stack', '02', 'STACK'], ['builds', '03', 'BUILDS'],
  ['production', '04', 'PRODUCTION'], ['thinking', '05', 'THINKING'], ['ai-lab', '06', 'AI LAB'],
  ['code-lab', '07', 'CODE LAB'], ['code', '08', 'CODE'], ['foundation', '09', 'FOUNDATION'],
  ['next', '10', 'NEXT'], ['connect', '11', 'CONNECT'],
] as const

const stack = [
  { name: 'FRONTEND', color: 'blue', icon: Layers3, items: ['React.js', 'Next.js', 'Redux', 'JavaScript', 'HTML5', 'CSS3'] },
  { name: 'BACKEND', color: 'purple', icon: Server, items: ['Node.js', 'Express.js', 'Django', 'REST APIs'] },
  { name: 'DATABASE', color: 'blue', icon: Database, items: ['SQL', 'MongoDB', 'PostgreSQL'] },
  { name: 'AI', color: 'purple', icon: Bot, items: ['Python', 'Machine Learning', 'NLP', 'LLM Integration'] },
  { name: 'MOBILE / MOTION', color: 'blue', icon: Workflow, items: ['React Native', 'Framer Motion', 'Three.js'] },
  { name: 'INFRASTRUCTURE', color: 'yellow', icon: Cloud, items: ['Docker', 'Linux', 'AWS', 'Nginx'] },
  { name: 'TOOLS', color: 'yellow', icon: Terminal, items: ['Git', 'GitHub', 'Postman', 'Vercel'] },
]

const projects = [
  { title: 'AI-POWERED TRANSLATOR', tech: 'PYTHON / ML / NLP', description: 'A language processing system that turns multilingual input into clear, contextual output.', steps: ['INPUT', 'LANGUAGE PROCESSING', 'TRANSLATION', 'OUTPUT'], color: 'purple', icon: Globe2 },
  { title: 'CODE SNIPPET SAVE', tech: 'REACT / NODE / MONGODB', description: 'A focused repository for capturing, organizing, and retrieving the code that makes products move.', steps: ['WRITE', 'TAG', 'STORE', 'REUSE'], color: 'blue', icon: Braces },
  { title: 'BLOG APPLICATION', tech: 'NEXT.JS / POSTGRESQL', description: 'A publishing system with a considered reading surface and a durable content layer.', steps: ['AUTHOR', 'PUBLISH', 'INDEX', 'READ'], color: 'yellow', icon: Radio },
  { title: 'WHATSAPP CHATBOT', tech: 'NODE / APIs / AUTOMATION', description: 'A conversational automation layer that connects people to useful answers at the right moment.', steps: ['MESSAGE', 'ROUTE', 'REASON', 'RESPOND'], color: 'purple', icon: Bot },
]

const EMAIL = 'manoj@example.com' // <- put your real email here

function ContactForm() {
  return <form className="contact-form" onSubmit={e => { e.preventDefault(); const f = new FormData(e.currentTarget); location.href = `mailto:${EMAIL}?subject=${encodeURIComponent('Hello from ' + f.get('name'))}&body=${encodeURIComponent(String(f.get('message')) + '\n\n' + f.get('email'))}` }}>
    <input name="name" required placeholder="Your name" /><input name="email" type="email" required placeholder="Your email" /><textarea name="message" required rows={3} placeholder="Message" />
    <button className="button button-primary">SEND MESSAGE <Send /></button>
  </form>
}

function Loader() {
  const [n, setN] = useState(0); const el = useRef<HTMLDivElement>(null)
  useEffect(() => { const o = { v: 0 }; gsap.timeline().to(o, { v: 100, duration: 1.6, ease: 'power2.inOut', onUpdate: () => setN(Math.round(o.v)) }).to(el.current, { opacity: 0, scale: 1.4, duration: .8, ease: 'power3.in', onComplete: () => { if (el.current) el.current.style.display = 'none' } }) }, [])
  return <div className="loader" ref={el}><div className="loader-core" /><p>ENTERING THE STUDIO</p><b>{String(n).padStart(3, '0')}%</b></div>
}

function PrintResume() {
  return <div className="print-resume"><h1>Manoj Singh</h1><p>Full Stack Developer (MERN) · Delhi, India · {EMAIL}</p>
    <h2>Education</h2><p>MCA (pursuing, 2-year program) · BCA, IGNOU</p>
    <h2>Experience</h2><ul><li>Geojit Financial Services — 2024 to now</li><li>iGyan.ai — 2023 to 2024</li><li>WS Mobility — 2022 to 2023</li></ul>
    <h2>Skills</h2><ul>{stack.map(g => <li key={g.name}><b>{g.name}:</b> {g.items.join(', ')}</li>)}</ul>
    <h2>Projects</h2><ul>{projects.map(p => <li key={p.title}><b>{p.title}</b> ({p.tech}) — {p.description}</li>)}</ul></div>
}

function SectionHeader({ index, title, eyebrow }: { index: string; title: string; eyebrow?: string }) {
  return <div className="section-header"><span className="kicker">{index} // {eyebrow ?? title}</span><h2>{title}</h2></div>
}

function SystemTracker({ active, progress }: { active: string; progress: number }) {
  return <aside className="tracker" aria-label="System sections">
    <div className="tracker-head"><span className="signal-dot" /> SYSTEM MAP <span className="tracker-progress">{Math.round(progress)}%</span></div>
    <div className="tracker-list">
      <div className="tracker-line"><span style={{ height: `${progress}%` }} /></div>
      {sections.map(([id, number, label]) => <a className={active === id ? 'active' : ''} href={`#${id}`} key={id}><span>{number}</span><b>{label}</b></a>)}
    </div>
    <div className="tracker-foot">SCROLL // NAVIGATE</div>
  </aside>
}

type Tok = [string, string]
const CODE: Tok[][] = [
  [['k', 'const '], ['v', 'manoj'], ['p', ' = {']],
  [['p', '  '], ['v', 'role'], ['p', ': '], ['s', '"Full Stack Developer"'], ['p', ',']],
  [['p', '  '], ['v', 'stack'], ['p', ': ['], ['s', '"React"'], ['p', ', '], ['s', '"Next.js"'], ['p', ', '], ['s', '"Node.js"'], ['p', ', '], ['s', '"MongoDB"'], ['p', '],']],
  [['p', '  '], ['v', 'ai'], ['p', ': ['], ['s', '"Python"'], ['p', ', '], ['s', '"NLP"'], ['p', ', '], ['s', '"LLM integration"'], ['p', '],']],
  [['p', '  '], ['v', 'education'], ['p', ': '], ['s', '"MCA (pursuing) · BCA, IGNOU"'], ['p', ',']],
  [['p', '  '], ['v', 'experience'], ['p', ': ['], ['s', '"Geojit"'], ['p', ', '], ['s', '"iGyan.ai"'], ['p', ', '], ['s', '"WS Mobility"'], ['p', '],']],
  [['p', '  '], ['v', 'location'], ['p', ': '], ['s', '"Delhi, India"'], ['p', ',']],
  [['p', '  '], ['v', 'focus'], ['p', ': '], ['s', '"production-grade systems"'], ['p', ',']],
  [['p', '}']],
]
const FACTS = [['3', 'COMPANIES'], ['4', 'FEATURED PROJECTS'], ['MERN', 'TRAINED'], ['MCA', 'IN PROGRESS']]

function HeroCode() {
  const total = CODE.flat().reduce((n, t) => n + t[1].length, 0); const [n, setN] = useState(0)
  useEffect(() => { let i = 0; const t = setTimeout(() => { const id = setInterval(() => { i += 2; setN(i); if (i >= total) clearInterval(id) }, 22); return () => clearInterval(id) }, 2300); return () => clearTimeout(t) }, [total])
  let left = n, acc = 0; const ends = CODE.map(l => (acc += l.reduce((a, t) => a + t[1].length, 0)))
  const cur = ends.findIndex(e => e >= n)
  return <div className="hero-right">
    <div className="code-win terminal-card"><div className="code-tabs"><i /><i /><i /><span>developer.ts</span><em>TypeScript</em></div>
      <pre className="code-body">{CODE.map((line, li) => <div className="code-line" key={li}><b>{li + 1}</b><span>{line.map(([c, t], ti) => { const shown = t.slice(0, Math.max(0, left)); left -= t.length; return <span className={c} key={ti}>{shown}</span> })}{li === cur && n < total && <u className="caret" />}</span></div>)}</pre>
      <div className="code-foot"><span><i className="live" /> OPEN TO OPPORTUNITIES</span><span>UTF-8 · Delhi, IN</span></div></div>
    <div className="hero-facts">{FACTS.map(([v, l]) => <div key={l}><b>{v}</b><span>{l}</span></div>)}</div>
  </div>
}

function Hero() {
  return <section className="hero" id="hero">
    <div className="hero-copy"><p className="kicker"><span className="signal-dot" /> PORTFOLIO // 2026</p><h1>MANOJ<br /><em>SINGH</em></h1><p className="hero-role">FULL STACK DEVELOPER</p><p className="hero-intro">Building full-stack and AI-powered applications across interfaces, APIs, databases, automation, and deployment.</p><div className="hero-actions"><a className="button button-primary" href="#builds">EXPLORE BUILDS <ArrowDown /></a><a className="text-link" href="#connect">CONNECT <ArrowUpRight /></a></div></div>
    <HeroCode />
    <a className="scroll-cue" href="#system">SCROLL TO INITIALIZE EXPERIENCE <ArrowDown /></a>
  </section>
}

function SystemSection() {
  return <section className="section system-section" id="system"><SectionHeader index="01" title="WHO IS MANOJ?" /><div className="system-grid"><div><p className="lead">I build end-to-end digital products, working across frontend interfaces, backend systems, databases, APIs, AI workflows, and deployment.</p><p className="muted">The work sits at the intersection of precise interfaces and dependable systems. I like understanding the whole path from a first interaction to a product in production.</p></div><div className="profile-console"><div className="console-top"><span>PROFILE // MANOJ.SINGH</span><span>◉ ACTIVE</span></div>{[['ROLE', 'Software Developer'], ['FOCUS', 'Full Stack / AI'], ['APPROACH', 'Build → Test → Ship'], ['CURRENT STATE', 'Learning / Building / Exploring']].map(([label, value]) => <div className="profile-row" key={label}><span>{label}</span><b>{value}</b><ChevronRight /></div>)}</div></div></section>
}

function StackSection() {
  const [selected, setSelected] = useState('React.js')
  return <section className="section" id="stack"><SectionHeader index="02" title="THE ENGINE" eyebrow="STACK" /><div className="stack-layout"><div className="engine-map"><div className="engine-core"><span className="signal-dot" />ENGINE</div>{stack.slice(0, 4).map((group, index) => <div className={`engine-branch branch-${index}`} key={group.name}><span className="branch-line" /><button className={group.color} onClick={() => setSelected(group.items[0])}><group.icon />{group.name}<small>{group.items.slice(0, 2).join(' / ')}</small></button></div>)}</div><div className="stack-detail"><div className="detail-label">SELECTED MODULE <span>INTERACTIVE</span></div><h3>{selected}</h3><p>{selected} is one part of a connected build system — useful when it makes the product clearer, faster, or more resilient.</p><div className="stack-groups">{stack.map(group => <div key={group.name}><span className={`group-tag ${group.color}`}>{group.name}</span><div className="chips">{group.items.map(item => <button className={selected === item ? 'selected' : ''} onClick={() => setSelected(item)} key={item}>{item}</button>)}</div></div>)}</div></div></div></section>
}

function BuildsSection() {
  const [open, setOpen] = useState(0)
  return <section className="section" id="builds"><SectionHeader index="03" title="SYSTEMS I&apos;VE BUILT" eyebrow="BUILDS" /><div className="builds-list">{projects.map((project, index) => <article className={`build-card ${open === index ? 'open' : ''}`} key={project.title}><button className="build-trigger" onClick={() => setOpen(index)}><span className={`project-index ${project.color}`}>0{index + 1}</span><span><b>{project.title}</b><small>{project.tech}</small></span><ChevronRight /></button>{open === index && <div className="build-detail"><p>{project.description}</p><div className="flow"><span className={`flow-icon ${project.color}`}><project.icon /></span>{project.steps.map((step, i) => <div className="flow-step" key={step}><span>{step}</span>{i < project.steps.length - 1 && <ChevronRight />}</div>)}</div><a className="text-link" href="#connect">VIEW SYSTEM NOTES <ArrowUpRight /></a></div>}</article>)}</div></section>
}

function ProductionSection() {
  return <section className="section" id="production"><SectionHeader index="04" title="FROM BUILD TO PRODUCTION" eyebrow="PRODUCTION" /><div className="timeline">{[['2024 — NOW', 'GEOJIT FINANCIAL SERVICES', 'Building reliable product surfaces and systems for financial services.'], ['2023 — 2024', 'iGYAN.AI', 'Working with intelligent learning experiences and applied AI workflows.'], ['2022 — 2023', 'WS MOBILITY', 'Shipping digital experiences that help mobility systems move.']].map(([date, company, copy], i) => <div className="timeline-item" key={company}><div className="timeline-marker"><span>{String(i + 1).padStart(2, '0')}</span></div><div><p className="kicker">{date}</p><h3>{company}</h3><p className="muted">{copy}</p></div><ArrowUpRight /></div>)}</div></section>
}

function ThinkingSection() {
  return <section className="section thinking" id="thinking"><SectionHeader index="05" title="HOW I THINK" eyebrow="THINKING" /><div className="thinking-grid">{[['01', 'START WITH THE SYSTEM', 'Understand the constraints, the people, and the path before choosing the tool.'], ['02', 'MAKE IT LEGIBLE', 'Good engineering makes complexity easier to see, reason about, and change.'], ['03', 'SHIP THE LOOP', 'Build, test, observe, and keep the feedback loop close to the product.']].map(([n, title, copy]) => <div className="principle" key={n}><span>{n}</span><h3>{title}</h3><p>{copy}</p></div>)}</div></section>
}

const KB = [
  { k: ['stack', 'tech', 'skill', 'language', 'tools', 'react', 'node', 'python'], s: ['STACK'], t: 'Manoj works across the full stack: React, Next.js, Redux, JavaScript, HTML5 and CSS3 on the frontend; Node.js, Express and Django for backend and REST APIs; SQL, MongoDB and PostgreSQL for data; Python, Machine Learning, NLP and LLM integration for AI; plus Docker, Linux, AWS, Nginx, Git and Vercel for delivery. He trained in the MERN stack through GeeksforGeeks.' },
  { k: ['project', 'build', 'built', 'portfolio', 'app', 'work'], s: ['BUILDS'], t: 'Four featured systems: an AI-powered translator (Python, ML, NLP), a Code Snippet Save manager (React, Node, MongoDB), a Blog application (Next.js, PostgreSQL) and a WhatsApp chatbot (Node, APIs, automation). Each one is documented as a flow from input to output in the Builds window.' },
  { k: ['experience', 'job', 'company', 'geojit', 'igyan', 'ws mobility', 'career', 'worked'], s: ['PRODUCTION'], t: 'Professional experience includes Geojit Financial Services, iGyan.ai and WS Mobility, covering product surfaces for financial services, applied AI learning workflows and mobility digital experiences. He is an entry-level Full Stack Developer building toward production-grade engineering.' },
  { k: ['education', 'study', 'mca', 'bca', 'ignou', 'degree', 'college', 'learn'], s: ['FOUNDATION'], t: 'Manoj completed a BCA through IGNOU and is currently pursuing a two-year MCA (Master of Computer Applications). Alongside coursework he is deliberately building production-level skills: data structures and algorithms, real portfolio projects and deployment practice.' },
  { k: ['ai', 'ml', 'machine', 'nlp', 'llm', 'model', 'intelligence', 'approach'], s: ['AI LAB', 'CODE LAB'], t: 'On the AI side Manoj works with Python, machine learning, NLP and LLM integration. His interest is AI workflows that feel native to a product rather than a black box: research, prototype, observe. The translator project is the most direct example of applied NLP in his portfolio.' },
  { k: ['where', 'location', 'based', 'live', 'india', 'delhi', 'city'], s: ['STATUS'], t: 'Manoj is based in Delhi, India.' },
  { k: ['contact', 'hire', 'email', 'reach', 'connect', 'github', 'linkedin', 'job', 'opportunit'], s: ['CONNECT'], t: 'The Connect window has email, GitHub and LinkedIn links. Manoj is building toward full-stack and AI engineering roles and is happy to talk about useful systems and interesting problems.' },
  { k: ['who', 'about', 'intro', 'yourself', 'manoj'], s: ['SYSTEM'], t: 'Manoj Singh is a software developer who builds end-to-end products: interfaces, APIs, databases, automation, AI workflows and deployment. His approach is build, test, ship, observe, and keep the feedback loop close to the product.' },
]
const FALLBACK = { s: ['PROFILE'], t: 'I only know what is in this portfolio: Manoj\u2019s stack, projects, experience, education, AI work, location and contact links. Try asking about one of those.' }
const STEPS = ['PARSING QUERY', 'RETRIEVING CONTEXT', 'COMPOSING ANSWER']

function AiLab() {
  const prompts = ['Who is Manoj?', 'What is his tech stack?', 'Tell me about his experience', 'Which projects has he built?', 'What is his education?', 'How does he approach AI?', 'Where is he based?', 'How can I contact him?']
  type Msg = { from: string; text: string; src?: string[] }
  const [msgs, setMsgs] = useState<Msg[]>([{ from: 'ai', text: 'Local system online. Ask me about Manoj\u2019s work, stack, experience or the way he builds.' }])
  const [step, setStep] = useState(-1); const [busy, setBusy] = useState(false); const box = useRef<HTMLDivElement>(null)
  useEffect(() => { box.current?.scrollTo({ top: box.current.scrollHeight, behavior: 'smooth' }) }, [msgs, step])
  const wait = (ms: number) => new Promise(r => setTimeout(r, ms))
  const ask = async (q: string) => {
    if (busy || !q.trim()) return; setBusy(true); setMsgs(m => [...m, { from: 'user', text: q }])
    const low = q.toLowerCase(), best = KB.map(e => ({ e, n: e.k.filter(k => low.includes(k)).length })).sort((a, b) => b.n - a.n)[0]
    const e = best.n ? best.e : FALLBACK
    for (let i = 0; i < 3; i++) { setStep(i); await wait(420) } setStep(-1)
    const words = e.t.split(' '); setMsgs(m => [...m, { from: 'ai', text: '', src: e.s }])
    for (let i = 1; i <= words.length; i++) { await wait(26); setMsgs(m => { const c = [...m]; c[c.length - 1] = { ...c[c.length - 1], text: words.slice(0, i).join(' ') }; return c }) }
    setBusy(false)
  }
  return <section className="section" id="ai-lab"><SectionHeader index="06" title="ASK THE SYSTEM" eyebrow="AI LAB" /><div className="ai-lab"><div className="ai-intro"><span className="ai-orbit"><Bot /></span><p className="kicker">MANOJ AI // LOCAL MODE</p><h3>A small interface into the larger system.</h3><p className="muted">A deterministic portfolio assistant that retrieves from structured profile data and streams its answer. No external calls, no invented facts.</p><div className="ai-meta"><span>MODEL <b>manoj-local</b></span><span>CONTEXT <b>{KB.length} DOCS</b></span><span>MODE <b>RETRIEVAL</b></span></div><div className="prompt-list">{prompts.map(p => <button disabled={busy} onClick={() => ask(p)} key={p}>{p}<ArrowUpRight /></button>)}</div></div><div className="ai-console"><div className="console-top"><span><span className="signal-dot" /> MANOJ AI</span><span>{busy ? 'GENERATING' : 'READY'}</span></div><div className="messages" ref={box}>{msgs.map((m, i) => <div className={`message ${m.from}`} key={i}><span>{m.from === 'ai' ? 'AI' : 'YOU'}</span><div><p>{m.text}{busy && i === msgs.length - 1 && m.from === 'ai' && <i className="caret" />}</p>{m.src && m.text && <div className="srcs">{m.src.map(x => <em key={x}>SRC // {x}</em>)}</div>}</div></div>)}{step >= 0 && <div className="ai-steps">{STEPS.map((x, i) => <span className={i <= step ? 'on' : ''} key={x}>{x}</span>)}</div>}</div><form onSubmit={(ev) => { ev.preventDefault(); const f = new FormData(ev.currentTarget); const v = String(f.get('prompt') || ''); ev.currentTarget.reset(); ask(v) }}><input name="prompt" aria-label="Ask Manoj AI" placeholder="Ask about the system..." /><button aria-label="Send prompt" disabled={busy}><Send /></button></form></div></div></section>
}

function CodeLab() {
  return <section className="section" id="code-lab"><SectionHeader index="07" title="CURRENTLY EXPLORING" eyebrow="CODE LAB" /><div className="lab-grid"><div className="lab-feature"><div className="feature-top"><Sparkles /> ACTIVE EXPLORATION</div><h3>AI workflows that feel native to the product.</h3><p className="muted">Exploring how models, tools, and durable interfaces can collaborate without making the experience feel like a black box.</p><div className="lab-status"><span>RESEARCH</span><i /><span>PROTOTYPE</span><i /><span>OBSERVE</span></div></div><div className="terminal-card"><div className="terminal-head"><span>manoj@system:~$</span><span>● ● ●</span></div><pre>{`const nextBuild = {
  input: "curiosity",
  constraints: ["useful", "clear", "shippable"],
  output: "a better loop"
}`}</pre><div className="terminal-cursor">_</div></div></div></section>
}

function CodeSection() {
  return <section className="section" id="code"><SectionHeader index="08" title="OPEN SYSTEMS" eyebrow="CODE" /><div className="repo-grid">{[['manoj-singh / digital-systems', 'A living index of interfaces, APIs, and experiments.', 'PUBLIC'], ['manoj-singh / ai-workflows', 'Patterns for making intelligence useful in context.', 'EXPLORING'], ['manoj-singh / notes', 'Small observations from the build loop.', 'ACTIVE']].map(([name, description, status]) => <a className="repo" href="#connect" key={name}><div className="repo-icon"><GitBranch /></div><div><h3>{name}</h3><p>{description}</p><span>{status}</span></div><ArrowUpRight /></a>)}</div></section>
}

function Foundation() {
  return <section className="section" id="foundation"><SectionHeader index="09" title="THE FOUNDATION" eyebrow="FOUNDATION" /><div className="foundation-grid"><div><p className="lead">A system is shaped by what you choose to keep learning.</p><p className="muted">Computer science foundations, applied product work, and the quieter signals that keep the craft moving.</p></div><div className="signal-list">{[['EDUCATION', 'MCA (PURSUING) / BCA — IGNOU'], ['SIGNAL', 'BUILDING IN PUBLIC, ONE SYSTEM AT A TIME'], ['BEYOND CODE', 'READING / MUSIC / LONG WALKS / CURIOSITY']].map(([label, value]) => <div key={label}><span>{label}</span><b>{value}</b></div>)}</div></div></section>
}

function Connect() {
  return <><section className="section next-section" id="next"><p className="kicker">10 // NEXT</p><h2>THE NEXT BUILD<br /><em>IS A QUESTION.</em></h2><p className="muted">If there is a useful system hiding inside a problem, let&apos;s find the path through it.</p><a className="button button-primary" href="#connect">START A CONVERSATION <ArrowUpRight /></a></section><section className="section connect-section" id="connect"><div><p className="kicker">11 // CONNECT</p><h2>LET&apos;S BUILD<br /><em>SOMETHING USEFUL.</em></h2></div><div className="connect-links"><a href={`mailto:${EMAIL}`}><Mail /> EMAIL <ArrowUpRight /></a><a href="https://github.com" target="_blank" rel="noreferrer"><GitBranch /> GITHUB <ArrowUpRight /></a><a href="https://linkedin.com" target="_blank" rel="noreferrer"><BriefcaseBusiness /> LINKEDIN <ArrowUpRight /></a><button className="resume-btn" onClick={() => window.print()}><Download /> DOWNLOAD RESUME (PDF)</button><ContactForm /></div></section><footer className="footer"><span>MANOJ // DIGITAL SYSTEM</span><span>STATUS: <b>ONLINE</b></span><span>© 2026</span></footer></>
}

const scenes: [string, () => React.JSX.Element][] = [['hero', Hero], ['system', SystemSection], ['stack', StackSection], ['builds', BuildsSection], ['production', ProductionSection], ['thinking', ThinkingSection], ['ai-lab', AiLab], ['code-lab', CodeLab], ['code', CodeSection], ['foundation', Foundation], ['connect', Connect]]

export default function Page() {
  const [idx, setIdx] = useState(0); const cur = useRef(0); const busy = useRef(false)
  const sceneEl = (n: number) => document.querySelector<HTMLElement>(`[data-scene="${n}"]`)!
  const go = (target: number) => {
    const n = Math.max(0, Math.min(scenes.length - 1, target)); if (busy.current || n === cur.current) return
    busy.current = true; const dir = n > cur.current ? 1 : -1, from = sceneEl(cur.current), to = sceneEl(n)
    gsap.set(to, { display: 'block' }); to.querySelector('.win-body')!.scrollTop = 0
    const items = to.querySelectorAll('.section-header, .hero-copy > *, .lead, .muted, .profile-row, .principle, .repo, .timeline-item, .build-card, .stack-detail, .engine-branch, .lab-feature, .terminal-card, .connect-links a, .ai-intro > *, .ai-console, .status-panel')
    gsap.timeline({ onComplete: () => { gsap.set(from, { display: 'none' }); busy.current = false } })
      .to(from, { opacity: 0, scale: .8, rotateY: -30 * dir, rotateX: 8, z: -500, duration: .7, ease: 'power3.in' })
      .fromTo(to, { opacity: 0, scale: 1.25, rotateY: 30 * dir, z: 400 }, { opacity: 1, scale: 1, rotateY: 0, z: 0, duration: 1, ease: 'expo.out' }, '-=.15')
      .fromTo(items, { y: 50, opacity: 0, rotateX: -25 }, { y: 0, opacity: 1, rotateX: 0, duration: .8, stagger: .06, ease: 'back.out(1.4)' }, '-=.7')
    cur.current = n; setIdx(n); dispatchEvent(new CustomEvent('scene', { detail: n }))
  }
  const nxt = () => cur.current === scenes.length - 1 ? 0 : cur.current + 1
  const goRef = useRef(go); goRef.current = go
  useEffect(() => {
    const idOf = (h: string) => scenes.findIndex(x => x[0] === (h === 'next' ? 'connect' : h))
    const wheel = (e: WheelEvent) => { const b = sceneEl(cur.current)?.querySelector<HTMLElement>('.win-body'); if (!b || (e.target as HTMLElement).closest('.messages')) return; const atEnd = b.scrollTop + b.clientHeight >= b.scrollHeight - 4, atTop = b.scrollTop <= 0; if (Math.abs(e.deltaY) < 20) return; if (e.deltaY > 0 && atEnd) goRef.current(nxt()); else if (e.deltaY < 0 && atTop) goRef.current(cur.current - 1) }
    const key = (e: KeyboardEvent) => { if (['INPUT', 'TEXTAREA'].includes((e.target as HTMLElement).tagName)) return; if (['ArrowRight', 'ArrowDown', 'PageDown'].includes(e.key)) goRef.current(nxt()); if (['ArrowLeft', 'ArrowUp', 'PageUp'].includes(e.key)) goRef.current(cur.current - 1) }
    const click = (e: MouseEvent) => { const a = (e.target as HTMLElement).closest<HTMLAnchorElement>('a[href^="#"]'); if (!a) return; e.preventDefault(); const n = idOf(a.getAttribute('href')!.slice(1)); if (n >= 0) goRef.current(n) }
    gsap.set('[data-scene]:not([data-scene="0"])', { display: 'none' })
    gsap.from('[data-scene="0"] .win', { scale: .7, opacity: 0, rotateX: 35, delay: 1.8, duration: 1.4, ease: 'expo.out' })
    gsap.from('[data-scene="0"] .hero-copy > *, [data-scene="0"] .status-panel', { y: 60, opacity: 0, stagger: .12, delay: 2.1, duration: 1, ease: 'power4.out' })
    let tx = 0, ty = 0; const ts = (e: TouchEvent) => { tx = e.touches[0].clientX; ty = e.touches[0].clientY }; const te = (e: TouchEvent) => { const dx = e.changedTouches[0].clientX - tx, dy = e.changedTouches[0].clientY - ty; if (Math.abs(dx) > 70 && Math.abs(dx) > Math.abs(dy) * 1.5) goRef.current(dx < 0 ? nxt() : cur.current - 1) }
    document.addEventListener('touchstart', ts, { passive: true }); document.addEventListener('touchend', te, { passive: true })
    addEventListener('wheel', wheel, { passive: true }); addEventListener('keydown', key); document.addEventListener('click', click)
    return () => { removeEventListener('wheel', wheel); removeEventListener('keydown', key); document.removeEventListener('click', click) }
  }, [])
  const progress = (idx / (scenes.length - 1)) * 100
  const sectionId = scenes[idx][0]; const active = sectionId
  return <main className="portfolio"><Cosmos /><Studio /><Loader /><Cursor /><ThemeToggle /><Motion /><SystemTracker active={active} progress={progress} />
    <div className="stage">{scenes.map(([id, C], n) => <div className="scene" data-scene={n} key={id}><div className="win"><div className="win-bar"><i /><i /><i /><span>studio://manoj/{id}.tsx</span><b>{String(n + 1).padStart(2, '0')} / {scenes.length}</b></div><div className="win-body"><C /></div></div></div>)}</div>
    <div className="pager"><button onClick={() => go(idx - 1)} disabled={idx === 0}>&larr; PREV</button><div className="dots">{scenes.map((s, n) => <button key={s[0]} aria-label={s[0]} className={n === idx ? 'on' : ''} onClick={() => go(n)} />)}</div><button onClick={() => go(idx === scenes.length - 1 ? 0 : idx + 1)}>{idx === scenes.length - 1 ? '\u21BA BACK TO START' : 'NEXT \u2192'}</button></div>
  <PrintResume /></main>
}
