import { useState } from 'react'
import type { Example } from '../types'

function binarySearch(values: number[], target: number): number {
  let left = 0
  let right = values.length - 1
  while (left <= right) {
    const middle = Math.floor((left + right) / 2)
    if (values[middle] === target) return middle
    if (values[middle] < target) left = middle + 1
    else right = middle - 1
  }
  return -1
}

function Demo() {
  const [arrayInput, setArrayInput] = useState('1, 3, 5, 7, 9, 11, 13')
  const [target, setTarget] = useState('7')
  const numbers = arrayInput
    .split(',')
    .map((s) => parseInt(s.trim()))
    .filter((n) => !isNaN(n))
  const targetNum = parseInt(target)
  const result =
    numbers.length > 0 && !isNaN(targetNum) ? binarySearch(numbers, targetNum) : undefined

  return (
    <div className="mt-4 space-y-3 rounded-xl border border-slate-200 bg-slate-50 p-4">
      <h3 className="text-sm font-semibold text-slate-900">Try it</h3>
      <p className="text-xs text-slate-500">Array must be sorted for binary search to work correctly.</p>
      <div className="grid gap-2 sm:grid-cols-[1fr_auto]">
        <input
          type="text"
          placeholder="Sorted array: e.g. 1, 3, 5, 7, 9"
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

export const binarySearchExample: Example = {
  title: 'Binary Search',
  category: 'Searching',
  prompt: 'Find the index of a target in a sorted array or return -1 if it does not exist.',
  explanation: 'A standard test for reasoning about intervals, midpoints, and off-by-one errors.',
  solution: `function binarySearch(values: number[], target: number): number {
  let left = 0
  let right = values.length - 1

  while (left <= right) {
    const middle = Math.floor((left + right) / 2)
    const current = values[middle]

    if (current === target) {
      return middle
    }

    if (current < target) {
      left = middle + 1
    } else {
      right = middle - 1
    }
  }

  return -1
}`,
  Demo,
}
