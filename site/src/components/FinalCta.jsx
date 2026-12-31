import { useReducedMotion } from 'motion/react'
import { CtaPair, Reveal } from './ui'
import Week from './Week'

export default function FinalCta() {
  const reduce = useReducedMotion()
  return (
    <section className="py-6 md:py-10">
      <div className="container-x">
        <div className="grid overflow-hidden rounded-[24px] bg-ink text-cream md:rounded-[32px] xl:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
          <div className="p-7 sm:p-10 md:p-12 xl:pr-4">
            <Reveal><h2 className="display max-w-[12ch] text-[2.3rem] sm:text-[3rem] md:text-[3.5rem]">Make Every Week a Little More Manageable.</h2></Reveal>
            <Reveal delay={0.08}><p className="mt-5 max-w-[36ch] text-[17px] leading-[1.45] text-cream/75 md:text-[20px]">Give your team a clearer plan, a balanced workload and a shared direction.</p></Reveal>
            <Reveal delay={0.16} className="mt-8 flex flex-col items-start gap-4 sm:flex-row sm:items-center">
              <CtaPair href="https://blinto.co">Discuss a Project</CtaPair>
              <a href="https://tasky-app.teamblinto.workers.dev" target="_blank" rel="noreferrer" className="btn-ghost text-cream/80 hover:bg-cream/10 hover:text-cream">Explore the preview</a>
            </Reveal>
          </div>
          <div className="relative flex items-end px-7 pb-7 pt-4 sm:px-10 sm:pb-10 md:px-12 md:pb-12 xl:pl-8 xl:pt-14">
            <Week reduce={reduce} className="relative w-full" />
          </div>
        </div>
      </div>
    </section>
  )
}
