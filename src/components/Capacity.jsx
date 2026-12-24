import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence, useInView } from 'motion/react'
import { Avatar, Reveal, Pill, ease, PEOPLE } from './ui'

const team = [
  { p: PEOPLE[0], avail: 40, planned: 13 },
  { p: PEOPLE[1], avail: 40, planned: 38 },
  { p: PEOPLE[2], avail: 40, planned: 29 },
  { p: PEOPLE[3], avail: 20, planned: 9 },
]
const presets = [
  { name: 'Landing page', h: 12 },
  { name: 'Brand refresh', h: 28 },
  { name: 'Shopify build', h: 46 },
  { name: 'App MVP', h: 72 },
]
const DOTS = 100

export default function Capacity() {
  const [hours, setHoursRaw] = useState(12)
  const [name, setNameRaw] = useState('Landing page')
  const demoRef = useRef(null)
  const inView = useInView(demoRef, { amount: 0.5 })
  const pausedUntil = useRef(0)
  const setHours = (h) => { pausedUntil.current = Date.now() + 12000; setHoursRaw(h) }
  const setName = (n) => { pausedUntil.current = Date.now() + 12000; setNameRaw(n) }
  useEffect(() => {
    if (!inView) return
    const id = setInterval(() => {
      if (Date.now() < pausedUntil.current) return
      setNameRaw((cur) => {
        const i = presets.findIndex((p) => p.name === cur)
        const next = presets[(i + 1) % presets.length]
        setHoursRaw(next.h)
        return next.name
      })
    }, 3200)
    return () => clearInterval(id)
  }, [inView])

  const usable = team.map((t) => Math.round(t.avail * 0.9))
  const total = usable.reduce((a, b) => a + b, 0)
  const planned = team.reduce((a, t) => a + t.planned, 0)
  const free = total - planned
  const fits = Math.min(hours, free)
  const overflow = Math.max(0, hours - free)
  const state = overflow > 0 ? 'red' : hours > free * 0.8 ? 'amber' : 'green'
  const verdict = state === 'red' ? 'Not this sprint.' : state === 'amber' ? "Yes, but it's tight." : "Yes, there's room."
  const detail = state === 'red'
    ? `${overflow}h won't fit. Move work, extend the dates or say not yet.`
    : `${free - hours}h still free across the team after this project.`
  const big = state === 'red' ? `-${overflow}h` : `${free - hours}h`
  const caption = state === 'red' ? `short for ${name.toLowerCase()} in Sprint 3.` : `still free across the team after ${name.toLowerCase()}.`

  const perDot = total / DOTS
  const nPlanned = Math.round(planned / perDot)
  const nProject = Math.round(fits / perDot)
  const dots = Array.from({ length: DOTS }, (_, i) => (i < nPlanned ? 'planned' : i < nPlanned + nProject ? 'project' : 'free'))

  return (
    <section id="capacity" className="rule py-24 md:py-32">
      <div className="container-x">
        <div className="flex flex-col items-center text-center">
          <Reveal><h2 className="display max-w-[18ch] text-[2.3rem] sm:text-[3rem] md:text-[3.5rem]">Before You Say Yes to Another Project</h2></Reveal>
          <Reveal delay={0.08}><p className="mt-5 max-w-[48ch] text-[17px] leading-[1.45] text-ink/75 md:text-[20px]">A new project comes in. Does your team have the time?</p></Reveal>
        </div>

        <Reveal delay={0.12} y={36} className="mt-14 md:mt-20">
          <div ref={demoRef} className="grid gap-10 md:grid-cols-[1fr_1.1fr] lg:grid-cols-[1fr_1fr_1.1fr] lg:gap-12">
            <div className="flex flex-col">
              <div className="flex flex-wrap gap-2">
                <Pill tone="ghost">Sprint 3</Pill>
                <Pill tone="ghost">Capacity</Pill>
              </div>
              <AnimatePresence mode="wait">
                <motion.div key={big} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -14 }} transition={{ duration: 0.4, ease }} className="mt-auto pt-10">
                  <div className={`display text-[6rem] tracking-[-0.05em] sm:text-[8rem] lg:text-[9.5rem] ${state === 'red' ? 'text-red' : 'text-deep'}`}>{big}</div>
                  <p className="mt-2 max-w-[26ch] text-[15.5px] text-ink/70">{caption}</p>
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="flex items-center justify-center md:order-last lg:order-none">
              <div className="grid w-full max-w-[380px] grid-cols-10 gap-[6px] sm:gap-2" aria-label="Team capacity this sprint, each dot is about one and a quarter hours">
                {dots.map((d, i) => (
                  <motion.span
                    key={i}
                    animate={{ backgroundColor: d === 'planned' ? '#1f4e7f' : d === 'project' ? (state === 'red' ? '#ef4444' : '#168bff') : '#d7dde6' }}
                    transition={{ duration: 0.35, delay: d === 'project' ? ((i - nPlanned) % 10) * 0.02 : 0 }}
                    className="aspect-square w-full rounded-full"
                  />
                ))}
              </div>
            </div>

            <div className="flex flex-col md:col-span-2 lg:col-span-1">
              <div className="text-[13px] text-ink-3">Try a project</div>
              <div className="mt-3 flex flex-wrap gap-2">
                {presets.map((p) => (
                  <button key={p.name} onClick={() => { setHours(p.h); setName(p.name) }} className={`h-10 rounded-full px-4 text-[14px] transition-colors ${name === p.name ? 'bg-ink text-cream' : 'bg-ink/5 text-ink hover:bg-ink/10'}`}>
                    {p.name} <span className="font-mono text-[11px] opacity-60">{p.h}h</span>
                  </button>
                ))}
              </div>
              <label className="mt-6 block">
                <div className="flex items-baseline justify-between"><span className="text-[13px] text-ink-3">Or size it yourself</span><span className="font-mono text-[13px]">{hours}h</span></div>
                <input type="range" min="0" max="80" step="2" value={hours} onChange={(e) => { setHours(+e.target.value); setName('Custom') }} className="mt-2 h-1.5 w-full cursor-pointer appearance-none rounded-full [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-ink" style={{ background: `linear-gradient(to right, #168bff ${(hours / 80) * 100}%, rgba(16,32,57,0.12) ${(hours / 80) * 100}%)` }} />
              </label>
              <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-[12.5px] text-ink-3">
                <span className="flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-full bg-deep" />Planned</span>
                <span className="flex items-center gap-1.5"><span className={`h-2.5 w-2.5 rounded-full ${state === 'red' ? 'bg-red' : 'bg-blue'}`} />{name}</span>
                <span className="flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-full bg-mist" />Free</span>
              </div>
              <div className="mt-6 border-t border-ink/10 pt-5">
                <AnimatePresence mode="wait">
                  <motion.div key={verdict} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.35, ease }}>
                    <div className="display-md text-[1.7rem] sm:text-[2rem]">{verdict}</div>
                    <p className="mt-1.5 text-[14.5px] text-ink/65">{detail}</p>
                  </motion.div>
                </AnimatePresence>
                <div className="mt-4 flex items-center gap-2">
                  {team.map((t, i) => {
                    const pct = (t.planned / t.avail) * 100
                    return <span key={t.p.name} className="flex items-center gap-1.5 rounded-full bg-ink/5 py-1 pl-1 pr-2.5 text-[11.5px] text-ink/70"><Avatar name={t.p.name} color={t.p.color} size={18} />{Math.round(pct)}%</span>
                  })}
                </div>
              </div>
            </div>
          </div>
        </Reveal>

        <div className="mt-14 grid gap-4 border-t border-ink/10 pt-8 md:mt-20 md:grid-cols-2 md:gap-10 md:pt-10">
          <Reveal><p className="text-[17px] leading-[1.45] text-ink/75 md:text-[19px]">Tasky helps you see what's planned, who's available and how much more your team can take on.</p></Reveal>
          <Reveal delay={0.08}><p className="text-[17px] leading-[1.45] text-ink/75 md:text-[19px]">A better plan begins with knowing what your team can realistically take on.</p></Reveal>
        </div>
      </div>
    </section>
  )
}
