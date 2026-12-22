import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from 'react'
import type { Product } from './products-data'

interface Snapshot {
  user: { email: string } | null
  items: (Product & { quantity: number })[]
  favorites: Product[]
}

type Store = Snapshot & { products: Product[] }
type Action = 'add' | 'quantity' | 'toggle' | 'unfavorite'
type Context = Store & {
  change: (action: Action, id: string, quantity?: number) => void
  authenticate: (mode: 'login' | 'signup', email: string, password: string) => Promise<void>
}

export async function api<T>(path: string, body?: object): Promise<T> {
  // Allow the Render service to wake up on the initial catalog request.
  const timeout = AbortSignal.timeout(path === 'store' ? 90000 : 15000)
  let response: Response
  try {
    response = await fetch('/api/' + path, {
      ...(body ? {
        method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body),
      } : {}),
      signal: timeout,
    })
  } catch (error) {
    if (timeout.aborted) {
      throw new Error('Store request timed out. Check that the API and database are running.')
    }
    throw error
  }
  const data = await response.json().catch(() => null)
  if (timeout.aborted) {
    throw new Error('Store request timed out. Check that the API and database are running.')
  }
  if (!response.ok || !data) throw new Error(data?.error || 'Store unavailable. Please try again.')
  return data
}

const StoreContext = createContext<Context | null>(null)

export function StoreProvider({ children }: { children: ReactNode }) {
  const [store, setStore] = useState<Store>()
  const [error, setError] = useState('')
  const pending = useRef(Promise.resolve())

  useEffect(() => {
    api<Store>('store').then(setStore).catch(err => setError(err.message))
  }, [])

  if (!store) return (
    <main className="grid min-h-dvh place-content-center gap-4 text-center">
      {error || 'Loading FORMA…'}
      {error && <button className="underline" onClick={() => location.reload()}>Try again</button>}
    </main>
  )

  function apply(snapshot: Snapshot) {
    setStore(current => current && { ...current, ...snapshot })
    setError('')
  }

  // Keep clicks in order and finish guest changes before merging into an account.
  function change(action: Action, id: string, quantity?: number) {
    pending.current = pending.current.then(async () => {
      apply(await api<Snapshot>('selection', { action, id, quantity }))
    }).catch(err => setError(err.message))
  }

  async function authenticate(mode: 'login' | 'signup', email: string, password: string) {
    await pending.current
    apply(await api<Snapshot>(mode, { email, password }))
  }

  return (
    <StoreContext.Provider value={{ ...store, change, authenticate }}>
      {children}
      {error && <div role="alert" className="fixed bottom-5 left-5 z-[100] bg-charcoal text-white rounded-xl p-4">
        {error} <button className="underline" onClick={() => location.reload()}>Reload</button>
      </div>}
    </StoreContext.Provider>
  )
}

export function useStore() {
  const store = useContext(StoreContext)
  if (!store) throw new Error('Missing StoreProvider')
  return store
}
