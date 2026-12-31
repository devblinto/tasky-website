import { useLayoutEffect, useRef } from 'react'
import { motion, useMotionValue, useScroll, useSpring, useTransform, useReducedMotion } from 'motion/react'
import { ArrowDown, CtaPair, ease } from './ui'
import Tour from './Tour'
import { useShape } from './shape'

function Line({ children, i }) {
  return (
    <span className="block overflow-hidden pb-[0.12em] -mb-[0.12em]">
      <motion.span className="block" initial={{ y: '105%' }} animate={{ y: 0 }} transition={{ duration: 1, delay: 0.1 + i * 0.12, ease }}>
        {children}
      </motion.span>
    </span>
  )
}

export default function Hero() {
  const ref = useRef(null)
  const reduce = useReducedMotion()
  const upright = useShape() === 'tablet'

  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })
  // Visual values follow a spring on the scroll position: wheel ticks and trackpad stutter are absorbed, and the motion glides to rest.
  const p = useSpring(scrollYProgress, { stiffness: 210, damping: 34, mass: 0.4, restDelta: 0.0005 })

  // Eased ranges: each scroll-driven value drifts in and out of its range instead of snapping at the edges.
  const lerp = (v, a, b, from, to) => {
    const k = Math.min(1, Math.max(0, (v - a) / (b - a)))
    return from + (to - from) * k * k * (3 - 2 * k)
  }
  const headOpacity = useTransform(p, (v) => lerp(v, 0.04, 0.23, 1, 0))
  const headY = useTransform(p, (v) => lerp(v, 0.04, 0.23, 0, -80))
  // The card starts just over half a screen down, or lower where that would cover the buttons (short screens).
  // Upright tablets have room to spare, so there it follows the buttons.
  const headRef = useRef(null)
  const cardRef = useRef(null)
  const start = useMotionValue(typeof window === 'undefined' ? 0 : window.innerHeight * 0.52)
  const videoY = useTransform([p, start], ([v, from]) => lerp(v, 0, 0.48, from, 0))
  // Measured after videoY is set up: effects run in order, and a value set before videoY listens would be missed.
  useLayoutEffect(() => {
    if (reduce) return
    const measure = () => {
      const head = headRef.current, card = cardRef.current
      if (!head || !card) return
      const shrink = 0.06 * (card.offsetParent.offsetHeight / 2 - card.offsetTop) // it starts at 94% size
      const under = head.offsetTop + head.offsetHeight - card.offsetTop - shrink
      start.set(upright ? under + 56 : Math.max(window.innerHeight * 0.52, under + 32))
    }
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(headRef.current)
    ro.observe(cardRef.current)
    return () => ro.disconnect()
  }, [reduce, start, upright])
  const videoScale = useTransform(p, (v) => lerp(v, 0, 0.48, 0.94, 1))
  // Hand-off: the next section rises over the hero as a sheet while the shell recedes, dims and drifts up behind it.
  const shellScale = useTransform(p, (v) => lerp(v, 0.73, 1, 1, 0.9))
  const shellRadius = useTransform(p, (v) => lerp(v, 0.73, 1, 0, 40))
  const shellY = useTransform(p, (v) => lerp(v, 0.73, 1, 0, -56))
  const shellDim = useTransform(p, (v) => lerp(v, 0.73, 1, 0, 0.55))
  const video = <Tour reduce={reduce} />

  const head = (
    <motion.div ref={headRef} style={reduce ? undefined : { opacity: headOpacity, y: headY }} className="container-x relative z-10 flex flex-col items-center pt-28 text-center will-change-transform sm:pt-32 md:pt-36">
      <h1 className="display max-w-[14ch] text-[2.75rem] text-cream sm:text-[3.6rem] md:text-[4.5rem] lg:text-[5.25rem]">
        <Line i={0}>Manage All Your</Line>
        <Line i={1}>Tasks with <span className="text-blue">Tasky.</span></Line>
      </h1>
      <motion.p initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.5, ease }} className="mt-6 max-w-[46ch] text-[17px] leading-[1.4] text-cream/75 md:text-[20px]">
        Plan projects, balance workloads and keep your team moving forward with project management software designed for agencies.
      </motion.p>
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.65, ease }} className="mt-8 flex flex-col items-center gap-4 sm:flex-row">
        <CtaPair href="https://tasky-app.teamblinto.workers.dev">Explore the Tasky Preview</CtaPair>
        <a href="#how-it-works" className="btn-ghost bg-cream/10 text-cream hover:bg-cream/20">See how it works</a>
      </motion.div>
      {!reduce && (
        <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8, delay: 1.1 }} className="mt-10 inline-flex h-9 items-center gap-2 rounded-full px-3.5 text-[13.5px] text-cream/70 ring-1 ring-cream/15">
          <motion.span animate={{ y: [0, 3, 0] }} transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }} className="flex"><ArrowDown className="h-3.5 w-3.5" /></motion.span>
          Scroll to explore
        </motion.span>
      )}
    </motion.div>
  )

  if (reduce) {
    return (
      <section id="top" ref={ref} className="relative overflow-hidden bg-ink pb-16">
        {head}
        <div className="container-x relative z-10 mt-12">
          {video}
        </div>
      </section>
    )
  }

  return (
    <section id="top" ref={ref} className="relative h-[280vh]">
      <motion.div style={{ scale: shellScale, borderRadius: shellRadius, y: shellY }} className="sticky top-0 h-screen overflow-hidden bg-ink text-cream will-change-transform">
        {head}

        <motion.div style={{ y: videoY, scale: videoScale }} className="absolute inset-x-5 top-0 z-20 flex h-full items-center justify-center pb-3 pt-[76px] will-change-transform sm:inset-x-8 md:pb-6 md:pt-[88px]">
          {/* As wide as the header. The screen's height is what is left under the header, minus the card's footer bar. */}
          <div ref={cardRef} className="relative w-full max-w-[1280px] [--screen-max:calc(100vh-136px)] md:[--screen-max:calc(100vh-158px)]">
            {video}
          </div>
        </motion.div>

        <motion.div style={{ opacity: shellDim }} className="pointer-events-none absolute inset-0 z-30 bg-deep-2" aria-hidden />
      </motion.div>
    </section>
  )
}
