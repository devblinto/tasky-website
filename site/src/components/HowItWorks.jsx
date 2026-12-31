import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence, useInView } from 'motion/react'
import { Reveal, Avatar, Flag, Check, Connector, PEOPLE, ease } from './ui'

const steps = [
  { t: 'Plan the Work', d: 'Set priorities and sprint goals.', hint: 'Sprint 3 · Noor Studio' },
  { t: 'Share the Workload', d: 'Assign tasks based on team capacity.', hint: 'Team capacity · this sprint' },
  { t: 'Move Work Forward', d: 'Track progress, time and changing priorities.', hint: 'Board · Website project' },
  { t: 'Reflect and Improve', d: 'Review outcomes and plan the next sprint.', hint: 'Sprint 3 review' },
]

function usePhase(ref, count, every) {
  const inView = useInView(ref, { amount: 0.4 })
  const [phase, setPhase] = useState(0)
  useEffect(() => {
    if (!inView) return
    const id = setInterval(() => setPhase((p) => (p + 1) % count), every)
    return () => clearInterval(id)
  }, [inView, count, every])
  return phase
}

const spring = { type: 'spring', stiffness: 260, damping: 30 }

function PlanViz() {
  const ref = useRef(null)
  const phase = usePhase(ref, 3, 2200)
  const base = [
    { id: 'a', t: 'Design the pricing page', p: '#f59e0b', h: '6h' },
    { id: 'b', t: 'Set up product collections', p: '#168bff', h: '4h' },
    { id: 'c', t: 'Write launch email', p: '#9aa6b8', h: '2h' },
    { id: 'd', t: 'Fix checkout bug', p: '#ef4444', h: '3h' },
  ]
  const orders = [['a', 'b', 'c', 'd'], ['d', 'a', 'b', 'c'], ['d', 'a', 'c', 'b']]
  const items = orders[phase].map((id) => base.find((b) => b.id === id))
  return (
    <div ref={ref} className="w-full">
      <div className="flex items-center justify-between text-[12px] text-ink-3">
        <span className="font-medium text-ink">Sprint goal</span>
        <span className="font-mono">Dec 15 – Dec 26</span>
      </div>
      <div className="mt-1 text-[14px] text-ink-2">Launch the new store before the holiday push.</div>
      <div className="mt-4 space-y-2">
        {items.map((it, i) => (
          <motion.div key={it.id} layout transition={spring} className="flex items-center gap-2 rounded-lg bg-white px-3 py-2.5 ring-1 ring-line sm:gap-3">
            <span className="font-mono text-[11px] text-ink-3">{i + 1}</span>
            <span className="flex-1 truncate text-[13.5px] font-medium">{it.t}</span>
            <Flag color={it.p} />
            <span className="font-mono text-[11px] text-ink-3">{it.h}</span>
          </motion.div>
        ))}
      </div>
    </div>
  )
}

