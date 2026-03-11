import { useState } from 'react'
import type { Example } from '../types'

function removeDuplicates(values: number[]): number[] {
  return [...new Set(values)]
}

function Demo() {
  const [input, setInput] = useState('1, 2, 2, 3, 4, 4, 5')
  const numbers = input
    .split(',')
    .map((s) => parseInt(s.trim()))
    .filter((n) => !isNaN(n))
  const result = removeDuplicates(numbers)

  return (
    <div className="mt-4 space-y-3 rounded-xl border border-slate-200 bg-slate-50 p-4">
      <h3 className="text-sm font-semibold text-slate-900">Try it</h3>
      <input
        type="text"
        placeholder="e.g. 1, 2, 2, 3, 4, 4, 5"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none"
      />
      {numbers.length > 0 && (
        <div className="space-y-2">
          <div className="flex flex-wrap gap-1">
            {numbers.map((n, i) => (
              <span
                key={i}
                className={`rounded px-2 py-0.5 font-mono text-xs font-medium ${
                  numbers.indexOf(n) === i
                    ? 'bg-green-100 text-green-700'
                    : 'bg-red-100 text-red-700 line-through'
                }`}
              >
                {n}
              </span>
            ))}
          </div>
          <p className="text-sm text-slate-500">
            Result:{' '}
            <span className="font-mono font-medium text-slate-800">[{result.join(', ')}]</span>
          </p>
        </div>
      )}
    </div>
  )
}

export const removeDuplicatesExample: Example = {
  title: 'Remove Duplicates',
  category: 'Arrays',
  prompt: 'Return a new array that keeps only the first occurrence of each value.',
  explanation: 'Checks whether the candidate can use a Set or reason about uniqueness efficiently.',
  solution: `function removeDuplicates(values: number[]): number[] {
  return [...new Set(values)]
}`,
  Demo,
}
