import { useState } from 'react'
import type { Example } from '../types'

function factorial(value: number): number {
  if (value < 0) throw new Error('Factorial is undefined for negative numbers.')
  let result = 1
  for (let number = 2; number <= value; number += 1) {
    result *= number
  }
  return result
}

function Demo() {
  const [input, setInput] = useState('5')
  const value = parseInt(input)
  const valid = !isNaN(value) && value >= 0 && value <= 20
  const result = valid ? factorial(value) : null

  return (
    <div className="mt-4 space-y-3 rounded-xl border border-slate-200 bg-slate-50 p-4">
      <h3 className="text-sm font-semibold text-slate-900">Try it</h3>
      <input
        type="number"
        min="0"
        max="20"
        placeholder="e.g. 5"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none"
      />
      {valid && result !== null && (
        <div className="rounded-md bg-white px-3 py-2 text-sm">
          <span className="font-medium text-slate-500">{value}! = </span>
          <span className="font-mono font-semibold text-blue-600">{result.toLocaleString()}</span>
        </div>
      )}
      {!valid && input !== '' && (
        <p className="text-xs text-red-500">Enter a number between 0 and 20.</p>
      )}
    </div>
  )
}

export const factorialExample: Example = {
  title: 'Factorial',
  category: 'Math',
  prompt: 'Return the factorial of a non-negative integer.',
  explanation: 'Simple on purpose, but it shows whether base cases and loops are handled cleanly.',
  solution: `function factorial(value: number): number {
  if (value < 0) {
    throw new Error('Factorial is undefined for negative numbers.')
  }

  let result = 1

  for (let number = 2; number <= value; number += 1) {
    result *= number
  }

  return result
}`,
  Demo,
}
