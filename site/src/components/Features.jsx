import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence, useInView, useReducedMotion } from 'motion/react'
import { Reveal, ease } from './ui'
import { TaskListViz, SprintViz, CapacityViz, TimeViz, CollabViz, OutcomeViz } from './vignettes'

const features = [
  { phrase: 'Start With a Clear Plan', title: 'Project & Task Management', text: 'Organize tasks, set priorities and assign responsibilities.', viz: TaskListViz },
  { phrase: 'Give Your Sprint a Direction', title: 'Sprint Planning', text: 'Plan work across projects with clear sprint goals.', viz: SprintViz },
  { phrase: 'Make Room for New Work', title: 'Workload & Capacity Management', text: "See who's available before assigning more work.", viz: CapacityViz },
  { phrase: 'Know Where the Hours Go', title: 'Time Tracking & Timesheets', text: 'Compare estimated hours with actual time spent.', viz: TimeViz },
  { phrase: 'Keep Everyone on the Same Page', title: 'Team Collaboration', text: 'Keep conversations, notes and updates connected.', viz: CollabViz },
  { phrase: "See How Far You've Come", title: 'Sprint Outcome Tracking', text: 'Track completed tasks, unplanned work and sprint outcomes.', viz: OutcomeViz },
]
const EVERY = 4200

/* One screen instead of six: an index of the features on the left, one stage on the right.
   The stage walks through the features on its own; clicking a row jumps to it and pauses the walk for a while. */
export default function Features() {
  const ref = useRef(null)
  const inView = useInView(ref, { amount: 0.4 })
  const reduce = useReducedMotion()
  const [active, setActiveRaw] = useState(0)
  const pausedUntil = useRef(0)
  const setActive = (i) => { pausedUntil.current = Date.now() + 9000; setActiveRaw(i) }

  useEffect(() => {
    if (!inView || reduce) return
    const id = setInterval(() => { if (Date.now() < pausedUntil.current) return; setActiveRaw((a) => (a + 1) % features.length) }, EVERY)
    return () => clearInterval(id)
  }, [inView, reduce])

  // On small screens the index is a strip: keep the active chip in view as the stage walks on.
  const strip = useRef(null)
  useEffect(() => {
    const box = strip.current
    const el = box?.children[active]
    if (!el || window.innerWidth >= 1024) return
    // Move the strip only: scrollIntoView would drag the whole page here too.
    const by = el.getBoundingClientRect().left - box.getBoundingClientRect().left - (box.clientWidth - el.offsetWidth) / 2
    box.scrollTo({ left: box.scrollLeft + by, behavior: reduce ? 'auto' : 'smooth' })
  }, [active, reduce])

  const f = features[active]
  const Viz = f.viz

  return (
    <section id="features" className="rule py-24 md:py-32">
      <div className="container-x">
        <Reveal><h2 className="display max-w-[14ch] text-[2.3rem] sm:text-[3rem] md:text-[3.5rem]">Follow Every Step of Your Team's Work.</h2></Reveal>

        <Reveal delay={0.1} y={36} className="mt-10 md:mt-14">
          <div ref={ref} className="grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-12">
            {/* Index. A hairline list on large screens, a swipeable strip on small ones. */}
            <div ref={strip} className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-1 [scrollbar-width:none] sm:-mx-8 sm:px-8 lg:mx-0 lg:flex-col lg:gap-0 lg:overflow-visible lg:px-0 lg:pb-0">
              {features.map((it, i) => {
                const on = i === active
                return (
                  <button
                    key={it.title}
                    onClick={() => setActive(i)}
                    aria-pressed={on}
                    className={`group relative shrink-0 text-left transition-colors lg:flex lg:w-full lg:flex-1 lg:items-center lg:border-t lg:border-ink/10 lg:last:border-b
                      ${on ? 'rounded-full bg-ink text-cream lg:rounded-none lg:bg-transparent lg:text-ink' : 'rounded-full bg-ink/5 text-ink/70 hover:bg-ink/10 lg:rounded-none lg:bg-transparent lg:text-ink lg:hover:bg-transparent'}
                      px-4 py-2.5 lg:px-0 lg:py-0`}
                  >
                    <span className="flex items-center gap-3 whitespace-nowrap text-[14px] lg:w-full lg:gap-5 lg:py-4 lg:text-[16px] lg:whitespace-normal">
                      <span className={`display w-[1.4em] text-[18px] leading-none lg:w-[1.5em] lg:text-[1.9rem] ${on ? 'text-blue' : 'lg:text-ink/25 lg:group-hover:text-blue'} transition-colors duration-300`}>0{i + 1}</span>
                      <span className={`display-md lg:text-[22px] lg:transition-colors ${on ? '' : 'lg:text-ink/70'}`}>{it.title}</span>
                    </span>
                    {on && !reduce && (
                      <motion.span key={`bar-${i}`} className="absolute bottom-0 left-0 hidden h-px bg-blue lg:block" initial={{ width: 0 }} animate={{ width: '100%' }} transition={{ duration: EVERY / 1000, ease: 'linear' }} aria-hidden />
                    )}
                  </button>
                )
              })}
            </div>

            {/* Stage. Phrase, copy and the live mock of the active feature, crossfading between them. */}
            <div className="relative min-h-[510px] sm:min-h-[540px] overflow-hidden rounded-[24px] bg-ink text-cream md:min-h-[520px] lg:min-h-[650px] xl:min-h-[520px] md:rounded-[32px]">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_90%,rgba(22,139,255,.28),transparent_55%)]" aria-hidden />
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={active}
                  initial={reduce ? false : { opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12, transition: { duration: 0.25, ease } }}
                  transition={{ duration: 0.45, ease }}
                  className="relative grid h-full grid-cols-1 content-center gap-6 p-5 sm:p-8 md:grid-cols-[minmax(0,8fr)_minmax(0,13fr)] md:items-center md:gap-8 md:p-10 lg:grid-cols-1 xl:grid-cols-[minmax(0,8fr)_minmax(0,13fr)]"
                >
                  <div>
                    <p className="text-[14px] text-cream/60">{f.title}</p>
                    <h3 className="display mt-3 max-w-[12ch] text-[2rem] sm:text-[2.4rem] md:text-[2.6rem]">{f.phrase}</h3>
                    <p className="mt-4 max-w-[32ch] text-[16px] leading-[1.5] text-cream/70 md:text-[17px]">{f.text}</p>
                  </div>
                  <div className="rounded-2xl bg-cream p-3 text-ink shadow-[0_30px_80px_-30px_rgba(0,0,0,.6)] sm:p-4">
                    <Viz />
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
