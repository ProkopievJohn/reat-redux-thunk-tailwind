import { useRef, useState } from 'react'
import type { Example } from '../types'

function debounce<T extends unknown[]>(
  callback: (...args: T) => void,
  delay: number,
): (...args: T) => void {
  let timerId: ReturnType<typeof setTimeout> | undefined
  return (...args: T) => {
    if (timerId) clearTimeout(timerId)
    timerId = setTimeout(() => callback(...args), delay)
  }
}

function Demo() {
  const [rawValue, setRawValue] = useState('')
  const [debouncedValue, setDebouncedValue] = useState('')

  const debouncedUpdate = useRef(
    debounce((value: string) => setDebouncedValue(value), 600),
  ).current

  return (
    <div className="mt-4 space-y-3 rounded-xl border border-slate-200 bg-slate-50 p-4">
      <h3 className="text-sm font-semibold text-slate-900">Try it</h3>
      <p className="text-xs text-slate-500">
        Type quickly — the debounced value updates 600 ms after you stop.
      </p>
      <input
        type="text"
        placeholder="Type something..."
        value={rawValue}
        onChange={(e) => {
          setRawValue(e.target.value)
          debouncedUpdate(e.target.value)
        }}
        className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none"
      />
      <div className="grid gap-2 text-sm sm:grid-cols-2">
        <div className="rounded-md bg-white px-3 py-2">
          <p className="text-xs font-medium text-slate-400">Current value</p>
          <p className="mt-1 font-mono">{rawValue || <span className="text-slate-300">—</span>}</p>
        </div>
        <div className="rounded-md bg-white px-3 py-2">
          <p className="text-xs font-medium text-blue-400">Debounced value (600 ms)</p>
          <p className="mt-1 font-mono">
            {debouncedValue || <span className="text-slate-300">—</span>}
          </p>
        </div>
      </div>
    </div>
  )
}

export const debounceUtilityExample: Example = {
  title: 'Debounce Utility',
  category: 'Frontend',
  prompt: 'Delay execution until the user stops triggering the function for a given time.',
  explanation:
    'Very common in frontend interviews for search inputs, resize handlers, and scroll events.',
  solution: `function debounce<T extends unknown[]>(
  callback: (...args: T) => void,
  delay: number,
): (...args: T) => void {
  let timerId: ReturnType<typeof setTimeout> | undefined

  return (...args: T) => {
    if (timerId) {
      clearTimeout(timerId)
    }

    timerId = setTimeout(() => {
      callback(...args)
    }, delay)
  }
}`,
  Demo,
}
