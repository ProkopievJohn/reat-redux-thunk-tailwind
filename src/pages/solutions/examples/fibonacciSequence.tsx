import { useState } from 'react'
import type { Example } from '../types'

function generateFibonacci(count: number): number[] {
  if (count <= 0) return []
  if (count === 1) return [0]
  const sequence = [0, 1]
  for (let index = 2; index < count; index += 1) {
    sequence.push(sequence[index - 1] + sequence[index - 2])
  }
  return sequence
}

function Demo() {
  const [count, setCount] = useState(10)
  const sequence = generateFibonacci(Math.min(Math.max(count, 0), 20))

  return (
    <div className="mt-4 space-y-3 rounded-xl border border-slate-200 bg-slate-50 p-4">
      <h3 className="text-sm font-semibold text-slate-900">Try it</h3>
      <div className="flex items-center gap-3">
        <label className="text-sm text-slate-600">Count (max 20):</label>
        <input
          type="number"
          min="0"
          max="20"
          value={count}
          onChange={(e) => setCount(parseInt(e.target.value) || 0)}
          className="w-24 rounded-md border border-slate-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none"
        />
      </div>
      {sequence.length === 0 ? (
        <p className="text-xs text-slate-400">Enter a count above 0.</p>
      ) : (
        <div className="flex flex-wrap gap-2">
          {sequence.map((value, index) => (
            <span
              key={index}
              className="rounded-md border border-blue-200 bg-blue-50 px-3 py-1 font-mono text-sm font-medium text-blue-700"
            >
              {value}
            </span>
          ))}
        </div>
      )}
    </div>
  )
}

export const fibonacciSequenceExample: Example = {
  title: 'Fibonacci Sequence',
  category: 'Sequences',
  prompt: 'Generate the first n Fibonacci numbers, where each value is the sum of the previous two.',
  explanation:
    'This is a classic interview exercise because it can be solved iteratively, recursively, or with dynamic programming.',
  solution: `function generateFibonacci(count: number): number[] {
  if (count <= 0) {
    return []
  }

  if (count === 1) {
    return [0]
  }

  const sequence = [0, 1]

  for (let index = 2; index < count; index += 1) {
    sequence.push(sequence[index - 1] + sequence[index - 2])
  }

  return sequence
}`,
  Demo,
}
