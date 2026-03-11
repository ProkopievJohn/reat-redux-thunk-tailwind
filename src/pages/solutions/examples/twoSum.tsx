import { useState } from 'react'
import type { Example } from '../types'

function twoSum(numbers: number[], target: number): [number, number] | null {
  const seen = new Map<number, number>()
  for (let index = 0; index < numbers.length; index += 1) {
    const current = numbers[index]
    const needed = target - current
    if (seen.has(needed)) {
      return [seen.get(needed) as number, index]
    }
    seen.set(current, index)
  }
  return null
}

function Demo() {
  const [arrayInput, setArrayInput] = useState('2, 7, 11, 15')
  const [target, setTarget] = useState('9')
  const numbers = arrayInput
    .split(',')
    .map((s) => parseInt(s.trim()))
    .filter((n) => !isNaN(n))
  const targetNum = parseInt(target)
  const result = numbers.length > 0 && !isNaN(targetNum) ? twoSum(numbers, targetNum) : null

  return (
    <div className="mt-4 space-y-3 rounded-xl border border-slate-200 bg-slate-50 p-4">
      <h3 className="text-sm font-semibold text-slate-900">Try it</h3>
      <div className="grid gap-2 sm:grid-cols-[1fr_auto]">
        <input
          type="text"
          placeholder="Array: e.g. 2, 7, 11, 15"
          value={arrayInput}
          onChange={(e) => setArrayInput(e.target.value)}
          className="rounded-md border border-slate-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none"
        />
        <input
          type="number"
          placeholder="Target"
          value={target}
          onChange={(e) => setTarget(e.target.value)}
          className="w-28 rounded-md border border-slate-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none"
        />
      </div>
      {numbers.length > 0 && !isNaN(targetNum) && (
        result ? (
          <div className="rounded-md bg-white px-3 py-2 text-sm">
            <span className="font-medium text-slate-500">Indices: </span>
            <span className="font-mono font-semibold text-green-700">
              [{result[0]}, {result[1]}]
            </span>
            <span className="ml-2 text-slate-500">
              ({numbers[result[0]]} + {numbers[result[1]]} = {targetNum})
            </span>
          </div>
        ) : (
          <span className="inline-block rounded-full bg-red-100 px-3 py-1 text-xs font-semibold text-red-700">
            No solution found
          </span>
        )
      )}
    </div>
  )
}

export const twoSumExample: Example = {
  title: 'Two Sum',
  category: 'Arrays',
  prompt: 'Return the indices of two numbers that add up to a target.',
  explanation:
    'A common interview problem used to compare brute-force thinking with hash-map optimization.',
  solution: `function twoSum(numbers: number[], target: number): [number, number] | null {
  const seen = new Map<number, number>()

  for (let index = 0; index < numbers.length; index += 1) {
    const current = numbers[index]
    const needed = target - current

    if (seen.has(needed)) {
      return [seen.get(needed) as number, index]
    }

    seen.set(current, index)
  }

  return null
}`,
  Demo,
}
