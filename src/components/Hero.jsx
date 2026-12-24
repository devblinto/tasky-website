import { memo, useEffect, useLayoutEffect, useRef, useState } from 'react'
import Matter from 'matter-js'
import { motion, AnimatePresence, useScroll, useSpring, useTransform, useMotionValueEvent, useReducedMotion, useAnimationFrame } from 'motion/react'
import { ArrowDown, Avatar, Check, CtaPair, Flag, PEOPLE, Pill, ease } from './ui'

const CALLOUTS = [
  { n: '01', t: 'Project & Task Management', d: 'Organize tasks, set priorities and assign responsibilities.', pos: 'left-0 top-[14%] -translate-x-[18%] xl:-translate-x-[40%]' },
  { n: '02', t: 'Sprint Planning', d: 'Plan work across projects with clear sprint goals.', pos: 'right-0 top-[40%] translate-x-[18%] xl:translate-x-[40%]' },
  { n: '03', t: 'Workload & Capacity Management', d: "See who's available before assigning more work.", pos: 'left-0 bottom-[16%] -translate-x-[18%] xl:-translate-x-[40%]' },
]

function Line({ children, i }) {
  return (
    <span className="block overflow-hidden pb-[0.12em] -mb-[0.12em]">
      <motion.span className="block" initial={{ y: '105%' }} animate={{ y: 0 }} transition={{ duration: 1, delay: 0.1 + i * 0.12, ease }}>
        {children}
      </motion.span>
    </span>
  )
}

/* Task chips, checkmarks and tags drop in one by one and stack along the bottom edge. */
const ITEMS = [
  { k: 'task', t: 'Plan the website launch', p: '#ef4444', who: 0, w: 236 },
  { k: 'check', w: 40 },
  { k: 'done', t: 'Send monthly invoices', w: 206 },
  { k: 'tag', t: 'High', p: '#f59e0b', w: 84 },
  { k: 'task', t: 'Set up product collections', p: '#168bff', who: 2, w: 248 },
  { k: 'avatar', who: 1, w: 150 },
  { k: 'check', w: 40 },
  { k: 'sprint', t: 'Sprint 2', w: 96 },
  { k: 'task', t: 'Draft the launch newsletter', p: '#168bff', who: 1, w: 250 },
  { k: 'done', t: 'Fix checkout bug', w: 176 },
  { k: 'check', w: 40 },
  { k: 'avatar', who: 3, w: 140 },
  { k: 'task', t: 'Check accessibility', p: '#9ca3af', who: 3, w: 206 },
  { k: 'tag', t: 'Normal', p: '#168bff', w: 98 },
  { k: 'done', t: 'Prepare the environment', w: 222 },
  { k: 'check', w: 40 },
  { k: 'avatar', who: 0, w: 148 },
  { k: 'task', t: 'Write launch email', p: '#f59e0b', who: 2, w: 200 },
  { k: 'sprint', t: 'Sprint 3', w: 96 },
  { k: 'check', w: 40 },
]
function Chip({ it, H }) {
  const base = 'flex h-full items-center gap-2 overflow-hidden rounded-full px-3 text-[12.5px] leading-none whitespace-nowrap'
  if (it.k === 'check') return <span className="flex h-full w-full items-center justify-center rounded-full bg-blue"><Check className="h-[45%] w-[45%]" /></span>
  if (it.k === 'done') return (
    <span className={`${base} bg-cream text-ink-3`}>
      <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-green"><Check className="h-2.5 w-2.5" /></span>
      <span className="truncate line-through">{it.t}</span>
    </span>
  )
  if (it.k === 'tag') return (
    <span className={`${base} bg-cream text-ink`}><Flag color={it.p} />{it.t}</span>
  )
  if (it.k === 'sprint') return (
    <span className={`${base} bg-blue/20 text-cream ring-1 ring-blue/40`}><span className="h-1.5 w-1.5 rounded-full bg-blue" />{it.t}</span>
  )
  if (it.k === 'avatar') return (
    <span className={`${base} bg-cream pl-1.5 text-ink`}><Avatar name={PEOPLE[it.who].name} color={PEOPLE[it.who].color} size={H * 0.62} />{PEOPLE[it.who].name.split(' ')[0]}</span>
  )
  return (
    <span className={`${base} bg-cream text-ink`}>
      <span className="h-4 w-4 shrink-0 rounded-full border-2 border-ink-4" />
      <span className="truncate">{it.t}</span>
      <Flag color={it.p} className="shrink-0" />
      <Avatar name={PEOPLE[it.who].name} color={PEOPLE[it.who].color} size={18} />
    </span>
  )
}

