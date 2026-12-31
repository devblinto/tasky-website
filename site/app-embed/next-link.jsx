import { router } from './env.js'

export default function Link({ href, onClick, children, ...rest }) {
  return <a href={href} onClick={(e) => { onClick?.(e); if (!e.defaultPrevented) { e.preventDefault(); router.push(href) } }} {...rest}>{children}</a>
}
