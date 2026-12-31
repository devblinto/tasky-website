import { useEffect, useRef, useState } from 'react'
import { motion, useInView } from 'motion/react'
import { PHONE, UPRIGHT, useShape } from './shape'

/* The Tasky workspace in the hero. On wide screens this is the real app: a built
   copy lives in public/app (see app-embed/README.md) and runs in a frame, drawn
   1440 wide and scaled to fit. Until it is up, eight captured screens stand in,
   with their sidebar live. Phones and upright tablets get captures of the app's
   own layout at that size (img/tour/phone, 390 x 600; img/tour/tablet, 820 x 1040),
   where a tap opens the next one. */
const W = 1440
const H = 900
const APP = '/app/index.html'
// skip: the shapes where a screen is too sparse or too cramped to show
const SCREENS = [
  { id: 'dashboard', name: 'Dashboard' },
  { id: 'inbox', name: 'Inbox' },
  { id: 'my-tasks', name: 'My Tasks' },
  { id: 'managed-by-me', name: 'Managed by Me' },
  { id: 'timesheet', name: 'Timesheet' },
  { id: 'workload', name: 'Workload' },
  { id: 'sprints', name: 'Sprints', skip: ['phone'] },
  { id: 'team', name: 'Team', skip: ['phone', 'tablet'] },
]
// Sidebar rows in the capture: same x, width and height, 38px apart.
const ROW = { x: 12, y0: 84, step: 38, w: 215, h: 36 }
const rowOf = (i) => ({ x: ROW.x, y: ROW.y0 + ROW.step * i, w: ROW.w, h: ROW.h })
const WALK = [0, 6, 5, 2, 4, 1, 7, 3] // the order the tour visits screens on its own
const EVERY = 4200
const shown = (i, shape) => !SCREENS[i].skip?.includes(shape)
const after = (list, at, shape) => { do { at = (at + 1) % list.length } while (!shown(list[at], shape)); return at }
const ALL = SCREENS.map((_, i) => i)

const clock = () => new Date().toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', second: '2-digit' })
const today = () => new Date().toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })

