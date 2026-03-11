import { useState } from 'react'
import type { Example } from '../types'

type StackEntry = { value: number; min: number }

function Demo() {
  const [stack, setStack] = useState<StackEntry[]>([])
  const [inputValue, setInputValue] = useState('')

  const push = () => {
    const value = parseInt(inputValue)
    if (isNaN(value)) return
    const currentMin = stack.length > 0 ? stack[stack.length - 1].min : value
    setStack([...stack, { value, min: Math.min(value, currentMin) }])
    setInputValue('')
  }

  const pop = () => setStack(stack.slice(0, -1))
  const top = stack.at(-1)

  return (
    <div className="mt-4 space-y-3 rounded-xl border border-slate-200 bg-slate-50 p-4">
      <h3 className="text-sm font-semibold text-slate-900">Try it</h3>
      <div className="flex gap-2">
        <input
          type="number"
          placeholder="Value to push"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && push()}
          className="flex-1 rounded-md border border-slate-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none"
        />
        <button
          type="button"
          onClick={push}
          className="rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
        >
          Push
        </button>
        <button
          type="button"
          onClick={pop}
          disabled={stack.length === 0}
          className="rounded-md border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100 disabled:opacity-40"
        >
          Pop
        </button>
      </div>
      {top && (
        <div className="flex gap-4 text-sm">
          <p>
            Top: <span className="font-mono font-semibold">{top.value}</span>
          </p>
          <p>
            Min: <span className="font-mono font-semibold text-blue-600">{top.min}</span>
          </p>
        </div>
      )}
      {stack.length > 0 ? (
        <div className="flex items-end gap-1 overflow-x-auto pb-1">
          {[...stack].reverse().map((entry, i) => (
            <div
              key={i}
              className={`flex flex-shrink-0 flex-col items-center gap-1 rounded-md border px-3 py-2 text-xs ${
                i === 0 ? 'border-blue-400 bg-blue-50' : 'border-slate-200 bg-white'
              }`}
            >
              <span className="font-mono font-semibold">{entry.value}</span>
              <span className="text-slate-400">min:{entry.min}</span>
            </div>
          ))}
          <span className="ml-1 text-xs text-slate-400">← top</span>
        </div>
      ) : (
        <p className="text-xs text-slate-400">Stack is empty</p>
      )}
    </div>
  )
}

export const minStackExample: Example = {
  title: 'Min Stack',
  category: 'Stacks',
  prompt: 'Design a stack that supports push, pop, and retrieving the minimum element in O(1) time.',
  explanation:
    'A well-known design problem that checks whether the candidate can maintain auxiliary state alongside the main data structure.',
  solution: `class MinStack {
  private stack: number[] = []
  private minStack: number[] = []

  push(value: number): void {
    this.stack.push(value)
    const currentMin = this.minStack.at(-1) ?? value
    this.minStack.push(Math.min(value, currentMin))
  }

  pop(): number | undefined {
    this.minStack.pop()
    return this.stack.pop()
  }

  top(): number | undefined {
    return this.stack.at(-1)
  }

  getMin(): number | undefined {
    return this.minStack.at(-1)
  }
}`,
  Demo,
}