/* Physics pile: once the video has arrived, chips drop in one by one and tumble into a heap along the bottom edge (Matter.js). */
const STEP = 1000 / 60
const Pile = memo(function Pile({ progress }) {
  const wrap = useRef(null)
  const refs = useRef([])
  const engine = useRef(null)
  const bodies = useRef([])
  const widths = useRef([])
  const timers = useRef([])
  const active = useRef(false)
  const acc = useRef(0)
  const [size, setSize] = useState({ W: 1440, H: 900 })

  useLayoutEffect(() => {
    const measure = () => { if (wrap.current) setSize({ W: wrap.current.clientWidth, H: wrap.current.clientHeight }) }
    measure()
    window.addEventListener('resize', measure)
    return () => window.removeEventListener('resize', measure)
  }, [])

  const small = size.W < 640
  const scale = small ? 0.82 : 1
  const H = small ? 34 : 40
  const items = small ? ITEMS.slice(0, 12) : ITEMS

  const clear = () => {
    timers.current.forEach(clearTimeout); timers.current = []
    if (engine.current) Matter.Composite.clear(engine.current.world, false)
    bodies.current = []
    widths.current = []
    acc.current = 0
    refs.current.forEach((el) => { if (el) el.style.opacity = 0 })
  }

  const start = () => {
    const { W, H: VH } = size
    if (!engine.current) engine.current = Matter.Engine.create({ enableSleeping: true, gravity: { y: 1.15 }, positionIterations: 8, velocityIterations: 6 })
    clear()
    const world = engine.current.world
    Matter.Composite.add(world, [
      Matter.Bodies.rectangle(W / 2, VH + 40, W * 2, 80, { isStatic: true }),
      Matter.Bodies.rectangle(-40, VH / 2, 80, VH * 4, { isStatic: true }),
      Matter.Bodies.rectangle(W + 40, VH / 2, 80, VH * 4, { isStatic: true }),
    ])
    items.forEach((it, i) => {
      timers.current.push(setTimeout(() => {
        const el = refs.current[i]
        if (!el || !engine.current) return
        const w = el.offsetWidth
        const x = w / 2 + 16 + Math.random() * (W - w - 32)
        const body = Matter.Bodies.rectangle(x, -H - Math.random() * 80, w, H, {
          chamfer: { radius: H / 2 - 1 }, restitution: 0.18, friction: 0.7, frictionAir: 0.02, density: 0.002, slop: 0.02,
          angle: it.k === 'check' ? Math.random() * Math.PI : (Math.random() - 0.5) * 0.5,
        })
        if (it.k !== 'check') Matter.Body.setInertia(body, Infinity)
        else Matter.Body.setAngularVelocity(body, (Math.random() - 0.5) * 0.2)
        bodies.current[i] = body
        widths.current[i] = w
        Matter.Composite.add(world, body)
        el.style.transform = `translate(${x - w / 2}px, ${body.position.y - H / 2}px) rotate(${body.angle}rad)`
        el.style.opacity = 1
      }, 220 + i * 170))
    })
  }

  useMotionValueEvent(progress, 'change', (v) => {
    if (v >= 0.3 && !active.current) { active.current = true; start() }
    else if (v < 0.22 && active.current) { active.current = false; clear() }
  })
  useEffect(() => () => clear(), [])

  // Fixed-step physics: the simulation advances in equal slices however the frame rate wobbles, so motion stays even.
  useAnimationFrame((t, delta) => {
    if (!active.current || !engine.current) return
    acc.current = Math.min(acc.current + (delta || STEP), STEP * 3)
    while (acc.current >= STEP) { Matter.Engine.update(engine.current, STEP); acc.current -= STEP }
    bodies.current.forEach((b, i) => {
      const el = refs.current[i]
      if (!b || !el) return
      const w = widths.current[i]
      el.style.transform = `translate(${b.position.x - w / 2}px, ${b.position.y - H / 2}px) rotate(${b.angle}rad)`
    })
  })

  return (
    <div ref={wrap} className="pointer-events-none absolute inset-0 z-10 overflow-hidden" aria-hidden>
      {items.map((it, n) => (
        <span key={n} ref={(el) => { refs.current[n] = el }} className="absolute left-0 top-0 opacity-0 shadow-[0_10px_24px_-12px_rgba(0,0,0,.5)] transition-opacity duration-200 will-change-transform [backface-visibility:hidden]" style={{ height: H, width: it.k === 'check' ? H : it.w * scale }}>
          <Chip it={it} H={H} />
        </span>
      ))}
    </div>
  )
})

