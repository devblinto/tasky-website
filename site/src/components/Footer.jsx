import { useRef } from 'react'
import { motion, useInView, useReducedMotion } from 'motion/react'
import { ease } from './ui'

const columns = [
  ['Explore', [['#features', 'Features'], ['#capacity', 'Capacity'], ['#how-it-works', 'How it works'], ['#faq', 'FAQ']]],
  ['Tasky', [['https://tasky-app.teamblinto.workers.dev', 'Interactive prototype', true], ['https://blinto.co', 'Blinto', true]]],
  ['Get started', [['https://blinto.co', 'Discuss a project', true], ['https://tasky-app.teamblinto.workers.dev', 'Explore the preview', true]]],
]

const WORD = [
  'M154.51 93.0H169.805V43.205H179.005V29.29H169.805V8.015H154.51V29.29H147.035V43.205H154.51Z',
  'M249.725 29.29H235.695V37.8C230.405 30.785 224.08 27.795 214.88 27.795C196.02 27.795 182.45 41.94 182.45 61.375C182.45 80.58 195.905 94.495 214.535 94.495C223.505 94.495 229.6 91.735 235.695 84.72V93.0H249.725ZM216.49 41.825C227.415 41.825 235.235 49.99 235.235 61.605C235.235 66.205 233.395 71.495 230.635 74.715C227.53 78.51 222.585 80.465 216.72 80.465C205.565 80.465 197.86 72.875 197.86 61.72C197.86 50.105 205.565 41.825 216.49 41.825Z',
  'M255.585 72.76C256.275 78.97 257.31 82.305 259.84 85.64C263.98 91.16 271.225 94.495 278.93 94.495C291.695 94.495 301.7 84.95 301.7 72.76C301.7 63.1 296.87 58.04 283.99 54.13C277.665 52.175 277.665 52.175 276.17 51.485C274.33 50.565 273.18 49.07 273.18 47.115C273.18 44.125 275.71 41.825 279.045 41.825C282.265 41.825 284.335 43.55 285.025 46.885H299.975C299.745 41.48 298.48 38.26 295.375 34.81C291.35 30.325 285.37 27.795 279.045 27.795C267.085 27.795 257.885 36.305 257.885 47.23C257.885 56.545 262.83 61.835 275.595 66.09C281.345 68.045 281.92 68.275 283.53 69.31C285.37 70.46 286.405 72.185 286.405 74.255C286.405 77.82 283.53 80.465 279.505 80.465C275.02 80.465 272.49 78.165 270.995 72.76Z',
  'M308.71 93.0H324.005V63.215L345.74 93.0H366.325L339.875 60.455L362.645 29.29H344.36L324.005 59.305V8.015H308.71Z',
  'M379.775 114.275H396.22L433.02 29.29H415.31L400.015 70.575L385.87 29.29H368.39L391.735 87.02Z',
]

function GiantLogo() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0.3 })
  const reduce = useReducedMotion()
  const rise = (delay) => reduce ? {} : { initial: { y: 60, opacity: 0 }, animate: inView ? { y: 0, opacity: 1 } : {}, transition: { duration: 0.9, delay, ease } }
  return (
    <div ref={ref} className="-mb-[9vw] w-full overflow-hidden md:-mb-[7vw]">
      <svg viewBox="0 0 436 122" className="block w-full" role="img" aria-label="Tasky">
        <g fill="none" stroke="#168BFF" strokeWidth="16" strokeLinecap="round" strokeLinejoin="round">
          <motion.path d="M18 27H61M18 95H34" {...rise(0.05)} />
          <motion.path d="M18 61H37L58 82L110 30" {...rise(0.12)} />
        </g>
        <g fill="#ffffff">
          {WORD.map((d, i) => <motion.path key={i} d={d} {...rise(0.2 + i * 0.07)} />)}
        </g>
      </svg>
    </div>
  )
}

function FootLink({ href, children, external }) {
  // the arrow stays on the same line as the last word
  const cut = children.lastIndexOf(' ') + 1
  return (
    <a href={href} {...(external ? { target: '_blank', rel: 'noreferrer' } : {})} className="inline-block py-2.5 text-[15px] text-cream lg:py-1.5 transition-opacity hover:opacity-70">
      {children.slice(0, cut)}
      <span className="whitespace-nowrap">{children.slice(cut)}{external && <svg viewBox="0 0 16 16" className="ml-1 inline h-3 w-3 opacity-60" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M5 11l6-6M6 5h5v5" /></svg>}</span>
    </a>
  )
}

export default function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="overflow-hidden bg-deep text-cream">
      <div className="container-x">
        <div className="grid gap-12 py-16 md:py-20 lg:grid-cols-[1.2fr_2fr]">
          <p className="display-md max-w-[20ch] text-[1.7rem] md:max-w-[34ch] md:text-[2rem] lg:max-w-[20ch]">Project management software designed for agencies. Built by Blinto.</p>
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
            {columns.map(([title, links]) => (
              <div key={title}>
                <div className="text-[14px] text-cream/80">{title}</div>
                <ul className="mt-2.5 lg:mt-3.5">
                  {links.map(([href, label, ext]) => <li key={label}><FootLink href={href} external={ext}>{label}</FootLink></li>)}
                </ul>
              </div>
            ))}
          </div>
        </div>
        <div className="flex flex-col gap-3 border-t border-cream/15 py-6 text-[13.5px] text-cream/70 sm:flex-row sm:items-center sm:justify-between">
          <span>© {year} Blinto LLC</span>
          <span>Tasky is in development</span>
          <a href="#top" className="-my-2.5 self-start py-2.5 text-cream hover:opacity-70 sm:self-auto">Back to top ↑</a>
        </div>
        <div className="pt-6 md:pt-10">
          <GiantLogo />
        </div>
      </div>
    </footer>
  )
}
