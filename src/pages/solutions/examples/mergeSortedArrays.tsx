import { useState } from 'react'
import type { Example } from '../types'

function mergeSortedArrays(left: number[], right: number[]): number[] {
  const merged: number[] = []
  let leftIndex = 0
  let rightIndex = 0
  while (leftIndex < left.length && rightIndex < right.length) {
    if (left[leftIndex] <= right[rightIndex]) {
      merged.push(left[leftIndex])
      leftIndex += 1
    } else {
      merged.push(right[rightIndex])
      rightIndex += 1
    }
  }
  return [...merged, ...left.slice(leftIndex), ...right.slice(rightIndex)]
}

function Demo() {
  const [leftInput, setLeftInput] = useState('1, 3, 5, 7')
  const [rightInput, setRightInput] = useState('2, 4, 6, 8')
  const left = leftInput
    .split(',')
    .map((s) => parseInt(s.trim()))
    .filter((n) => !isNaN(n))
  const right = rightInput
    .split(',')
    .map((s) => parseInt(s.trim()))
    .filter((n) => !isNaN(n))
  const result = left.length > 0 || right.length > 0 ? mergeSortedArrays(left, right) : null

  return (
    <div className="mt-4 space-y-3 rounded-xl border border-slate-200 bg-slate-50 p-4">
      <h3 className="text-sm font-semibold text-slate-900">Try it</h3>
      <div className="grid gap-2 sm:grid-cols-2">
        <div>
          <label className="text-xs text-slate-500">Left (sorted)</label>
          <input
            type="text"
            placeholder="e.g. 1, 3, 5"
            value={leftInput}
            onChange={(e) => setLeftInput(e.target.value)}
            className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none"
          />
        </div>
        <div>
          <label className="text-xs text-slate-500">Right (sorted)</label>
          <input
            type="text"
            placeholder="e.g. 2, 4, 6"
            value={rightInput}
            onChange={(e) => setRightInput(e.target.value)}
            className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none"
          />
        </div>
      </div>
      {result && (
        <div className="rounded-md bg-white px-3 py-2 text-sm">
          <span className="font-medium text-slate-500">Merged: </span>
          <span className="font-mono text-slate-800">[{result.join(', ')}]</span>
        </div>
      )}
    </div>
  )
}

export const mergeSortedArraysExample: Example = {
  title: 'Merge Sorted Arrays',
  category: 'Arrays',
  prompt: 'Merge two already sorted arrays into one sorted array without re-sorting everything.',
  explanation: 'This tests pointer-based thinking and careful boundary handling.',
  solution: `function mergeSortedArrays(left: number[], right: number[]): number[] {
  const merged: number[] = []
  let leftIndex = 0
  let rightIndex = 0

  while (leftIndex < left.length && rightIndex < right.length) {
    if (left[leftIndex] <= right[rightIndex]) {
      merged.push(left[leftIndex])
      leftIndex += 1
    } else {
      merged.push(right[rightIndex])
      rightIndex += 1
    }
  }

  return [...merged, ...left.slice(leftIndex), ...right.slice(rightIndex)]
}`,
  Demo,
}
