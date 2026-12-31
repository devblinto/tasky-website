import { useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { Reveal, Plus, ease } from './ui'

const faqs = [
  ['What is Tasky?', 'Tasky is project management software in development by Blinto, designed to help agencies manage projects, tasks, sprints, team workloads and working hours.'],
  ['How does workload planning work?', "Tasky's prototype compares task estimates with available working hours, helping managers identify available and overloaded team members."],
  ['Can I manage multiple projects?', 'The prototype supports multiple projects within a shared workspace, including tasks, team assignments and project-level access.'],
  ['Does Tasky support time tracking?', 'The prototype includes task-level time logs, timesheets and estimated versus actual working hours.'],
  ['Is Tasky available now?', 'Tasky is currently in development, with an interactive prototype available to explore its planned features.'],
]

/* Same ledger as the features: hairlines, a faint number, the question, a plus. The answer opens under the question. */
export default function Faq() {
  const [open, setOpen] = useState(0)
  return (
    <section id="faq" className="rule py-24 md:py-32">
      <div className="container-x grid gap-10 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-16">
        <Reveal><h2 className="display max-w-[10ch] text-[2.3rem] sm:text-[3rem] md:text-[3.5rem]">Frequently Asked Questions</h2></Reveal>
        <Reveal delay={0.1}>
          {faqs.map(([q, a], i) => {
            const active = i === open
            return (
              <div key={q} className="group border-t border-ink/10 last:border-b">
                <button onClick={() => setOpen(active ? -1 : i)} aria-expanded={active} className="grid w-full grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-5 py-6 text-left md:gap-8 md:py-7">
                  <span className={`display w-[2.2em] text-[2rem] leading-none transition-colors duration-500 md:text-[2.4rem] ${active ? 'text-blue' : 'text-ink/25 group-hover:text-blue'}`}>0{i + 1}</span>
                  <span className="display-md text-[1.35rem] leading-tight sm:text-[1.6rem]">{q}</span>
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-ink/15 text-ink transition-colors duration-300 group-hover:bg-ink group-hover:text-cream"><Plus open={active} /></span>
                </button>
                <AnimatePresence initial={false}>
                  {active && (
                    <motion.div key="a" initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.4, ease }} className="overflow-hidden">
                      <p className="max-w-[58ch] pb-7 pl-[calc(2.2em+1.25rem)] text-[16px] leading-[1.55] text-ink/75 md:pl-[calc(2.2em+2rem)] md:text-[17px]">{a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            )
          })}
        </Reveal>
      </div>
    </section>
  )
}