function ShareViz() {
  const ref = useRef(null)
  const phase = usePhase(ref, 2, 2600)
  const rows = [
    { p: PEOPLE[0], cap: 40, base: 34, extra: phase === 0 ? 8 : 0 },
    { p: PEOPLE[1], cap: 40, base: 30, extra: 0 },
    { p: PEOPLE[2], cap: 40, base: 22, extra: phase === 1 ? 8 : 0 },
    { p: PEOPLE[3], cap: 20, base: 12, extra: 0 },
  ]
  return (
    <div ref={ref} className="w-full">
      <div className="flex items-center justify-between text-[12px] text-ink-3">
        <span className="font-medium text-ink">Assign: Set up product collections</span>
        <span className="font-mono">8h</span>
      </div>
      <div className="mt-4 space-y-3">
        {rows.map(({ p, cap, base, extra }) => {
          const total = base + extra
          const over = total > cap
          return (
            <div key={p.name} className="flex items-center gap-3">
              <Avatar name={p.name} color={p.color} size={24} />
              <span className="w-[92px] truncate text-[13px] font-medium">{p.name.split(' ')[0]}</span>
              <div className="relative h-2.5 flex-1 overflow-hidden rounded-full bg-white ring-1 ring-line">
                <div className="absolute inset-y-0 left-0 rounded-full bg-ink/15" style={{ width: `${(base / cap) * 100}%` }} />
                <motion.div className={`absolute inset-y-0 rounded-full ${over ? 'bg-red' : 'bg-blue'}`} initial={false} animate={{ left: `${(base / cap) * 100}%`, width: extra ? `${(extra / cap) * 100}%` : '0%' }} transition={{ duration: 0.6, ease }} />
              </div>
              <span className={`w-[64px] text-right font-mono text-[11px] ${over ? 'text-red-ink' : 'text-ink-3'}`}>{total}h / {cap}h</span>
            </div>
          )
        })}
      </div>
      <AnimatePresence mode="wait">
        <motion.div key={phase} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.3 }} className={`mt-4 rounded-lg px-3 py-2 text-[12.5px] ${phase === 0 ? 'bg-red/10 text-red-ink' : 'bg-green/10 text-green-ink'}`}>
          {phase === 0 ? 'Omar would be at 42h of 40h. Try Yusuf instead.' : 'Assigned to Yusuf. Everyone stays under capacity.'}
        </motion.div>
      </AnimatePresence>
    </div>
  )
}

function MoveViz() {
  const ref = useRef(null)
  const phase = usePhase(ref, 3, 2000)
  const cols = ['To do', 'In progress', 'Done']
  const cards = [
    { id: 'x', t: 'Pricing page', col: Math.min(2, phase), p: PEOPLE[3] },
    { id: 'y', t: 'Collections', col: phase >= 2 ? 1 : 0, p: PEOPLE[2] },
    { id: 'z', t: 'Checkout bug', col: 2, p: PEOPLE[0] },
    { id: 'w', t: 'Launch email', col: 0, p: PEOPLE[1] },
  ]
  return (
    <div ref={ref} className="@container w-full">
      {/* Columns sit side by side when there is room for the task names, stacked when there is not */}
      <div className="grid grid-cols-1 gap-2 @[400px]:grid-cols-3">
        {cols.map((c, ci) => (
          <div key={c} className="rounded-lg bg-white p-2 ring-1 ring-line @[400px]:min-h-[150px]">
            <div className="flex items-center justify-between px-1 text-[11px] text-ink-3">
              <span>{c}</span>
              <span className="font-mono">{cards.filter((k) => k.col === ci).length}</span>
            </div>
            <div>
              {cards.filter((k) => k.col === ci).map((k) => (
                <motion.div key={k.id} layoutId={`mv-${k.id}`} transition={spring} className={`mt-2 rounded-md px-2 py-1.5 text-[12px] ring-1 ring-line ${ci === 2 ? 'bg-surface text-ink-3 line-through' : 'bg-white'}`}>
                  <div className="flex items-center justify-between gap-1">
                    <span className="truncate">{k.t}</span>
                    <Avatar name={k.p.name} color={k.p.color} size={16} />
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        ))}
      </div>
      <div className="mt-3 flex items-center justify-between rounded-lg bg-white px-3 py-2 ring-1 ring-line text-[12px]">
        <span className="flex items-center gap-2"><span className={`h-1.5 w-1.5 rounded-full ${phase === 1 ? 'bg-blue' : 'bg-line'}`} />{phase === 1 ? 'Timer running · Pricing page' : phase === 2 ? 'Logged 5h 30m · Pricing page' : 'Nothing running'}</span>
        <span className="font-mono text-ink-3">{phase === 1 ? '02:14:08' : phase === 2 ? '05:30:00' : '00:00:00'}</span>
      </div>
    </div>
  )
}

function ReflectViz() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0.4 })
  const stats = [
    { l: 'Completed', v: '11 / 12', w: 92 },
    { l: 'Estimated', v: '48h', w: 80 },
    { l: 'Logged', v: '52h', w: 87 },
  ]
  return (
    <div ref={ref} className="w-full">
      <div className="grid grid-cols-3 gap-2">
        {stats.map((s, i) => (
          <div key={s.l} className="rounded-lg bg-white p-3 ring-1 ring-line">
            <div className="text-[11px] text-ink-3">{s.l}</div>
            <div className="mt-1 whitespace-nowrap font-display text-[20px] font-semibold tracking-tight">{s.v}</div>
            <div className="mt-2 h-1 overflow-hidden rounded-full bg-surface">
              <motion.div className="h-full rounded-full bg-blue" initial={{ width: 0 }} animate={inView ? { width: `${s.w}%` } : {}} transition={{ duration: 0.9, delay: 0.2 + i * 0.1, ease }} />
            </div>
          </div>
        ))}
      </div>
      <div className="mt-3 rounded-lg bg-white p-3 ring-1 ring-line">
        <div className="text-[11px] text-ink-3">Carried over</div>
        <div className="mt-1.5 flex items-center gap-2 text-[13px]">
          <span className="flex-1 truncate font-medium">Launch email</span>
          <Avatar name={PEOPLE[1].name} color={PEOPLE[1].color} size={18} />
          <span className="font-mono text-[11px] text-ink-3">2h</span>
          <motion.span initial={{ opacity: 0, x: -6 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ delay: 1.1, duration: 0.4 }} className="rounded-md bg-blue/10 px-1.5 py-0.5 text-[11px] text-blue">→ Sprint 4</motion.span>
        </div>
      </div>
      <motion.div initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}} transition={{ delay: 1.4 }} className="mt-3 flex items-center gap-2 text-[12.5px] text-green-ink">
        <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-green"><Check className="h-2.5 w-2.5" /></span>
        Sprint 3 closed. Estimates were 8% under, so Sprint 4 plans at 44h.
      </motion.div>
    </div>
  )
}

