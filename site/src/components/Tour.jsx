import { useEffect, useRef, useState } from 'react'
import { motion, useInView } from 'motion/react'

/* The Tasky workspace in the hero. Underneath: eight screens captured from the
   live prototype at 1440x900, with the captured sidebar live (hover or click a
   row to open that screen). On wide screens the real app is loaded on top of
   them in a frame; it takes over as soon as it reports that the sample
   workspace is on screen, and a click inside hands the visitor the controls. */
const W = 1440
const H = 900
const APP = (typeof window !== 'undefined' && new URLSearchParams(window.location.search).get('app')) || 'https://tasky-app.teamblinto.workers.dev'
const SCREENS = [
  { id: 'dashboard', name: 'Dashboard' },
  { id: 'inbox', name: 'Inbox' },
  { id: 'my-tasks', name: 'My Tasks' },
  { id: 'managed-by-me', name: 'Managed by Me' },
  { id: 'timesheet', name: 'Timesheet' },
  { id: 'workload', name: 'Workload' },
  { id: 'sprints', name: 'Sprints' },
  { id: 'team', name: 'Team' },
]
// Sidebar rows in the capture: same x, width and height, 38px apart.
const ROW = { x: 12, y0: 84, step: 38, w: 215, h: 36 }
const rowOf = (i) => ({ x: ROW.x, y: ROW.y0 + ROW.step * i, w: ROW.w, h: ROW.h })
const WALK = [0, 6, 5, 2, 4, 1, 7, 3] // the order the tour visits screens on its own
const EVERY = 4200

const clock = () => new Date().toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', second: '2-digit' })
const today = () => new Date().toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })

export default function Tour({ reduce = false }) {
  const ref = useRef(null)
  const frame = useRef(null)
  const inView = useInView(ref, { amount: 0.3 })
  const [active, setActiveRaw] = useState(0)
  const [cursor, setCursor] = useState(null) // { x, y } in capture pixels, or null when hidden
  const [time, setTime] = useState(clock)
  const [mount, setMount] = useState(false) // load the live app (wide screens, once seen)
  const [live, setLive] = useState(false) // the app reported its workspace is on screen
  const [armed, setArmed] = useState(false) // the visitor clicked in: the app has the controls
  const [scale, setScale] = useState(0.5)
  const pausedUntil = useRef(0)
  const walkIdx = useRef(0)

  // Every screen is fetched once the first one is on, so a switch never waits on the network.
  useEffect(() => { SCREENS.slice(1).forEach((s) => { const im = new Image(); im.src = `/img/tour/${s.id}.webp` }) }, [])

  useEffect(() => { const id = setInterval(() => setTime(clock()), 1000); return () => clearInterval(id) }, [])

  // The live app is loaded once the frame has been seen on a wide screen.
  useEffect(() => {
    if (inView && !mount && window.matchMedia('(min-width: 1024px)').matches) setMount(true)
  }, [inView, mount])

  // The app says when the sample workspace is on screen; until then the captures stay.
  useEffect(() => {
    if (!mount) return
    const origin = new URL(APP).origin
    const onMsg = (e) => {
      if (e.origin === origin && e.data?.source === 'tasky' && e.data.event === 'workspace-ready') setLive(true)
    }
    window.addEventListener('message', onMsg)
    return () => window.removeEventListener('message', onMsg)
  }, [mount])

  // The app is drawn at 1440x900 and scaled to the frame, like a window seen from further away.
  useEffect(() => {
    if (!mount || !frame.current) return
    const ro = new ResizeObserver(([en]) => setScale(en.contentRect.width / W))
    ro.observe(frame.current)
    return () => ro.disconnect()
  }, [mount])

  const pick = (i) => { pausedUntil.current = Date.now() + 10000; setCursor(null); setActiveRaw(i) }

  // On its own the tour moves a cursor to the next sidebar item, then opens it.
  useEffect(() => {
    if (!inView || reduce || live) return
    let t2
    const id = setInterval(() => {
      if (Date.now() < pausedUntil.current) return
      walkIdx.current = (walkIdx.current + 1) % WALK.length
      const next = WALK[walkIdx.current]
      const r = rowOf(next)
      setCursor({ x: r.x + 40 + Math.random() * 60, y: r.y + r.h / 2 + (Math.random() - 0.5) * 8 })
      t2 = setTimeout(() => setActiveRaw(next), 700)
    }, EVERY)
    return () => { clearInterval(id); clearTimeout(t2) }
  }, [inView, reduce, live])

  const pct = (v, of) => `${(v / of) * 100}%`

  return (
    <div ref={ref} className="overflow-hidden rounded-[20px] bg-deep-2 ring-1 ring-cream/10 md:rounded-[28px]">
      <div ref={frame} className="group relative aspect-[16/10] bg-white" role="group" aria-label="The Tasky workspace: pick a screen from the sidebar">
        {SCREENS.map((s, i) => (
          <img
            key={s.id}
            src={`/img/tour/${s.id}.webp`}
            width={W * 2} height={H * 2}
            alt={i === active ? `The Tasky ${s.name} screen` : ''}
            fetchPriority={i === 0 ? 'high' : 'low'}
            loading={i === 0 ? 'eager' : 'lazy'}
            className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-300 ${i === active && !live ? 'opacity-100' : 'opacity-0'}`}
            aria-hidden={i !== active || live}
          />
        ))}

        {!live && SCREENS.map((s, i) => {
          const r = rowOf(i)
          return (
            <button
              key={s.id}
              type="button"
              onClick={() => pick(i)}
              onMouseEnter={() => { if (!reduce) pick(i) }}
              className={`absolute z-10 hidden rounded-md transition-colors md:block ${i === active ? '' : 'hover:bg-blue/10'}`}
              style={{ left: pct(r.x, W), top: pct(r.y, H), width: pct(r.w, W), height: pct(r.h, H) }}
              aria-label={`Open ${s.name}`}
              aria-pressed={i === active}
            />
          )
        })}

        {cursor && !reduce && !live && (
          <motion.svg
            initial={{ opacity: 0, left: '40%', top: '55%' }}
            animate={{ opacity: 1, left: pct(cursor.x, W), top: pct(cursor.y, H) }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-none absolute z-20 h-[2.4%] w-auto drop-shadow-[0_2px_4px_rgba(0,0,0,.35)]"
            viewBox="0 0 16 20" aria-hidden
          >
            <path d="M1 1l5.5 15 2.2-6.1L15 7.7 1 1z" fill="#111" stroke="#fff" strokeWidth="1.4" strokeLinejoin="round" />
          </motion.svg>
        )}

        {mount && (
          <iframe
            src={`${APP}/demo`}
            title="Try the Tasky workspace"
            width={W} height={H}
            tabIndex={armed ? 0 : -1}
            aria-hidden={!live}
            style={{ transform: `scale(${scale})` }}
            className={`absolute left-0 top-0 z-30 origin-top-left border-0 bg-white transition-opacity duration-500 ${live ? 'opacity-100' : 'opacity-0'} ${armed ? '' : 'pointer-events-none'}`}
          />
        )}

        {live && !armed && (
          <button
            type="button"
            onClick={() => setArmed(true)}
            className="absolute inset-0 z-40 flex cursor-pointer items-end justify-center pb-[6%] focus:outline-none"
            aria-label="Click to use the live Tasky demo"
          >
            <span className="pill h-10 gap-2 bg-ink px-4 text-[13px] text-cream shadow-[0_12px_32px_-8px_rgba(16,32,57,.55)] ring-1 ring-cream/15 transition-all duration-300 group-hover:-translate-y-1">
              <span className="h-1.5 w-1.5 rounded-full bg-blue" />
              Live demo. Click to try it
            </span>
          </button>
        )}
      </div>

      <div className="flex items-center gap-4 bg-[#17284a] px-4 py-3 text-[12.5px] text-cream/55 sm:px-5">
        {live ? (
          <span className="flex items-center gap-2 text-cream/80">
            <span className="relative flex h-2 w-2"><span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-blue opacity-60" /><span className="relative inline-flex h-2 w-2 rounded-full bg-blue" /></span>
            {armed ? 'You are in the live workspace' : 'Live workspace'}
          </span>
        ) : (
          <>
            <div className="flex items-center gap-1.5">
              {SCREENS.map((s, i) => (
                <button key={s.id} type="button" onClick={() => pick(i)} aria-label={s.name} className={`h-1 rounded-full transition-all duration-500 ${i === active ? 'w-6 bg-blue' : 'w-2.5 bg-cream/20 hover:bg-cream/40'}`} />
              ))}
            </div>
            <span className="hidden sm:inline">The Tasky workspace</span>
            <span className="hidden text-cream/30 sm:inline">·</span>
            <span className="text-cream/80">{SCREENS[active].name}</span>
          </>
        )}
        <div className="ml-auto flex items-center gap-3 font-mono tabular-nums whitespace-nowrap">
          <span className="hidden sm:inline">{today()}</span>
          <span>{time}</span>
        </div>
      </div>
    </div>
  )
}
