import { useEffect, useRef, useState } from 'react'
import { motion, useInView, animate } from 'motion/react'
import { Avatar, Check, Flag, ease, PEOPLE } from './ui'

function useLoop(ref, steps, interval) {
  const inView = useInView(ref, { amount: 0.4 })
  const [i, setI] = useState(0)
  useEffect(() => {
    if (!inView) return
    setI(0)
    const id = setInterval(() => setI((x) => (x + 1) % steps), interval)
    return () => clearInterval(id)
  }, [inView, steps, interval])
  return i
}

/* 1. Project & task management */
export function TaskListViz() {
  const ref = useRef(null)
  const step = useLoop(ref, 5, 1300)
  const rows = [
    { t: 'Plan the website launch', who: 0, p: '#ef4444', d: 'Today' },
    { t: 'Prepare the environment', who: 2, p: '#168bff', d: 'Tomorrow' },
    { t: 'Check accessibility', who: 3, p: '#9aa6b8', d: 'No date' },
    { t: 'Draft the newsletter', who: 1, p: '#168bff', d: 'Dec 21' },
  ]
  return (
    <div ref={ref} className="@container rounded-2xl bg-white ring-1 ring-line ">
      <div className="flex items-center justify-between border-b border-line px-3.5 py-2.5">
        <div className="flex items-center gap-2 text-[12.5px] font-medium"><span className="h-2 w-2 rounded-sm bg-blue" /> Website · To do</div>
        <div className="flex gap-1 font-mono text-[10px] text-ink-2"><span className="rounded bg-surface px-1.5 py-0.5">List</span><span className="px-1.5 py-0.5">Board</span></div>
      </div>
      {rows.map((r, i) => {
        const done = i < step
        return (
          <div key={r.t} className="flex items-center gap-2 border-b border-line/70 px-3 py-2.5 text-[13px] last:border-0 sm:gap-2.5 sm:px-3.5">
            <motion.span
              animate={{ background: done ? '#10b981' : '#ffffff', borderColor: done ? '#10b981' : '#9aa6b8' }}
              className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full border-2"
            >
              {done && <Check className="h-2.5 w-2.5" />}
            </motion.span>
            <motion.span animate={{ opacity: done ? 0.45 : 1 }} className={`flex-1 truncate font-medium ${done ? 'line-through' : ''}`}>{r.t}</motion.span>
            <Flag color={r.p} />
            <span className="hidden font-mono text-[10.5px] text-ink-3 @[316px]:inline">{r.d}</span>
            <Avatar name={PEOPLE[r.who].name} color={PEOPLE[r.who].color} size={20} />
          </div>
        )
      })}
    </div>
  )
}

/* 2. Sprint planning */
export function SprintViz() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0.5 })
  const [pct, setPct] = useState(0)
  useEffect(() => {
    if (!inView) return
    const c = animate(0, 72, { duration: 1.6, ease: 'easeOut', onUpdate: (v) => setPct(Math.round(v)) })
    return () => c.stop()
  }, [inView])
  const days = Array.from({ length: 10 })
  return (
    <div ref={ref} className="rounded-2xl bg-white p-4 ring-1 ring-line ">
      <div className="flex items-center justify-between">
        <div>
          <div className="text-[13px] font-medium">Sprint 2 · Launch sprint</div>
          <div className="font-mono text-[10.5px] text-ink-3">Jan 11 – Jan 22 · 10 working days</div>
        </div>
        <span className="rounded-full bg-green/10 px-2 py-0.5 text-[10.5px] font-medium text-green">Active</span>
      </div>
      <div className="mt-4 flex items-end justify-between">
        <span className="font-display text-[34px] font-medium leading-none">{pct}%</span>
        <span className="text-[11px] text-ink-3">18 of 25 tasks</span>
      </div>
      <div className="mt-2 h-2 overflow-hidden rounded-full bg-surface">
        <motion.div className="h-full rounded-full bg-blue" initial={{ width: 0 }} animate={{ width: inView ? '72%' : 0 }} transition={{ duration: 1.6, ease: 'easeOut' }} />
      </div>
      <div className="mt-4 grid grid-cols-10 gap-1">
        {days.map((_, i) => (
          <motion.div
            key={i}
            initial={{ scaleY: 0.2, opacity: 0.4 }}
            animate={inView ? { scaleY: 1, opacity: 1 } : {}}
            transition={{ delay: 0.2 + i * 0.06, duration: 0.5, ease }}
            className={`h-6 origin-bottom rounded-sm ${i < 7 ? 'bg-blue/80' : 'bg-line'}`}
          />
        ))}
      </div>
      <div className="mt-1.5 flex justify-between font-mono text-[9.5px] text-ink-4"><span>Mon 11</span><span>Fri 22</span></div>
    </div>
  )
}

