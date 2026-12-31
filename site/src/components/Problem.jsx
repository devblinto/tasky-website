import { useRef, useState } from 'react'
import { motion, AnimatePresence, useScroll, useMotionValueEvent, useReducedMotion } from 'motion/react'
import { ease } from './ui'

const lines = [
  "Everyone knows what they're working on. Priorities are set, and deadlines seem manageable.",
  "Then a client sends an urgent request. A new task comes in. Someone's workload is already full.",
  "By the middle of the week, you're already planning again.",
]
const DAYS = ['Thu', 'Fri', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Mon', 'Tue']
const ACTIVE = [2, 3, 4]
const STATUS = ['Week 51 · planned', 'Week 51 · 1 urgent task added', 'Week 51 · re-planning']

export default function Problem() {
  const ref = useRef(null)
  const reduce = useReducedMotion()
  const [step, setStep] = useState(0)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })
  useMotionValueEvent(scrollYProgress, 'change', (v) => setStep(v < 0.38 ? 0 : v < 0.7 ? 1 : 2))

  const circles = (
    <div className="relative mt-14 w-full overflow-hidden py-[2vw] md:mt-20 upright:mt-[7vh]" aria-hidden>
      <div className="mx-[-6%] flex items-center justify-between gap-[2.2vw] sm:mx-[-4%]">
        {DAYS.map((d, i) => {
          const on = i === ACTIVE[step]
          const near = Math.abs(i - ACTIVE[step]) === 1
          return (
            <motion.span
              key={i}
              animate={{ scale: on ? 1.12 : 1, backgroundColor: on ? '#168bff' : '#1f4e7f', opacity: near || on ? 1 : 0.85 }}
              transition={{ duration: 0.6, ease }}
              className="flex aspect-square w-[22vw] shrink-0 items-center justify-center rounded-full text-[clamp(13px,1.3vw,19px)] text-cream sm:w-[14vw] md:w-[11vw] upright:w-[16vw] upright:text-[2.2vw]"
            >
              <span className={on ? 'text-ink' : 'text-cream/80'}>{d}</span>
            </motion.span>
          )
        })}
      </div>
    </div>
  )

  if (reduce) {
    return (
      <section className="rule py-24 md:py-32">
        <div className="container-x text-center">
          <h2 className="display mx-auto max-w-[20ch] text-[2.3rem] sm:text-[3rem] md:text-[3.5rem]">Monday Starts With a Plan.</h2>
          {circles}
          <div className="mx-auto mt-12 max-w-[52ch] space-y-5 text-[18px] leading-[1.45] text-ink/75 md:text-[20px]">
            {lines.map((l) => <p key={l}>{l}</p>)}
          </div>
        </div>
      </section>
    )
  }

  return (
    <section ref={ref} className="relative z-20 -mt-[60vh] h-[300vh] rounded-t-[32px] bg-white shadow-[0_-30px_80px_-30px_rgba(16,32,57,.45)] md:rounded-t-[48px]">
      <div className="sticky top-0 flex h-screen flex-col items-center justify-center overflow-hidden">
        <div className="container-x flex flex-col items-center text-center">
          <h2 className="display max-w-[20ch] text-[2.3rem] sm:text-[3rem] md:text-[3.5rem] upright:max-w-[12ch] upright:text-[min(9.6vw,6.5rem)]">Monday Starts With a Plan.</h2>
        </div>
        {circles}
        <div className="container-x mt-10 flex flex-col items-center text-center md:mt-14 upright:mt-[6vh]">
          <div className="relative h-[5.2em] w-full max-w-[52ch] text-[17px] leading-[1.45] text-ink/80 sm:h-[4.4em] md:text-[20px] upright:text-[max(20px,2.5vw)]">
            <AnimatePresence mode="wait">
              <motion.p key={step} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.45, ease }} className="absolute inset-x-0 top-0">
                {lines[step]}
              </motion.p>
            </AnimatePresence>
          </div>
          <AnimatePresence mode="wait">
            <motion.span key={step} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.35, ease }} className={`mt-2 inline-flex h-9 items-center gap-2 rounded-full px-3.5 text-[13.5px] ring-1 ${step === 2 ? 'bg-amber/10 text-amber-ink ring-amber/30' : step === 1 ? 'bg-red/5 text-red-ink ring-red/25' : 'bg-cream text-ink/70 ring-ink/10'}`}>
              <span className={`h-1.5 w-1.5 rounded-full ${step === 2 ? 'bg-amber' : step === 1 ? 'bg-red' : 'bg-green'}`} />
              {STATUS[step]}
            </motion.span>
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}