export default function Tour({ reduce = false }) {
  const shape = useShape()
  const ref = useRef(null)
  const frame = useRef(null)
  const inView = useInView(ref, { amount: 0.3 })
  const [active, setActiveRaw] = useState(0)
  const [cursor, setCursor] = useState(null) // { x, y } in capture pixels, or null when hidden
  const [time, setTime] = useState(clock)
  const [mount, setMount] = useState(false) // load the live app. Never on an upright tablet: there it scrolls inside, and would hold on to a swipe meant for the page
  const [live, setLive] = useState(false) // the app reported its workspace is on screen
  const [view, setView] = useState({ scale: 0.5, h: H })
  const app = useRef(null)
  const armed = useRef(false) // the visitor clicked into the app, so the wheel is the app's
  const pausedUntil = useRef(0)
  const walkIdx = useRef(0)

  // Every screen is fetched once the first one is on, so a switch never waits on the network.
  useEffect(() => { const dir = shape === 'wide' ? '' : `${shape}/`; SCREENS.forEach((s, i) => { if (!i || !shown(i, shape)) return; const im = new Image(); im.src = `/img/tour/${dir}${s.id}.webp` }) }, [shape])

  // Turning the device can leave a screen open that the new shape skips.
  useEffect(() => { if (!shown(active, shape)) setActiveRaw(0) }, [active, shape])

  useEffect(() => { const id = setInterval(() => setTime(clock()), 1000); return () => clearInterval(id) }, [])

  // The live app loads on wide screens once the page itself has.
  useEffect(() => {
    if (shape !== 'wide') { setMount(false); setLive(false); return }
    if (!inView || mount || !window.matchMedia('(min-width: 1024px)').matches) return
    const go = () => setMount(true)
    if (document.readyState === 'complete') { go(); return }
    window.addEventListener('load', go, { once: true })
    return () => window.removeEventListener('load', go)
  }, [inView, mount, shape])

  // The app says when the workspace is on screen; until then the captures stay.
  useEffect(() => {
    if (!mount) return
    const onMsg = (e) => {
      if (e.source !== app.current?.contentWindow || e.origin !== window.location.origin) return
      if (e.data?.source === 'tasky' && e.data.event === 'workspace-ready') setLive(true)
    }
    window.addEventListener('message', onMsg)
    return () => window.removeEventListener('message', onMsg)
  }, [mount])

  // Hover and clicks reach the app straight away. The wheel keeps scrolling this page
  // until the visitor clicks into the app, and again once they click back out.
  const onAppLoad = () => {
    const win = app.current?.contentWindow
    if (!win) return
    armed.current = false
    win.addEventListener('pointerdown', () => { armed.current = true }, true)
    win.addEventListener('blur', () => { armed.current = false })
    win.addEventListener('wheel', (e) => {
      if (armed.current || e.ctrlKey) return
      e.preventDefault()
      e.stopPropagation()
      const pass = new WheelEvent('wheel', { deltaX: e.deltaX, deltaY: e.deltaY, deltaMode: e.deltaMode, bubbles: true, cancelable: true })
      if (app.current.dispatchEvent(pass)) window.scrollBy(0, e.deltaY) // nobody took it: no smooth scrolling here
    }, { capture: true, passive: false })
  }

  // The app is drawn 1440 wide and scaled to the frame, like a window seen from further away; its height follows the frame.
  useEffect(() => {
    if (!mount || !frame.current) return
    const ro = new ResizeObserver(([{ contentRect: r }]) => {
      const scale = r.width / W
      if (scale) setView({ scale, h: Math.ceil(r.height / scale) })
    })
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
      walkIdx.current = after(WALK, walkIdx.current, shape)
      const next = WALK[walkIdx.current]
      const r = rowOf(next)
      setCursor({ x: r.x + 40 + Math.random() * 60, y: r.y + r.h / 2 + (Math.random() - 0.5) * 8 })
      t2 = setTimeout(() => setActiveRaw(next), 700)
    }, EVERY)
    return () => { clearInterval(id); clearTimeout(t2) }
  }, [inView, reduce, live, shape])

  const pct = (v, of) => `${(v / of) * 100}%`

  return (
    <div ref={ref} className="overflow-hidden rounded-[20px] bg-white ring-1 ring-cream/10 md:rounded-[28px]">
      <div ref={frame} className="relative aspect-[390/600] max-h-[var(--screen-max,none)] w-full overflow-hidden bg-white sm:aspect-[16/10] upright:aspect-[820/1040]" role="group" aria-label="The Tasky workspace: pick a screen from the sidebar">
        {/* The captures keep their own shape, so their sidebar lines up; a shorter frame crops the bottom. */}
        <div className="absolute inset-x-0 top-0 aspect-[390/600] sm:aspect-[16/10] upright:aspect-[820/1040]" onClick={() => { if (shape !== 'wide') pick(after(ALL, active, shape)) }}>
        {SCREENS.map((s, i) => (
          <picture key={s.id}>
          {shown(i, 'phone') && <source media={PHONE} srcSet={`/img/tour/phone/${s.id}.webp`} />}
          {shown(i, 'tablet') && <source media={UPRIGHT} srcSet={`/img/tour/tablet/${s.id}.webp`} />}
          <img
            src={`/img/tour/${s.id}.webp`}
            width={W * 2} height={H * 2}
            alt={i === active ? `The Tasky ${s.name} screen` : ''}
            fetchPriority={i === 0 ? 'high' : 'low'}
            loading={i === 0 ? 'eager' : 'lazy'}
            className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-300 ${i === active && !live ? 'opacity-100' : 'opacity-0'}`}
            aria-hidden={i !== active || live}
          />
          </picture>
        ))}

        {!live && shape === 'wide' && SCREENS.map((s, i) => {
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

        {cursor && !reduce && !live && shape === 'wide' && (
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

        {mount && (
          <iframe
            ref={app}
            src={APP}
            onLoad={onAppLoad}
            title="The Tasky workspace, running live"
            width={W} height={view.h}
            tabIndex={live ? 0 : -1}
            aria-hidden={!live}
            style={{ transform: `scale(${view.scale})` }}
            className={`absolute left-0 top-0 z-30 max-w-none origin-top-left border-0 bg-white transition-opacity duration-500 ${live ? 'opacity-100' : 'pointer-events-none opacity-0'}`}
          />
        )}
      </div>

      <div className="flex items-center gap-4 border-t border-line bg-surface px-4 py-3 text-[12.5px] text-ink-2 sm:px-5">
        {live ? (
          <span className="flex items-center gap-2 font-medium text-ink">
            <span className="relative flex h-2 w-2"><span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-blue opacity-60" /><span className="relative inline-flex h-2 w-2 rounded-full bg-blue" /></span>
            Live workspace
          </span>
        ) : (
          <>
            <div className="flex items-center gap-1.5">
              {SCREENS.map((s, i) => shown(i, shape) && (
                <button key={s.id} type="button" onClick={() => pick(i)} aria-label={s.name} className={`relative h-1 rounded-full transition-all before:absolute before:-inset-x-[3px] before:-inset-y-4 duration-500 ${i === active ? 'w-6 bg-blue' : 'w-2.5 bg-ink/20 hover:bg-ink/40'}`} />
              ))}
            </div>
            <span className="hidden sm:inline">The Tasky workspace</span>
            <span className="hidden text-ink/40 sm:inline">·</span>
            <span className="font-medium text-ink">{SCREENS[active].name}</span>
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