const VIZ = [PlanViz, ShareViz, MoveViz, ReflectViz]

function StepCard({ i, s }) {
  const Viz = VIZ[i]
  return (
    <Reveal delay={(i % 2) * 0.1} y={24} className="h-full">
      <div className="flex h-full flex-col p-5 sm:p-8 md:p-10 lg:p-6 xl:p-10">
        <div className="flex items-start gap-5">
          <span className="display text-[2.4rem] leading-none text-ink/25 md:text-[2.8rem]">0{i + 1}</span>
          <div className="pt-1">
            <h3 className="display-md text-[1.8rem] sm:text-[2rem]">{s.t}</h3>
            <p className="mt-2 max-w-[34ch] text-[15.5px] leading-[1.5] text-ink/70">{s.d}</p>
          </div>
        </div>
        <div className="mt-7 border border-ink/10 bg-white p-3 text-ink sm:p-5 lg:p-3 xl:p-5">
          <div className="mb-3 flex items-center gap-2 text-[12px] text-ink-3">
            <span className="h-2 w-2 rounded-sm bg-blue" />
            <span>{s.hint}</span>
          </div>
          <Viz />
        </div>
      </div>
    </Reveal>
  )
}

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="rule py-24 md:py-32">
      <div className="container-x">
        <div className="flex flex-col items-center text-center">
          <Reveal><h2 className="display max-w-[18ch] text-[2.3rem] sm:text-[3rem] md:text-[3.5rem]">Find a Better Rhythm for Your Team.</h2></Reveal>
        </div>
        <Reveal delay={0.1} className="mt-6 hidden lg:block"><Connector branches={2} /></Reveal>
        <div className="mt-10 grid grid-cols-1 border border-ink/10 lg:mt-0 lg:grid-cols-2 [&>*]:border-ink/10 [&>*:not(:last-child)]:border-b lg:[&>*:nth-child(odd)]:border-r lg:[&>*:nth-child(-n+2)]:border-b lg:[&>*:nth-child(n+3)]:border-b-0">
          {steps.map((s, i) => <StepCard key={s.t} i={i} s={s} />)}
        </div>
      </div>
    </section>
  )
}
