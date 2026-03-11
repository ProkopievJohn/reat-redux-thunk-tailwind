import { useRef, useState } from 'react'
import type { Example } from '../types'

function throttle<T extends unknown[]>(
  callback: (...args: T) => void,
  limit: number,
): (...args: T) => void {
  let lastCall = 0
  return (...args: T) => {
    const now = Date.now()
    if (now - lastCall >= limit) {
      lastCall = now
      callback(...args)
    }
  }
}

function Demo() {
  const [rawCount, setRawCount] = useState(0)
  const [throttledCount, setThrottledCount] = useState(0)

  const throttledIncrement = useRef(
    throttle(() => setThrottledCount((c) => c + 1), 500),
  ).current

  const handleClick = () => {
    setRawCount((c) => c + 1)
    throttledIncrement()
  }

  return (
    <div className="mt-4 space-y-3 rounded-xl border border-slate-200 bg-slate-50 p-4">
      <h3 className="text-sm font-semibold text-slate-900">Try it</h3>
      <p className="text-xs text-slate-500">
        Click rapidly — throttle allows at most one call per 500 ms.
      </p>
      <div className="flex gap-2">
        <button
          type="button"
          onClick={handleClick}
          className="rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
        >
          Click me rapidly
        </button>
        <button
          type="button"
          onClick={() => {
            setRawCount(0)
            setThrottledCount(0)
          }}
          className="rounded-md border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100"
        >
          Reset
        </button>
      </div>
      <div className="grid gap-2 text-sm sm:grid-cols-2">
        <div className="rounded-md bg-white px-3 py-2">
          <p className="text-xs font-medium text-slate-400">Raw clicks</p>
          <p className="mt-1 text-2xl font-bold text-slate-800">{rawCount}</p>
        </div>
        <div className="rounded-md bg-white px-3 py-2">
          <p className="text-xs font-medium text-blue-400">Throttled calls (500 ms)</p>
          <p className="mt-1 text-2xl font-bold text-blue-600">{throttledCount}</p>
        </div>
      </div>
    </div>
  )
}

export const throttleUtilityExample: Example = {
  title: 'Throttle Utility',
  category: 'Frontend',
  prompt: 'Ensure a function runs at most once per given time window no matter how often it is triggered.',
  explanation:
    'Throttle is the counterpart to debounce. Interviewers use it to check knowledge of rate-limiting patterns and timestamp comparison.',
  solution: `function throttle<T extends unknown[]>(
  callback: (...args: T) => void,
  limit: number,
): (...args: T) => void {
  let lastCall = 0

  return (...args: T) => {
    const now = Date.now()

    if (now - lastCall >= limit) {
      lastCall = now
      callback(...args)
    }
  }
}`,
  Demo,
}
