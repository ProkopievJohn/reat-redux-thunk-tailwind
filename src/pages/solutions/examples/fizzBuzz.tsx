import { useState } from 'react'
import type { Example } from '../types'

function fizzBuzz(limit: number): string[] {
  const result: string[] = []
  for (let number = 1; number <= limit; number += 1) {
    if (number % 15 === 0) result.push('FizzBuzz')
    else if (number % 3 === 0) result.push('Fizz')
    else if (number % 5 === 0) result.push('Buzz')
    else result.push(String(number))
  }
  return result
}

function Demo() {
  const [limit, setLimit] = useState(15)
  const result = fizzBuzz(Math.min(Math.max(limit, 1), 50))

  return (
    <div className="mt-4 space-y-3 rounded-xl border border-slate-200 bg-slate-50 p-4">
      <h3 className="text-sm font-semibold text-slate-900">Try it</h3>
      <div className="flex items-center gap-3">
        <label className="text-sm text-slate-600">Limit (max 50):</label>
        <input
          type="number"
          min="1"
          max="50"
          value={limit}
          onChange={(e) => setLimit(parseInt(e.target.value) || 1)}
          className="w-24 rounded-md border border-slate-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none"
        />
      </div>
      <div className="flex flex-wrap gap-2">
        {result.map((item, index) => (
          <span
            key={index}
            className={`rounded-md px-2 py-1 text-xs font-semibold ${
              item === 'FizzBuzz'
                ? 'bg-purple-100 text-purple-700'
                : item === 'Fizz'
                  ? 'bg-blue-100 text-blue-700'
                  : item === 'Buzz'
                    ? 'bg-orange-100 text-orange-700'
                    : 'bg-slate-100 text-slate-700'
            }`}
          >
            {item}
          </span>
        ))}
      </div>
    </div>
  )
}

export const fizzBuzzExample: Example = {
  title: 'FizzBuzz',
  category: 'Control Flow',
  prompt: 'Print numbers from 1 to n with Fizz, Buzz, and FizzBuzz replacements.',
  explanation: 'Simple problem that exposes whether branching logic is careful and readable.',
  solution: `function fizzBuzz(limit: number): string[] {
  const result: string[] = []

  for (let number = 1; number <= limit; number += 1) {
    if (number % 15 === 0) {
      result.push('FizzBuzz')
    } else if (number % 3 === 0) {
      result.push('Fizz')
    } else if (number % 5 === 0) {
      result.push('Buzz')
    } else {
      result.push(String(number))
    }
  }

  return result
}`,
  Demo,
}
