import { useState } from 'react'
import type { Example } from '../types'

function power(base: number, exponent: number): number {
  if (exponent === 0) return 1
  if (exponent < 0) return 1 / power(base, -exponent)
  return base * power(base, exponent - 1)
}

function Demo() {
  const [base, setBase] = useState('2')
  const [exponent, setExponent] = useState('10')
  const baseNum = parseFloat(base)
  const expNum = parseInt(exponent)
  const valid = !isNaN(baseNum) && !isNaN(expNum) && Math.abs(expNum) <= 20
  const result = valid ? power(baseNum, expNum) : null

  return (
    <div className="mt-4 space-y-3 rounded-xl border border-slate-200 bg-slate-50 p-4">
      <h3 className="text-sm font-semibold text-slate-900">Try it</h3>
      <div className="grid gap-2 sm:grid-cols-2">
        <div>
          <label className="text-xs text-slate-500">Base</label>
          <input
            type="number"
            placeholder="e.g. 2"
            value={base}
            onChange={(e) => setBase(e.target.value)}
            className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none"
          />
        </div>
        <div>
          <label className="text-xs text-slate-500">Exponent (−20 to 20)</label>
          <input
            type="number"
            placeholder="e.g. 10"
            value={exponent}
            onChange={(e) => setExponent(e.target.value)}
            className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none"
          />
        </div>
      </div>
      {valid && result !== null && (
        <div className="rounded-md bg-white px-3 py-2 text-sm">
          <span className="font-medium text-slate-500">
            {baseNum}^{expNum} ={' '}
          </span>
          <span className="font-mono font-semibold text-blue-600">{result}</span>
        </div>
      )}
      {!valid && (base !== '' || exponent !== '') && (
        <p className="text-xs text-red-500">Exponent must be between −20 and 20.</p>
      )}
    </div>
  )
}

export const powerFunctionExample: Example = {
  title: 'Power Function',
  category: 'Recursion',
  prompt: 'Compute base raised to the power of exponent using recursion.',
  explanation:
    'A clean recursion example that can be extended to fast exponentiation (O(log n)) as a follow-up.',
  solution: `function power(base: number, exponent: number): number {
  if (exponent === 0) {
    return 1
  }

  if (exponent < 0) {
    return 1 / power(base, -exponent)
  }

  return base * power(base, exponent - 1)
}`,
  Demo,
}
