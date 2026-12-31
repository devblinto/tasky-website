import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence, useScroll, useMotionValueEvent, useReducedMotion } from 'motion/react'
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

const usable = team.map((t) => Math.round(t.avail * 0.9))
const total = usable.reduce((a, b) => a + b, 0)
const planned = team.reduce((a, t) => a + t.planned, 0)
const free = total - planned
const perDot = total / DOTS
const nPlanned = Math.round(planned / perDot)

/* Scroll script: the planned work fills in first, then each project is tried in turn. */
const FILL = [0.02, 0.2]
const TRY = [0.26, 0.94]
const SLICE = (TRY[1] - TRY[0]) / presets.length
const HOLD = 0.7 // part of each slice spent growing the project; the rest holds the verdict

const clamp = (v) => Math.min(1, Math.max(0, v))
const smooth = (k) => k * k * (3 - 2 * k)

function readScroll(v) {
  const fill = smooth(clamp((v - FILL[0]) / (FILL[1] - FILL[0])))
  if (v < TRY[0]) return { fill, k: -1, hours: 0 }
  const k = Math.min(presets.length - 1, Math.floor((v - TRY[0]) / SLICE))
  const local = clamp(((v - TRY[0]) - k * SLICE) / (SLICE * HOLD))
  const hours = Math.round((presets[k].h * smooth(local)) / 2) * 2
  return { fill: 1, k, hours }
}

/* Screens the pinned stage can't fit on. They get the section unpinned, at its natural height. */
const TOO_SMALL = '(max-height: 599px), (min-width: 768px) and (max-width: 1023px) and (max-height: 919px)'

export default function Capacity() {
  const reduce = useReducedMotion()
  const [small, setSmall] = useState(() => window.matchMedia(TOO_SMALL).matches)
  useEffect(() => {
    const mq = window.matchMedia(TOO_SMALL)
    const update = () => setSmall(mq.matches)
    mq.addEventListener('change', update)
    return () => mq.removeEventListener('change', update)
  }, [])
  const still = Boolean(reduce || small)
  return <Stage key={String(still)} reduce={still} />
}

