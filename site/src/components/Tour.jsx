import { useEffect, useRef, useState } from 'react'
import { motion, useInView } from 'motion/react'

/* The Tasky workspace, captured screen by screen from the live prototype at 1440x900.
   The captured sidebar is live: hovering or clicking an item opens that screen. */
const W = 1440
const H = 900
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
  const inView = useInView(ref, { amount: 0.3 })
  const [active, setActiveRaw] = useState(0)
  const [cursor, setCursor] = useState(null) // { x, y } in capture pixels, or null when hidden
  const [time, setTime] = useState(clock)
  const pausedUntil = useRef(0)
  const walkIdx = useRef(0)

  // Every screen is fetched once the first one is on, so a switch never waits on the network.
  useEffect(() => { SCREENS.slice(1).forEach((s) => { const im = new Image(); im.src = `/img/tour/${s.id}.webp` }) }, [])

  useEffect(() => { const id = setInterval(() => setTime(clock()), 1000); return () => clearInterval(id) }, [])

  const pick = (i) => { pausedUntil.current = Date.now() + 10000; setCursor(null); setActiveRaw(i) }

  // On its own the tour moves a cursor to the next sidebar item, then opens it.
  useEffect(() => {
    if (!inView || reduce) return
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
  }, [inView, reduce])

  const pct = (v, of) => `${(v / of) * 100}%`

  return (
    <div ref={ref} className="overflow-hidden rounded-[20px] bg-deep-2 ring-1 ring-cream/10 md:rounded-[28px]">
      <div className="relative aspect-[16/10] bg-white" role="group" aria-label="The Tasky workspace: pick a screen from the sidebar">
        {SCREENS.map((s, i) => (
          <img
            key={s.id}
            src={`/img/tour/${s.id}.webp`}
            width={W * 2} height={H * 2}
            alt={i === active ? `The Tasky ${s.name} screen` : ''}
            fetchPriority={i === 0 ? 'high' : 'low'}
            loading={i === 0 ? 'eager' : 'lazy'}
            className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-300 ${i === active ? 'opacity-100' : 'opacity-0'}`}
            aria-hidden={i !== active}
          />
        ))}

        {SCREENS.map((s, i) => {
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

        {cursor && !reduce && (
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
      </div>

      <div className="flex items-center gap-4 bg-[#17284a] px-4 py-3 text-[12.5px] text-cream/55 sm:px-5">
        <div className="flex items-center gap-1.5">
          {SCREENS.map((s, i) => (
            <button key={s.id} type="button" onClick={() => pick(i)} aria-label={s.name} className={`h-1 rounded-full transition-all duration-500 ${i === active ? 'w-6 bg-blue' : 'w-2.5 bg-cream/20 hover:bg-cream/40'}`} />
          ))}
        </div>
        <span className="hidden sm:inline">The Tasky workspace</span>
        <span className="hidden text-cream/30 sm:inline">·</span>
        <span className="text-cream/80">{SCREENS[active].name}</span>
        <div className="ml-auto flex items-center gap-3 font-mono tabular-nums whitespace-nowrap">
          <span className="hidden sm:inline">{today()}</span>
          <span>{time}</span>
        </div>
      </div>
    </div>
  )
}
