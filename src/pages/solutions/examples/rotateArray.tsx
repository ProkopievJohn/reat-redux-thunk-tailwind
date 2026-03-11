import { useState } from 'react'
import type { Example } from '../types'

function rotateArray(values: number[], steps: number): number[] {
  if (values.length === 0) return []
  const normalized = steps % values.length
  if (normalized === 0) return [...values]
  return [...values.slice(-normalized), ...values.slice(0, -normalized)]
}

function Demo() {
  const [arrayInput, setArrayInput] = useState('1, 2, 3, 4, 5')
  const [steps, setSteps] = useState('2')
  const numbers = arrayInput
    .split(',')
    .map((s) => parseInt(s.trim()))
    .filter((n) => !isNaN(n))
  const stepsNum = parseInt(steps) || 0
  const result = numbers.length > 0 ? rotateArray(numbers, stepsNum) : null

  return (
    <div className="mt-4 space-y-3 rounded-xl border border-slate-200 bg-slate-50 p-4">
      <h3 className="text-sm font-semibold text-slate-900">Try it</h3>
      <div className="grid gap-2 sm:grid-cols-[1fr_auto]">
        <input
          type="text"
          placeholder="Array: e.g. 1, 2, 3, 4, 5"
          value={arrayInput}
          onChange={(e) => setArrayInput(e.target.value)}
          className="rounded-md border border-slate-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none"
        />
        <input
          type="number"
          placeholder="Steps"
          value={steps}
          onChange={(e) => setSteps(e.target.value)}
          className="w-24 rounded-md border border-slate-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none"
        />
      </div>
      {result && (
        <div className="space-y-1 text-sm">
          <p className="text-slate-500">
            Original: <span className="font-mono">[{numbers.join(', ')}]</span>
          </p>
          <p className="font-medium">
            Rotated by {stepsNum}:{' '}
            <span className="font-mono text-blue-600">[{result.join(', ')}]</span>
          </p>
        </div>
      )}
    </div>
  )
}

export const rotateArrayExample: Example = {
  title: 'Rotate Array',
  category: 'Arrays',
  prompt: 'Rotate an array to the right by k steps.',
  explanation:
    'A slice-based solution highlights modular arithmetic and handling edge cases like k > array length.',
  solution: `function rotateArray(values: number[], steps: number): number[] {
  const normalized = steps % values.length

  if (normalized === 0) {
    return [...values]
  }

  return [...values.slice(-normalized), ...values.slice(0, -normalized)]
}`,
  Demo,
}