function Stage({ reduce }) {
  const ref = useRef(null)
  const [s, setS] = useState({ fill: 0, k: -1, hours: 0 })
  const [pick, setPick] = useState(0)

  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })
  useMotionValueEvent(scrollYProgress, 'change', (v) => {
    const next = readScroll(v)
    setS((cur) => (cur.fill === next.fill && cur.k === next.k && cur.hours === next.hours ? cur : next))
  })

  const { fill, k, hours } = reduce ? { fill: 1, k: pick, hours: presets[pick].h } : s
  const name = k >= 0 ? presets[k].name : null
  const fits = Math.min(hours, free)
  const overflow = Math.max(0, hours - free)
  const state = overflow > 0 ? 'red' : hours > free * 0.8 ? 'amber' : 'green'
  const verdict = state === 'red' ? 'Not this sprint.' : state === 'amber' ? "Yes, but it's tight." : "Yes, there's room."
  const detail = state === 'red'
    ? `${overflow}h won't fit. Move work, extend the dates or say not yet.`
    : name ? `${free - hours}h still free across the team after this project.` : `${free}h still free across the team this sprint.`
  const big = state === 'red' ? `-${overflow}h` : `${free - hours}h`
  const caption = state === 'red' ? `short for ${name} in Sprint 3.` : name ? `still free across the team after ${name}.` : 'still free across the team in Sprint 3.'

  const shownPlanned = Math.round(fill * nPlanned)
  const nProject = Math.round(fits / perDot)
  const dots = Array.from({ length: DOTS }, (_, i) => (i < shownPlanned ? 'planned' : i >= nPlanned && i < nPlanned + nProject ? 'project' : 'free'))

  const jumpTo = (i) => {
    if (reduce) { setPick(i); return }
    const el = ref.current
    if (!el) return
    const top = el.getBoundingClientRect().top + window.scrollY
    const track = el.offsetHeight - window.innerHeight
    const target = TRY[0] + (i + HOLD + 0.08) * SLICE
    const y = top + target * track
    if (window.__lenis) window.__lenis.scrollTo(y, { duration: 1 })
    else window.scrollTo({ top: y, behavior: 'smooth' })
  }

  const stage = (
    <div className="container-x">
      <div className="flex flex-col items-center text-center">
        <h2 className="display max-w-[18ch] text-[1.9rem] sm:text-[2.6rem] md:text-[3.2rem] tall:text-[4.6rem] wide:text-[3.5rem] wide:short:max-w-none wide:short:text-[2.8rem]">Before You Say Yes to Another Project</h2>
        <p className="mt-3 hidden max-w-[48ch] text-[17px] leading-[1.45] text-ink/75 sm:block md:mt-5 md:text-[20px] tall:text-[24px] wide:short:mt-3">A new project comes in. Does your team have the time?</p>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-6 short:mt-5 short:gap-4 md:mt-12 tall:mt-20 md:grid-cols-[1fr_1.1fr] md:gap-10 wide:mt-16 wide:short:mt-8 wide:short:gap-12 wide:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_minmax(0,1.1fr)] wide:gap-12">
        <div className="order-2 flex items-end justify-between gap-4 md:order-1 wide:order-none md:flex-col md:items-stretch md:justify-start">
          <div className="hidden flex-wrap gap-2 md:flex">
            <Pill tone="ghost">Sprint 3</Pill>
            <Pill tone="ghost">Capacity</Pill>
          </div>
          <div className="md:mt-auto md:pt-10">
            <div className={`display text-[4.2rem] leading-none tracking-[-0.05em] tabular-nums transition-colors duration-300 sm:text-[6rem] tall:text-[9.5rem] wide:text-[7.5rem] xl:wide:text-[9.5rem] ${state === 'red' ? 'text-red' : 'text-deep'}`}>{big}</div>
            <p className="mt-2 max-w-[22ch] text-[13.5px] text-ink/70 sm:text-[15.5px] md:max-w-[26ch] tall:text-[19px]">{caption}</p>
          </div>
          <div className="flex flex-col gap-1.5 md:hidden">
            {presets.map((p, i) => (
              <span key={p.name} className={`text-[12.5px] transition-colors ${i === k ? 'font-medium text-ink' : 'text-ink/65'}`}>{p.name} <span className="font-mono text-[10.5px]">{p.h}h</span></span>
            ))}
          </div>
        </div>

        <div className="order-1 flex items-center justify-center md:order-2 md:justify-end wide:order-none wide:justify-center">
          <div className="grid w-full max-w-[250px] grid-cols-10 gap-[5px] max-sm:short:max-w-[200px] sm:max-w-[320px] sm:gap-2 tall:max-w-[470px] tall:gap-3 wide:max-w-[380px]" aria-label="Team capacity this sprint, each dot is about one and a quarter hours">
            {dots.map((d, i) => (
              <motion.span
                key={i}
                animate={{ backgroundColor: d === 'planned' ? '#1f4e7f' : d === 'project' ? (state === 'red' ? '#ef4444' : '#168bff') : '#d7dde6' }}
                transition={{ duration: 0.25 }}
                className="aspect-square w-full rounded-full"
              />
            ))}
          </div>
        </div>

        <div className="order-3 flex flex-col md:col-span-2 wide:order-none wide:col-span-1">
          <div className="hidden text-[13px] text-ink-3 md:block">Try a project</div>
          <div className="mt-3 hidden flex-wrap gap-2 md:flex">
            {presets.map((p, i) => (
              <button key={p.name} onClick={() => jumpTo(i)} className={`h-10 rounded-full px-4 text-[14px] tall:h-12 tall:px-5 tall:text-[17px] transition-colors ${i === k ? 'bg-ink text-cream' : 'bg-ink/5 text-ink hover:bg-ink/10'}`}>
                {p.name} <span className="font-mono text-[11px] opacity-60">{p.h}h</span>
              </button>
            ))}
          </div>
          <div className="mt-6 hidden flex-wrap gap-x-5 gap-y-2 text-[12.5px] text-ink-3 md:flex tall:text-[15px]">
            <span className="flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-full bg-deep" />Planned</span>
            <span className="flex items-center gap-1.5"><span className={`h-2.5 w-2.5 rounded-full ${state === 'red' ? 'bg-red' : 'bg-blue'}`} />{name ?? 'New project'}</span>
            <span className="flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-full bg-mist" />Free</span>
          </div>
          <div className="border-t border-ink/10 pt-4 md:mt-6 md:pt-5">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div key={verdict} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.3, ease }}>
                <div className="display-md text-[1.4rem] sm:text-[1.7rem] md:text-[2rem] tall:text-[2.6rem]">{verdict}</div>
                <p className="mt-1.5 text-[13.5px] text-ink/65 wide:max-xl:min-h-[3em] sm:text-[14.5px] tall:text-[18px]">{detail}</p>
              </motion.div>
            </AnimatePresence>
            <div className="mt-4 flex items-center gap-2">
              {team.map((t) => {
                const pct = (t.planned / t.avail) * 100
                return <span key={t.p.name} className="flex items-center gap-1.5 rounded-full bg-ink/5 py-1 pl-1 pr-2.5 text-[11.5px] text-ink/70"><Avatar name={t.p.name} color={t.p.color} size={18} />{Math.round(pct)}%</span>
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  )

  const closing = (
    <div className="container-x">
      <div className="grid gap-4 border-t border-ink/10 pt-8 md:grid-cols-2 md:gap-10 md:pt-10">
        <Reveal><p className="text-[17px] leading-[1.45] text-ink/75 md:text-[19px]">Tasky helps you see what's planned, who's available and how much more your team can take on.</p></Reveal>
        <Reveal delay={0.08}><p className="text-[17px] leading-[1.45] text-ink/75 md:text-[19px]">A better plan begins with knowing what your team can realistically take on.</p></Reveal>
      </div>
    </div>
  )

  if (reduce) {
    return (
      <section ref={ref} id="capacity" className="rule py-24 md:py-32">
        {stage}
        <div className="mt-14 md:mt-20">{closing}</div>
      </section>
    )
  }

  return (
    <section id="capacity" className="rule">
      <div ref={ref} className="relative h-[420vh]">
        <div className="sticky top-0 flex h-screen flex-col justify-center overflow-hidden pb-4 pt-[84px] md:pb-6 md:pt-[88px]">{stage}</div>
      </div>
      <div className="pb-24 md:pb-32">{closing}</div>
    </section>
  )
}
