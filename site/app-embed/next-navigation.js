import { useMemo } from 'react'
import { router, usePath, useQuery } from './env.js'

export const useRouter = () => router
export const usePathname = usePath
export const useSearchParams = () => { const q = useQuery(); return useMemo(() => new URLSearchParams(q), [q]) }
