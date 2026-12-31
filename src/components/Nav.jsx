import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { Logo, ArrowRight, ease } from './ui'

const links = [
  { id: 'features', label: 'Features' },
  { id: 'capacity', label: 'Capacity' },
  { id: 'how-it-works', label: 'How it works' },
  { id: 'faq', label: 'FAQ' },
]

export default function Nav() {
  const [dark, setDark] = useState(true)
  const [past, setPast] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const on = () => {
      const hero = document.getElementById('top')
      const bottom = hero ? hero.getBoundingClientRect().bottom : 0
      setDark(bottom > 120)
      setPast(bottom < window.innerHeight * 0.5)
    }
    on()
    window.addEventListener('scroll', on, { passive: true })
    window.addEventListener('resize', on)
    return () => { window.removeEventListener('scroll', on); window.removeEventListener('resize', on) }
  }, [])

  useEffect(() => {
    document.documentElement.style.overflow = open ? 'hidden' : ''
    return () => { document.documentElement.style.overflow = '' }
  }, [open])

  const go = (e, id) => {
    e.preventDefault()
    e.stopPropagation()
    setOpen(false)
    setTimeout(() => {
      const el = document.getElementById(id)
      if (!el) return
      if (window.__lenis) window.__lenis.scrollTo(el, { offset: -80, duration: 1.2 })
      else el.scrollIntoView({ behavior: 'smooth' })
    }, 80)
  }

  const onDark = dark && !open

  return (
    <>
      <motion.header
        initial={{ y: -16, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease }}
        className="fixed inset-x-0 top-0 z-50 flex justify-center px-5 pt-4 sm:px-8"
      >
        <nav
          className={`flex h-14 w-full max-w-[1280px] items-center justify-between rounded-full py-2 pl-5 pr-2 transition-[background-color,color,box-shadow,backdrop-filter] duration-500 ${
            onDark
              ? 'bg-transparent text-cream ring-1 ring-cream/10'
              : 'bg-cream/85 text-ink shadow-[0_1px_0_rgba(16,32,57,.04),0_12px_32px_-18px_rgba(16,32,57,.3)] ring-1 ring-ink/10 backdrop-blur-md'
          }`}
        >
          <a href="#top" className="flex items-center" aria-label="Tasky home">
            <Logo className="h-7" light={onDark} />
          </a>

          <ul className="hidden items-center gap-1 lg:flex">
            {links.map((l) => (
              <li key={l.id}>
                <a href={`#${l.id}`} className={`block whitespace-nowrap rounded-full px-3.5 py-2 text-[15px] transition-colors duration-300 ${onDark ? 'text-cream/80 hover:text-cream' : 'text-ink/75 hover:text-ink'}`}>
                  {l.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="hidden items-center gap-1.5 md:flex">
            <a href="#how-it-works" className={onDark ? 'btn-light' : 'btn-secondary'}>See how it works</a>
            <a href="https://tasky-app.teamblinto.workers.dev" target="_blank" rel="noreferrer" className="btn-primary">Explore the preview</a>
          </div>

          <button
            className={`flex h-10 w-10 items-center justify-center rounded-full lg:hidden ${onDark ? 'bg-cream text-ink' : 'bg-ink text-cream'}`}
            onClick={() => setOpen((o) => !o)}
            aria-label="Toggle menu"
            aria-expanded={open}
          >
            <span className="relative block h-3 w-4">
              <span className={`absolute left-0 top-0 h-0.5 w-4 bg-current transition-transform duration-300 ${open ? 'translate-y-[5px] rotate-45' : ''}`} />
              <span className={`absolute left-0 top-[5px] h-0.5 w-4 bg-current transition-opacity duration-300 ${open ? 'opacity-0' : ''}`} />
              <span className={`absolute left-0 top-[10px] h-0.5 w-4 bg-current transition-transform duration-300 ${open ? '-translate-y-[5px] -rotate-45' : ''}`} />
            </span>
          </button>
        </nav>

        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="fixed inset-0 z-[-1] flex flex-col bg-cream px-6 pb-8 pt-28 lg:hidden"
            >
              <ul className="flex flex-col">
                {links.map((l, i) => (
                  <motion.li
                    key={l.id}
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 12 }}
                    transition={{ duration: 0.5, delay: 0.06 + i * 0.07, ease }}
                    className="border-b border-ink/10"
                  >
                    <a href={`#${l.id}`} onClick={(e) => go(e, l.id)} className="flex items-center justify-between py-5">
                      <span className="display text-[2.2rem] text-ink">{l.label}</span>
                      <span className="flex h-9 w-9 items-center justify-center rounded-full bg-ink/5"><ArrowRight /></span>
                    </a>
                  </motion.li>
                ))}
              </ul>
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5, delay: 0.4, ease }}
                className="mt-auto flex flex-col gap-3"
              >
                <a href="https://tasky-app.teamblinto.workers.dev" target="_blank" rel="noreferrer" className="btn-primary h-12 w-full text-[16px]">Explore the preview</a>
                <a href="https://blinto.co" target="_blank" rel="noreferrer" className="btn-secondary h-12 w-full text-[16px]">Built by Blinto</a>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.header>

      <AnimatePresence>
        {past && !open && (
          <motion.a
            key="float"
            href="https://tasky-app.teamblinto.workers.dev"
            target="_blank"
            rel="noreferrer"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            transition={{ duration: 0.5, ease }}
            className="btn-primary fixed bottom-5 right-5 z-40 hidden h-11 pl-4 pr-5 shadow-[0_12px_32px_-12px_rgba(22,139,255,.6)] md:inline-flex"
          >
            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-ink/10"><ArrowRight className="h-3 w-3" /></span>
            Explore the preview
          </motion.a>
        )}
      </AnimatePresence>
    </>
  )
}
