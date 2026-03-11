import { useState } from 'react'
import type { Example } from '../types'

function linearSearch(values: number[], target: number): number {
  for (let index = 0; index < values.length; index += 1) {
    if (values[index] === target) return index
  }
  return -1
}

function Demo() {
  const [arrayInput, setArrayInput] = useState('10, 3, 7, 1, 5')
  const [target, setTarget] = useState('7')
  const numbers = arrayInput
    .split(',')
    .map((s) => parseInt(s.trim()))
    .filter((n) => !isNaN(n))
  const targetNum = parseInt(target)
  const result =
    numbers.length > 0 && !isNaN(targetNum) ? linearSearch(numbers, targetNum) : undefined

  return (
    <div className="mt-4 space-y-3 rounded-xl border border-slate-200 bg-slate-50 p-4">
      <h3 className="text-sm font-semibold text-slate-900">Try it</h3>
      <div className="grid gap-2 sm:grid-cols-[1fr_auto]">
        <input
          type="text"
          placeholder="Array: e.g. 10, 3, 7, 1, 5"
          value={arrayInput}
          onChange={(e) => setArrayInput(e.target.value)}
          className="rounded-md border border-slate-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none"
        />
        <input
          type="number"
          placeholder="Target"
          value={target}
          onChange={(e) => setTarget(e.target.value)}
          className="w-24 rounded-md border border-slate-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none"
        />
      </div>
      {result !== undefined && (
        <div className="space-y-2">
          <div className="flex flex-wrap gap-1">
            {numbers.map((n, i) => (
              <span
                key={i}
                className={`rounded px-2 py-1 font-mono text-xs font-medium ${
                  i === result
                    ? 'bg-green-100 text-green-700 ring-2 ring-green-400'
                    : 'bg-white text-slate-600'
                }`}
              >
                {n}
              </span>
            ))}
          </div>
          {result !== -1 ? (
            <p className="text-sm font-medium text-green-700">Found at index {result}</p>
          ) : (
            <p className="text-sm font-medium text-red-600">Not found (returns -1)</p>
          )}
        </div>
      )}
    </div>
  )
}

export const linearSearchExample: Example = {
  title: 'Linear Search',
  category: 'Searching',
  prompt: 'Find the index of the first occurrence of a target value in an unsorted array.',
  explanation: 'O(n) baseline that interviewers use to contrast against binary search and discuss trade-offs.',
  solution: `function linearSearch(values: number[], target: number): number {
  for (let index = 0; index < values.length; index += 1) {
    if (values[index] === target) {
      return index
    }
  }

  return -1
}`,
  Demo,
}
