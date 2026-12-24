import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence, LayoutGroup, useInView } from 'motion/react'
import { Check, ease } from './ui'

/* A working week at the bottom of the final CTA. Tasks drop into the days one by one, Thursday ends up overloaded,
   two tasks hop to quieter days, and the week settles balanced. Then it clears and starts again. */
const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri']
const CAP = 8
const COLORS = ['#168bff', '#7c5cff', '#10b981', '#f59e0b', '#ff5c5c']
const TASKS = [
  { id: 'a', t: 'Plan the website launch', h: 3, day: 0, c: 0 },
  { id: 'b', t: 'Send monthly invoices', h: 2, day: 2, c: 3 },
  { id: 'c', t: 'Fix checkout bug', h: 4, day: 3, c: 4 },
  { id: 'd', t: 'Write launch email', h: 2, day: 3, c: 1, to: 1 },
  { id: 'e', t: 'Set up product collections', h: 3, day: 3, c: 0 },
  { id: 'f', t: 'Check accessibility', h: 2, day: 2, c: 2 },
  { id: 'g', t: 'Draft the launch newsletter', h: 2, day: 3, c: 1, to: 4 },
  { id: 'h', t: 'Review sprint goals', h: 1, day: 1, c: 2 },
]
const N = TASKS.length
const DROP = 440
const spring = { type: 'spring', stiffness: 420, damping: 30, mass: 0.9 }

export default function Week({ reduce = false, className = 'absolute inset-x-0 bottom-0 px-4 md:px-8' }) {
  const ref = useRef(null)
  const inView = useInView(ref, { amount: 0.4 })
  const [step, setStep] = useState(reduce ? N + 1 : 0)
  const timer = useRef(null)

  useEffect(() => {
    if (reduce) return
    if (!inView) { clearTimeout(timer.current); setStep(0); return }
    const wait = step < N ? (step === 0 ? 500 : DROP) : step === N ? 900 : step === N + 1 ? 3200 : 700
    timer.current = setTimeout(() => setStep((s) => (s >= N + 2 ? 0 : s + 1)), wait)
    return () => clearTimeout(timer.current)
  }, [step, inView, reduce])

  const placed = step >= N + 2 ? [] : TASKS.slice(0, Math.min(step, N))
  const balanced = step >= N + 1
  const dayOf = (t) => (balanced && t.to != null ? t.to : t.day)
  const hours = DAYS.map((_, d) => placed.filter((t) => dayOf(t) === d).reduce((s, t) => s + t.h, 0))

  return (
    <div ref={ref} className={`pointer-events-none ${className}`} aria-hidden>
      <LayoutGroup>
        <div className="grid grid-cols-5 gap-2 md:gap-3">
          {DAYS.map((day, d) => {
            const over = hours[d] > CAP
            return (
              <div key={day} className="flex flex-col">
                <div className="flex h-[150px] flex-col-reverse gap-1.5 rounded-t-[14px] border-x border-t border-cream/10 bg-deep/70 px-1.5 pb-1.5 md:h-[190px] md:gap-2 md:rounded-t-[18px] md:px-2 md:pb-2">
                  <AnimatePresence>
                    {placed.filter((t) => dayOf(t) === d).map((t) => (
                      <motion.div
                        key={t.id}
                        layoutId={t.id}
                        layout
                        initial={reduce ? false : { y: -220, opacity: 0, scaleY: 1.15 }}
                        animate={{ y: 0, opacity: 1, scaleY: 1 }}
                        exit={{ opacity: 0, y: 12, transition: { duration: 0.3 } }}
                        transition={{ ...spring, layout: spring }}
                        style={{ height: 12 + t.h * 8, background: COLORS[t.c], originY: 1 }}
                        className="flex shrink-0 items-center overflow-hidden rounded-[7px] px-2 text-left text-[11.5px] font-medium leading-none text-white md:rounded-[9px] md:px-2.5 md:text-[12.5px]"
                      >
                        <span className="hidden truncate md:block">{t.t}</span>
                        <span className="ml-auto hidden font-mono text-[10px] text-white/80 lg:block">{t.h}h</span>
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </div>
                <div className={`flex items-center justify-between px-1 pt-2 text-[12px] md:text-[13px] ${over ? 'text-amber' : 'text-cream/60'}`}>
                  <span className="font-medium">{day}</span>
                  <motion.span
                    key={`${hours[d]}-${over}`}
                    initial={{ scale: 1 }}
                    animate={over ? { scale: [1, 1.18, 1] } : { scale: 1 }}
                    transition={{ duration: 0.4 }}
                    className={`font-mono ${over ? 'font-semibold' : ''}`}
                  >
                    {hours[d] ? `${hours[d]}h` : ''}
                  </motion.span>
                </div>
              </div>
            )
          })}
        </div>
      </LayoutGroup>
      <AnimatePresence>
        {balanced && (
          <motion.div
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.6 }}
            transition={{ duration: 0.4, ease }}
            className="absolute left-1/2 top-0 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-blue text-white ring-4 ring-ink md:h-12 md:w-12"
          >
            <Check className="h-5 w-5" />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
