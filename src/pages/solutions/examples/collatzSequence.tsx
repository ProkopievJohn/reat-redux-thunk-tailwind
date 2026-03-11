import { useState } from 'react'
import type { Example } from '../types'

function collatz(value: number): number[] {
  const sequence = [value]
  let current = value
  while (current !== 1) {
    current = current % 2 === 0 ? current / 2 : 3 * current + 1
    sequence.push(current)
  }
  return sequence
}

function Demo() {
  const [input, setInput] = useState('6')
  const value = parseInt(input)
  const valid = !isNaN(value) && value > 0 && value <= 1000
  const sequence = valid ? collatz(value) : []

  return (
    <div className="mt-4 space-y-3 rounded-xl border border-slate-200 bg-slate-50 p-4">
      <h3 className="text-sm font-semibold text-slate-900">Try it</h3>
      <input
        type="number"
        min="1"
        max="1000"
        placeholder="e.g. 6"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none"
      />
      {valid && sequence.length > 0 && (
        <div className="space-y-2">
          <p className="text-xs text-slate-500">{sequence.length} steps to reach 1</p>
          <div className="flex flex-wrap gap-1">
            {sequence.map((n, index) => (
              <span
                key={index}
                className={`rounded-md px-2 py-0.5 font-mono text-xs font-medium ${
                  n === 1
                    ? 'bg-green-100 text-green-700'
                    : n % 2 === 0
                      ? 'bg-blue-50 text-blue-700'
                      : 'bg-orange-50 text-orange-700'
                }`}
              >
                {n}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

export const collatzSequenceExample: Example = {
  title: 'Collatz Sequence',
  category: 'Sequences',
  prompt:
    'Given a positive integer, repeatedly halve it if even or apply 3n+1 if odd until reaching 1.',
  explanation:
    'Tests loop construction and understanding of a well-known open mathematical conjecture — good for discussion.',
  solution: `function collatz(value: number): number[] {
  const sequence = [value]
  let current = value

  while (current !== 1) {
    current = current % 2 === 0 ? current / 2 : 3 * current + 1
    sequence.push(current)
  }

  return sequence
}`,
  Demo,
}
