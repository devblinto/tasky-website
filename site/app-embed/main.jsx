import { useEffect } from 'react'
import { createRoot } from 'react-dom/client'
import '@/app/globals.css'
import TaskyDemo from '@/components/TaskyDemo'
import { CreateWorkspacePage } from '@/components/CreateWorkspacePage'
import { LoginPage } from '@/components/LoginPage'
import { RootRedirect } from '@/components/RootRedirect'
import { signIn } from '@/demo/demoSession'
import { usePath } from './env.js'

signIn() // straight into the sample workspace as its owner

function App() {
  const path = usePath()
  const first = path.split('/')[1]
  useEffect(() => { window.parent?.postMessage({ source: 'tasky', event: 'workspace-ready' }, window.location.origin) }, [])
  if (!first) return <RootRedirect />
  if (first === 'login' || first === 'no-access') return <LoginPage />
  if (first === 'create-workspace') return <CreateWorkspacePage />
  return <TaskyDemo key={first} workspace={first} />
}

createRoot(document.getElementById('root')).render(<App />)