/* 3. Workload & capacity */
export function CapacityViz() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0.5 })
  const rows = [
    { p: PEOPLE[0], h: 33, c: '#f59e0b' },
    { p: PEOPLE[1], h: 100, c: '#ef4444' },
    { p: PEOPLE[2], h: 76, c: '#10b981' },
    { p: PEOPLE[3], h: 58, c: '#168bff' },
  ]
  return (
    <div ref={ref} className="space-y-2.5">
      {rows.map((r, i) => (
        <div key={r.p.name} className="rounded-xl bg-white px-3 py-2.5 ring-1 ring-line">
          <div className="flex items-center justify-between text-[12px]">
            <div className="flex items-center gap-2"><Avatar name={r.p.name} color={r.p.color} size={20} /><span className="font-medium">{r.p.name.split(' ')[0]}</span></div>
            <span className="font-mono text-[10.5px]" style={{ color: r.c }}>{Math.round(r.h * 0.4)}h / 40h</span>
          </div>
          <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-surface">
            <motion.div className="h-full rounded-full" style={{ background: r.c }} initial={{ width: 0 }} animate={inView ? { width: `${Math.min(r.h, 100)}%` } : {}} transition={{ duration: 1.1, delay: 0.1 + i * 0.12, ease }} />
          </div>
        </div>
      ))}
    </div>
  )
}

/* 4. Time tracking */
export function TimeViz() {
  const ref = useRef(null)
  const inView = useInView(ref, { amount: 0.5 })
  const [s, setS] = useState(8048)
  useEffect(() => { if (!inView) return; const id = setInterval(() => setS((x) => x + 1), 1000); return () => clearInterval(id) }, [inView])
  const hh = String(Math.floor(s / 3600)).padStart(2, '0'), mm = String(Math.floor((s % 3600) / 60)).padStart(2, '0'), ss = String(s % 60).padStart(2, '0')
  return (
    <div className="space-y-3" ref={ref}>
      <div className="flex items-center justify-between rounded-xl bg-ink px-4 py-3 text-white">
        <div>
          <div className="text-[11px] text-white/60">Timer running</div>
          <div className="font-mono text-[20px] font-medium tabular-nums">{hh}:{mm}:{ss}</div>
        </div>
        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-red"><span className="h-3 w-3 rounded-sm bg-white" /></span>
      </div>
      <div className="rounded-xl bg-white p-3 ring-1 ring-line">
        {[['Estimated', 60, '#9aa6b8', '6h'], ['Logged', 75, '#168bff', '7h 30m']].map(([l, w, c, v], i) => (
          <div key={l} className={i ? 'mt-2.5' : ''}>
            <div className="flex justify-between text-[11px]"><span className="text-ink-3">{l}</span><span className="font-mono">{v}</span></div>
            <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-surface"><motion.div className="h-full rounded-full" style={{ background: c }} initial={{ width: 0 }} animate={inView ? { width: `${w}%` } : {}} transition={{ duration: 1, delay: 0.2 + i * 0.15, ease }} /></div>
          </div>
        ))}
      </div>
    </div>
  )
}

