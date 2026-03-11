import { useState } from 'react'
import type { Example } from '../types'

function sumEven(numbers: number[]): number {
  return numbers.reduce((total, value) => (value % 2 === 0 ? total + value : total), 0)
}

function Demo() {
  const [input, setInput] = useState('1, 2, 3, 4, 5, 6')
  const numbers = input
    .split(',')
    .map((s) => parseInt(s.trim()))
    .filter((n) => !isNaN(n))
  const evens = numbers.filter((n) => n % 2 === 0)

  return (
    <div className="mt-4 space-y-3 rounded-xl border border-slate-200 bg-slate-50 p-4">
      <h3 className="text-sm font-semibold text-slate-900">Try it</h3>
      <input
        type="text"
        placeholder="e.g. 1, 2, 3, 4, 5, 6"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none"
      />
      {numbers.length > 0 && (
        <div className="space-y-1 text-sm">
          <p className="text-slate-500">
            Even numbers:{' '}
            <span className="font-mono font-medium text-slate-700">
              {evens.join(', ') || 'none'}
            </span>
          </p>
          <p className="font-semibold">
            Sum: <span className="text-blue-600">{sumEven(numbers)}</span>
          </p>
        </div>
      )}
    </div>
  )
}

export const sumOfEvenExample: Example = {
  title: 'Sum of Even Numbers',
  category: 'Control Flow',
  prompt: 'Return the sum of all even numbers in an array.',
  explanation:
    'A straightforward conditional exercise. Interviewers compare verbose if/else against a concise reduce.',
  solution: `function sumEven(numbers: number[]): number {
  return numbers.reduce((total, value) => (value % 2 === 0 ? total + value : total), 0)
}`,
  Demo,
}