const fmt = (s) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`

/* The video and its footer own the playback state, so time ticks re-render only this frame. */
function VideoFrame({ step, reduce }) {
  const [ready, setReady] = useState(false)
  const [t, setT] = useState(0)
  const [dur, setDur] = useState(53)
  return (
    <div className="overflow-hidden rounded-[20px] bg-deep-2 ring-1 ring-cream/10 md:rounded-[28px]">
      <div className="relative aspect-[16/9] bg-deep-2">
        {!ready && <div className="absolute inset-0 bg-deep-2" />}
        <video
          className="h-full w-full object-cover"
          src="/video/tasky-hero.mp4"
          autoPlay muted loop playsInline preload="auto"
          onCanPlay={() => setReady(true)}
          onLoadedMetadata={(e) => setDur(e.currentTarget.duration)}
          onTimeUpdate={(e) => setT(e.currentTarget.currentTime)}
          aria-label="Screen recording of the Tasky workspace"
        />
      </div>
      <div className="flex items-center gap-4 bg-[#17284a] px-4 py-3 text-[12.5px] text-cream/55 sm:px-5">
        {!reduce && (
          <div className="flex items-center gap-1.5">
            {[0, 1, 2, 3].map((i) => (
              <span key={i} className={`h-1 rounded-full transition-all duration-500 ${i === step ? 'w-6 bg-blue' : 'w-2.5 bg-cream/20'}`} />
            ))}
          </div>
        )}
        <span className="hidden sm:inline">The Tasky workspace</span>
        <span className="hidden text-cream/30 sm:inline">·</span>
        <span className="hidden sm:inline">Dashboard, sprints and task planning</span>
        <div className="ml-auto flex items-center gap-3">
          <span className="font-mono tabular-nums">{fmt(t)} / {fmt(dur)}</span>
          <div className="h-1 w-28 overflow-hidden rounded-full bg-cream/10 sm:w-40">
            <div className="h-full bg-blue" style={{ width: `${(t / dur) * 100}%` }} />
          </div>
        </div>
      </div>
    </div>
  )
}

export default function Hero() {
  const ref = useRef(null)
  const reduce = useReducedMotion()
  const [step, setStep] = useState(0)

  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })
  // Visual values follow a spring on the scroll position: wheel ticks and trackpad stutter are absorbed, and the motion glides to rest.
  const p = useSpring(scrollYProgress, { stiffness: 210, damping: 34, mass: 0.4, restDelta: 0.0005 })
  useMotionValueEvent(scrollYProgress, 'change', (v) => setStep(v < 0.46 ? 0 : v < 0.58 ? 1 : v < 0.7 ? 2 : 3))

  // Eased ranges: each scroll-driven value drifts in and out of its range instead of snapping at the edges.
  const lerp = (v, a, b, from, to) => {
    const k = Math.min(1, Math.max(0, (v - a) / (b - a)))
    return from + (to - from) * k * k * (3 - 2 * k)
  }
  const headOpacity = useTransform(p, (v) => lerp(v, 0.03, 0.17, 1, 0))
  const headY = useTransform(p, (v) => lerp(v, 0.03, 0.17, 0, -80))
  const videoY = useTransform(p, (v) => `${lerp(v, 0, 0.36, 52, 0)}vh`)
  const videoScale = useTransform(p, (v) => lerp(v, 0, 0.36, 0.94, 1))
  // Hand-off: the next section rises over the hero as a sheet while the shell recedes, dims and drifts up behind it.
  const shellScale = useTransform(p, (v) => lerp(v, 0.8, 1, 1, 0.9))
  const shellRadius = useTransform(p, (v) => lerp(v, 0.8, 1, 0, 40))
  const shellY = useTransform(p, (v) => lerp(v, 0.8, 1, 0, -56))
  const shellDim = useTransform(p, (v) => lerp(v, 0.8, 1, 0, 0.55))
  const video = <VideoFrame step={step} reduce={reduce} />

  const head = (
    <motion.div style={reduce ? undefined : { opacity: headOpacity, y: headY }} className="container-x relative z-10 flex flex-col items-center pt-28 text-center will-change-transform sm:pt-32 md:pt-36">
      <h1 className="display max-w-[14ch] text-[2.75rem] text-cream sm:text-[3.6rem] md:text-[4.5rem] lg:text-[5.25rem]">
        <Line i={0}>Manage All Your</Line>
        <Line i={1}>Tasks with <span className="text-blue">Tasky.</span></Line>
      </h1>
      <motion.p initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.5, ease }} className="mt-6 max-w-[46ch] text-[17px] leading-[1.4] text-cream/75 md:text-[20px]">
        Plan projects, balance workloads and keep your team moving forward with project management software designed for agencies.
      </motion.p>
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.65, ease }} className="mt-8 flex flex-col items-center gap-4 sm:flex-row">
        <CtaPair href="https://tasky-app.teamblinto.workers.dev">Explore the Tasky Preview</CtaPair>
        <a href="#how-it-works" className="btn-ghost text-cream/80 hover:bg-cream/10 hover:text-cream">See how it works</a>
      </motion.div>
      {!reduce && (
        <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8, delay: 1.1 }} className="mt-10 inline-flex h-9 items-center gap-2 rounded-full px-3.5 text-[13.5px] text-cream/70 ring-1 ring-cream/15">
          <motion.span animate={{ y: [0, 3, 0] }} transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }} className="flex"><ArrowDown className="h-3.5 w-3.5" /></motion.span>
          Scroll to explore
        </motion.span>
      )}
    </motion.div>
  )

  if (reduce) {
    return (
      <section id="top" ref={ref} className="relative overflow-hidden bg-ink pb-16">
        {head}
        <div className="container-x relative z-10 mt-12">
          <div className="mx-auto w-full max-w-[1120px]">{video}</div>
        </div>
      </section>
    )
  }

  return (
    <section id="top" ref={ref} className="relative h-[340vh]">
      <motion.div style={{ scale: shellScale, borderRadius: shellRadius, y: shellY }} className="sticky top-0 h-screen overflow-hidden bg-ink text-cream will-change-transform">
        {head}
        <Pile progress={scrollYProgress} />

        <motion.div style={{ y: videoY, scale: videoScale }} className="absolute inset-x-4 top-0 z-20 flex h-full items-center justify-center will-change-transform sm:inset-x-8">
          <div className="relative w-full" style={{ maxWidth: 'min(1120px, calc((100vh - 200px) * 16 / 9))' }}>
            {video}

            {CALLOUTS.map((c, i) => (
              <AnimatePresence key={c.n}>
                {step > i && (
                  <motion.div
                    initial={{ opacity: 0, y: 14, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 8, scale: 0.98 }}
                    transition={{ duration: 0.5, ease }}
                    className={`absolute hidden w-[250px] rounded-[18px] bg-cream p-4 text-ink shadow-[var(--shadow-frame)] md:block ${c.pos}`}
                  >
                    <Pill tone="ghost" size="sm">{c.n}</Pill>
                    <div className="mt-2.5 text-[15px] leading-snug">{c.t}</div>
                    <div className="mt-1 text-[13px] leading-relaxed text-ink-3">{c.d}</div>
                  </motion.div>
                )}
              </AnimatePresence>
            ))}

            <div className="mt-3 flex flex-wrap gap-2 md:hidden">
              {CALLOUTS.map((c, i) => (
                <span key={c.n} className={`rounded-full px-3 py-1.5 text-[12px] transition-colors duration-500 ${step > i ? 'bg-cream text-ink' : 'bg-cream/10 text-cream/60'}`}>{c.t}</span>
              ))}
            </div>
          </div>
        </motion.div>

        <motion.div style={{ opacity: shellDim }} className="pointer-events-none absolute inset-0 z-30 bg-deep-2" aria-hidden />
      </motion.div>
    </section>
  )
}
