import { useRef } from 'react'
import { motion, useInView, useReducedMotion } from 'motion/react'

export const ease = [0.22, 1, 0.36, 1]

export function Reveal({ children, delay = 0, y = 28, className = '', once = true, amount = 0.3 }) {
  const reduce = useReducedMotion()
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once, amount }}
      transition={{ duration: 0.8, delay, ease }}
    >
      {children}
    </motion.div>
  )
}

export function Logo({ className = 'h-7', light = false }) {
  const ink = light ? '#ffffff' : '#102039'
  return (
    <svg className={className} viewBox="0 0 436 128" role="img" aria-label="Tasky">
      <g fill="none" stroke="#168BFF" strokeWidth="16" strokeLinecap="round" strokeLinejoin="round">
        <path d="M18 27H61M18 95H34" />
        <path d="M18 61H37L58 82L110 30" />
      </g>
      <g fill={ink}>
        <path d="M154.51 93.0H169.805V43.205H179.005V29.29H169.805V8.015H154.51V29.29H147.035V43.205H154.51Z" />
        <path d="M249.725 29.29H235.695V37.8C230.405 30.785 224.08 27.795 214.88 27.795C196.02 27.795 182.45 41.94 182.45 61.375C182.45 80.58 195.905 94.495 214.535 94.495C223.505 94.495 229.6 91.735 235.695 84.72V93.0H249.725ZM216.49 41.825C227.415 41.825 235.235 49.99 235.235 61.605C235.235 66.205 233.395 71.495 230.635 74.715C227.53 78.51 222.585 80.465 216.72 80.465C205.565 80.465 197.86 72.875 197.86 61.72C197.86 50.105 205.565 41.825 216.49 41.825Z" />
        <path d="M255.585 72.76C256.275 78.97 257.31 82.305 259.84 85.64C263.98 91.16 271.225 94.495 278.93 94.495C291.695 94.495 301.7 84.95 301.7 72.76C301.7 63.1 296.87 58.04 283.99 54.13C277.665 52.175 277.665 52.175 276.17 51.485C274.33 50.565 273.18 49.07 273.18 47.115C273.18 44.125 275.71 41.825 279.045 41.825C282.265 41.825 284.335 43.55 285.025 46.885H299.975C299.745 41.48 298.48 38.26 295.375 34.81C291.35 30.325 285.37 27.795 279.045 27.795C267.085 27.795 257.885 36.305 257.885 47.23C257.885 56.545 262.83 61.835 275.595 66.09C281.345 68.045 281.92 68.275 283.53 69.31C285.37 70.46 286.405 72.185 286.405 74.255C286.405 77.82 283.53 80.465 279.505 80.465C275.02 80.465 272.49 78.165 270.995 72.76Z" />
        <path d="M308.71 93.0H324.005V63.215L345.74 93.0H366.325L339.875 60.455L362.645 29.29H344.36L324.005 59.305V8.015H308.71Z" />
        <path d="M379.775 114.275H396.22L433.02 29.29H415.31L400.015 70.575L385.87 29.29H368.39L391.735 87.02Z" />
      </g>
    </svg>
  )
}

export function Avatar({ name, color = '#168bff', size = 24, className = '' }) {
  const initials = name.split(' ').map((n) => n[0]).join('').slice(0, 2)
  return (
    <span
      className={`inline-flex shrink-0 items-center justify-center rounded-full font-medium text-white ring-2 ring-white ${className}`}
      style={{ width: size, height: size, fontSize: size * 0.4, background: color }}
      aria-hidden
    >
      {initials}
    </span>
  )
}

export function Flag({ color = '#ef4444', className = '' }) {
  return (
    <svg className={className} width="12" height="12" viewBox="0 0 24 24" fill={color} aria-hidden>
      <path d="M5 3a1 1 0 0 1 1-1h12.2a1 1 0 0 1 .8 1.6L16.5 8l2.5 4.4a1 1 0 0 1-.8 1.6H7v7a1 1 0 1 1-2 0V3z" />
    </svg>
  )
}

export function Check({ className = '', stroke = '#fff' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke={stroke} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M5 12.5l4.5 4.5L19 7.5" />
    </svg>
  )
}

