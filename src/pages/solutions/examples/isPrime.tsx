import { useState } from 'react'
import type { Example } from '../types'

function isPrime(value: number): boolean {
  if (value < 2) return false
  for (let divisor = 2; divisor <= Math.sqrt(value); divisor += 1) {
    if (value % divisor === 0) return false
  }
  return true
}

function Demo() {
  const [input, setInput] = useState('17')
  const value = parseInt(input)
  const valid = !isNaN(value) && value >= 0
  const result = valid ? isPrime(value) : null

  return (
    <div className="mt-4 space-y-3 rounded-xl border border-slate-200 bg-slate-50 p-4">
      <h3 className="text-sm font-semibold text-slate-900">Try it</h3>
      <input
        type="number"
        min="0"
        placeholder="e.g. 17"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none"
      />
      {valid && result !== null && (
        <span
          className={`inline-block rounded-full px-3 py-1 text-xs font-semibold ${
            result ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
          }`}
        >
          {value} is {result ? 'prime ✓' : 'not prime ✗'}
        </span>
      )}
    </div>
  )
}

export const isPrimeExample: Example = {
  title: 'Is Prime',
  category: 'Math',
  prompt: 'Check whether a given integer is a prime number.',
  explanation:
    'The key insight is checking divisors only up to the square root, which reduces the naive O(n) check to O(√n).',
  solution: `function isPrime(value: number): boolean {
  if (value < 2) {
    return false
  }

  for (let divisor = 2; divisor <= Math.sqrt(value); divisor += 1) {
    if (value % divisor === 0) {
      return false
    }
  }

  return true
}`,
  Demo,
}
