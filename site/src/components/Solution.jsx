import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence, useInView } from 'motion/react'
import { Avatar, Reveal, Flag, PEOPLE, Pill, Plus, Connector, ease } from './ui'

const rows = [
  {
    title: 'Projects', meta: '3 active projects',
    list: [['Website', '12 tasks'], ['Online Store', '8 tasks'], ['Campaign', '5 tasks']],
    panel: (
      <div className="space-y-2">{[['Website', '#168bff', 12, 7], ['Online Store', '#7c5cff', 8, 3], ['Campaign', '#10b981', 5, 5]].map(([p, c, n, done]) => (
        <div key={p} className="rounded-xl bg-white px-3.5 py-2.5 text-[13px] ring-1 ring-line">
          <div className="flex items-center gap-2.5"><span className="h-2 w-2 rounded-sm" style={{ background: c }} />{p}<span className="ml-auto font-mono text-[11px] text-ink-3">{done} / {n} done</span></div>
          <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-surface"><motion.div className="h-full rounded-full" style={{ background: c }} initial={{ width: 0 }} animate={{ width: `${(done / n) * 100}%` }} transition={{ duration: 0.55, ease }} /></div>
        </div>
      ))}</div>
    ),
  },
  {
    title: 'Tasks', meta: 'This week',
    list: [['Plan the website launch', 'Today'], ['Draft the newsletter', 'Wed'], ['Send monthly invoices', 'Thu']],
    panel: (
      <div className="space-y-2">{[['Plan the website launch', 'Today', 0, '#ef4444'], ['Draft the newsletter', 'Wed', 1, '#168bff'], ['Send monthly invoices', 'Thu', 2, '#f59e0b']].map(([t, d, w, c]) => (
        <div key={t} className="flex items-center gap-2 rounded-xl bg-white px-3 py-2.5 text-[13px] ring-1 ring-line"><span className="h-3.5 w-3.5 shrink-0 rounded-full border-2 border-ink-4" /><span className="truncate">{t}</span><span className="ml-auto flex items-center gap-2 font-mono text-[11px] text-ink-3"><Flag color={c} />{d}<Avatar name={PEOPLE[w].name} color={PEOPLE[w].color} size={16} /></span></div>
      ))}</div>
    ),
  },
  {
    title: 'People', meta: '4 members',
    list: PEOPLE.map((p, i) => [p.name, ['Owner', 'Manager', 'Member', 'Part-time'][i]]),
    panel: (
      <div className="grid grid-cols-2 gap-2">{PEOPLE.map((p, i) => (
        <div key={p.name} className="flex items-center gap-2.5 rounded-xl bg-white px-3.5 py-3 text-[13px] ring-1 ring-line"><Avatar name={p.name} color={p.color} size={26} /><span className="min-w-0"><span className="block truncate">{p.name.split(' ')[0]}</span><span className="block text-[11px] text-ink-3">{['Owner', 'Manager', 'Member', 'Part-time'][i]}</span></span></div>
      ))}</div>
    ),
  },
  {
    title: 'Working hours', meta: 'Sprint 3',
    list: [['Omar', '36h / 40h'], ['Amina', '38h / 40h'], ['Yusuf', '29h / 40h'], ['Maryam', '14h / 20h']],
    panel: (
      <div className="space-y-3 rounded-xl bg-white p-4 ring-1 ring-line">{[['Omar', 36, 40], ['Amina', 38, 40], ['Yusuf', 29, 40], ['Maryam', 14, 20]].map(([n, h, max]) => (
        <div key={n}><div className="flex justify-between text-[12px]"><span>{n}</span><span className="font-mono text-[11px] text-ink-3">{h}h / {max}h</span></div><div className="mt-1 h-1.5 rounded-full bg-surface"><motion.div className={`h-full rounded-full ${h / max > 0.9 ? 'bg-amber' : 'bg-blue'}`} initial={{ width: 0 }} animate={{ width: `${(h / max) * 100}%` }} transition={{ duration: 0.55, ease }} /></div></div>
      ))}</div>
    ),
  },
]

export default function Solution() {
  const [open, setOpenRaw] = useState(0)
  const ref = useRef(null)
  const inView = useInView(ref, { amount: 0.4 })
  const pausedUntil = useRef(0)
  const setOpen = (i) => { pausedUntil.current = Date.now() + 8000; setOpenRaw(i) }
  useEffect(() => {
    if (!inView) return
    const id = setInterval(() => { if (Date.now() < pausedUntil.current) return; setOpenRaw((o) => (o + 1) % rows.length) }, 2200)
    return () => clearInterval(id)
  }, [inView])

  return (
    <section className="rule py-24 md:py-32">
      <div className="container-x">
        <div className="flex flex-col items-center text-center">
          <Reveal><h2 className="display max-w-[18ch] text-[2.3rem] sm:text-[3rem] md:text-[3.5rem]">Keep the Plan Moving, Even When Work Changes.</h2></Reveal>
          <Reveal delay={0.08}>
            <p className="mt-5 max-w-[56ch] text-balance text-[17px] leading-[1.45] text-ink/75 md:text-[20px]">Tasky is designed to bring projects, tasks, people and working hours into one workspace.</p>
            <p className="mt-3 max-w-[56ch] text-balance text-[17px] leading-[1.45] text-ink/75 md:text-[20px]">See where work stands, understand your team's availability and decide what needs to happen next.</p>
          </Reveal>
        </div>

        <Reveal delay={0.12} className="mt-4 md:mt-6"><Connector branches={4} /></Reveal>

        <Reveal delay={0.16}>
          <div ref={ref} className="card space-y-2 p-2 sm:p-3">
            {rows.map((r, i) => {
              const active = i === open
              return (
                <div key={r.title} className={`rounded-[20px] transition-colors duration-300 ${active ? 'bg-mist/70' : 'bg-cream/70 hover:bg-cream'}`}>
                  <button onClick={() => setOpen(i)} aria-expanded={active} className="grid w-full grid-cols-[1fr_auto] items-center gap-4 px-4 py-4 text-left sm:px-5 md:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)_auto]">
                    <span className="flex flex-wrap items-center gap-2">
                      <Pill>0{i + 1}</Pill>
                      <Pill>{r.title}</Pill>
                    </span>
                    <span className="hidden text-[15.5px] text-ink/70 md:block">{r.meta}</span>
                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-cream text-ink"><Plus open={active} /></span>
                  </button>
                  <AnimatePresence initial={false}>
                    {active && (
                      <motion.div key="body" initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.32, ease }} className="overflow-hidden">
                        <div className="grid gap-6 px-4 pb-5 pt-1 sm:px-5 md:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] md:gap-10 md:pb-6">
                          <ul className="self-center">
                            {r.list.map(([a, b]) => (
                              <li key={a} className="flex items-center gap-3 border-b border-ink/10 py-3 text-[15px] last:border-0">
                                <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-deep" />
                                <span className="min-w-0 flex-1 truncate">{a}</span>
                                <span className="font-mono text-[12px] text-ink-2">{b}</span>
                              </li>
                            ))}
                          </ul>
                          <div className="rounded-2xl bg-cream/60 p-4 sm:p-5">
                            <div className="mb-3 flex items-center justify-between text-[12.5px] text-ink-2">
                              <span className="flex items-center gap-2"><span className="h-2 w-2 rounded-sm bg-blue" />Noor Studio</span>
                              <span>{r.meta}</span>
                            </div>
                            {r.panel}
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              )
            })}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