export const ArrowRight = ({ className = 'h-4 w-4' }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
)

export const ArrowDown = ({ className = 'h-4 w-4' }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <path d="M12 5v14M6 13l6 6 6-6" />
  </svg>
)

export const Plus = ({ open = false, className = 'h-4 w-4' }) => (
  <svg className={`${className} transition-transform duration-300 ${open ? 'rotate-45' : ''}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden>
    <path d="M12 5v14M5 12h14" />
  </svg>
)

/* Blue pill + separate arrow circle, the orchestra-style call to action. */
export function CtaPair({ href, children, external = true, className = '', light = false }) {
  const ext = external ? { target: '_blank', rel: 'noreferrer' } : {}
  return (
    <a href={href} {...ext} className={`group inline-flex items-center gap-1 ${className}`}>
      <span className={light ? 'btn-light' : 'btn-primary'}>{children}</span>
      <span className="btn-circle group-hover:translate-x-1"><ArrowRight className="h-[18px] w-[18px]" /></span>
    </a>
  )
}

/* Small tag pills such as "01" and "Gateway". */
export function Pill({ children, className = '', tone = 'cream', size = 'md' }) {
  const tones = { cream: 'bg-cream text-ink', ghost: 'bg-ink/5 text-ink' }
  const sizes = { md: 'h-10 px-4 text-[15px]', sm: 'h-8 px-3 text-[13px]' }
  return <span className={`pill ${tones[tone]} ${sizes[size]} ${className}`}>{children}</span>
}

/* Dashed connector lines dropping from a heading into the cards below it. Draws itself in when scrolled into view, then the dashes keep flowing downwards. */
export function Connector({ branches = 2, className = '' }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0.6 })
  const reduce = useReducedMotion()
  const go = inView || reduce
  const w = 1000, h = 90
  const xs = Array.from({ length: branches }, (_, i) => ((i + 0.5) / branches) * w)
  const mid = h * 0.42
  const draw = (delay, axis) => ({
    initial: reduce ? false : { [axis]: 0 },
    animate: go ? { [axis]: 1 } : {},
    transition: { duration: 0.4, delay, ease },
  })
  return (
    <svg ref={ref} viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="none" className={`block h-[70px] w-full text-deep/50 md:h-[90px] ${className}`} aria-hidden>
      <g fill="none" stroke="currentColor" strokeWidth="1.5" strokeDasharray="4 6" vectorEffect="non-scaling-stroke" className={reduce ? '' : 'connector-flow'}>
        <motion.path d={`M${w / 2} 0 V${mid}`} style={{ originX: 0.5, originY: 0 }} {...draw(0, 'scaleY')} />
        <motion.path d={`M${xs[0]} ${mid} H${xs[xs.length - 1]}`} style={{ originX: 0.5, originY: 0.5 }} {...draw(0.35, 'scaleX')} />
        {xs.map((x, i) => <motion.path key={x} d={`M${x} ${mid} V${h - 8}`} style={{ originX: 0.5, originY: 0 }} {...draw(0.7 + i * 0.08, 'scaleY')} />)}
      </g>
      <motion.circle cx={w / 2} cy={mid} r="4" fill="currentColor" style={{ originX: 0.5, originY: 0.5 }} initial={reduce ? false : { scale: 0 }} animate={go ? { scale: [0, 1.6, 1] } : {}} transition={{ duration: 0.45, delay: 0.3, ease }} />
      {xs.map((x, i) => (
        <motion.path key={`a${x}`} d={`M${x - 5} ${h - 10} L${x} ${h - 3} L${x + 5} ${h - 10}`} fill="none" stroke="currentColor" strokeWidth="1.5" style={{ originX: 0.5, originY: 0 }}
          initial={reduce ? false : { opacity: 0, y: -6 }} animate={go ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.3, delay: 1.05 + i * 0.08, ease }} />
      ))}
    </svg>
  )
}

export const PEOPLE = [
  { name: 'Omar Farooq', color: '#168bff' },
  { name: 'Amina Rahman', color: '#7c5cff' },
  { name: 'Yusuf Khan', color: '#10b981' },
  { name: 'Maryam Ali', color: '#f59e0b' },
]