/* 5. Team collaboration */
export function CollabViz() {
  const ref = useRef(null)
  const step = useLoop(ref, 4, 1500)
  const msgs = [
    { who: 1, text: 'Moved the launch to Thursday, client approved.' },
    { who: 0, text: <>Thanks! <span className="rounded bg-blue-soft px-1 text-blue">@Yusuf</span> can you prep staging?</> },
    { who: 2, text: 'On it. Logging 2h against the task.' },
  ]
  return (
    <div ref={ref} className="space-y-2">
      {msgs.map((m, i) => (
        <motion.div
          key={i}
          animate={{ opacity: i < step ? 1 : 0, y: i < step ? 0 : 10, scale: i < step ? 1 : 0.98 }}
          transition={{ duration: 0.45, ease }}
          className={`flex items-start gap-2 ${m.who === 0 ? 'flex-row-reverse' : ''}`}
        >
          <Avatar name={PEOPLE[m.who].name} color={PEOPLE[m.who].color} size={22} />
          <div className={`max-w-[85%] rounded-2xl px-3 py-2 text-[12.5px] leading-snug ring-1 ring-line ${m.who === 0 ? 'bg-blue-soft/70 rounded-tr-sm' : 'bg-white rounded-tl-sm'}`}>{m.text}</div>
        </motion.div>
      ))}
    </div>
  )
}

/* 6. Sprint outcome */
function Counter({ to, suffix = '' }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0.6 })
  const [v, setV] = useState(0)
  useEffect(() => { if (!inView) return; const c = animate(0, to, { duration: 1.4, ease: 'easeOut', onUpdate: (x) => setV(Math.round(x)) }); return () => c.stop() }, [inView, to])
  return <span ref={ref}>{v}{suffix}</span>
}
export function OutcomeViz() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0.4 })
  const segs = [['Completed', 18, '#10b981'], ['In review', 3, '#168bff'], ['Unplanned', 3, '#f59e0b'], ['Open', 4, '#e3e8f0']]
  const total = segs.reduce((a, s) => a + s[1], 0)
  return (
    <div ref={ref} className="grid gap-4">
      <div className="rounded-2xl bg-white p-4 ring-1 ring-line ">
        <div className="flex items-center justify-between"><span className="text-[13px] font-medium">Sprint overview</span><span className="font-mono text-[10.5px] text-ink-3">Sprint 2 · completed</span></div>
        <div className="mt-4 flex h-3 w-full overflow-hidden rounded-full bg-surface">
          {segs.map(([l, n, c], i) => (
            <motion.div key={l} style={{ background: c }} initial={{ width: 0 }} animate={inView ? { width: `${(n / total) * 100}%` } : {}} transition={{ duration: 1, delay: i * 0.15, ease }} />
          ))}
        </div>
        <div className="mt-3 grid grid-cols-2 gap-x-5 gap-y-1.5 sm:grid-cols-4 sm:gap-2">
          {segs.map(([l, n, c]) => (
            <div key={l} className="flex items-center justify-between sm:block"><div className="flex items-center gap-1.5 whitespace-nowrap text-[10.5px] text-ink-3"><span className="h-2 w-2 shrink-0 rounded-full" style={{ background: c }} />{l}</div><div className="font-display text-[15px] font-medium sm:text-[20px]"><Counter to={n} /></div></div>
          ))}
        </div>
      </div>
      <div className="grid grid-cols-2 gap-3">
        {[['Tasks done', 75, '%'], ['Outcome achieved', 4, ' / 5'], ['Out of sprint', 3, ''], ['Hours logged', 212, 'h']].map(([l, n, s], i) => (
          <div key={l} className={`${i > 1 ? 'max-md:hidden' : ''} rounded-2xl bg-white p-4 ring-1 ring-line`}>
            <div className="text-[11px] text-ink-3">{l}</div>
            <div className="mt-1 font-display text-[26px] font-medium leading-none"><Counter to={n} suffix={s} /></div>
          </div>
        ))}
      </div>
    </div>
  )
}
