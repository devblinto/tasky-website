// Stand-ins for the browser address, history and storage, handed to the app by
// the build (see vite.config.js). The app expects to own its whole site; in the
// hero it is a guest, so its page changes stay out of the visitor's address bar
// and Back button, and its sample data is fresh on every load.
import { useSyncExternalStore } from 'react'

const HOME = 'https://tasky-app.teamblinto.workers.dev' // copied links point at the real app
let url = new URL('/noor-studio/dashboard', HOME)
const subs = new Set()
const go = (to) => { url = new URL(to, url); subs.forEach((f) => f()) }

export const location = {
  get href() { return url.href },
  get origin() { return url.origin },
  get host() { return url.host },
  get pathname() { return url.pathname },
  get search() { return url.search },
  get hash() { return url.hash },
  reload: () => window.location.reload(),
}
export const history = {
  pushState: (_s, _t, to) => go(to),
  replaceState: (_s, _t, to) => go(to),
}

// Keys are plain properties and methods are hidden, so Object.keys() lists only keys, as in a real Storage.
const memory = () => {
  const s = {}
  const def = (k, value) => Object.defineProperty(s, k, { value })
  def('getItem', (k) => (Object.prototype.hasOwnProperty.call(s, k) ? s[k] : null))
  def('setItem', (k, v) => { s[k] = String(v) })
  def('removeItem', (k) => { delete s[k] })
  def('clear', () => { Object.keys(s).forEach((k) => delete s[k]) })
  def('key', (i) => Object.keys(s)[i] ?? null)
  Object.defineProperty(s, 'length', { get: () => Object.keys(s).length })
  return s
}
export const localStorage = memory()
export const sessionStorage = memory()

const subscribe = (f) => { subs.add(f); return () => subs.delete(f) }
export const usePath = () => useSyncExternalStore(subscribe, () => url.pathname)
export const useQuery = () => useSyncExternalStore(subscribe, () => url.search)
export const router = { push: go, replace: go, back() {}, forward() {}, refresh() {}, prefetch() {} }
