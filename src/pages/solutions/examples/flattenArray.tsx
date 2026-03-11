import { useState } from 'react'
import type { Example } from '../types'

type NestedNumberArray = Array<number | NestedNumberArray>

function flattenArray(values: NestedNumberArray): number[] {
  return values.reduce<number[]>((result, value) => {
    if (Array.isArray(value)) return [...result, ...flattenArray(value)]
    return [...result, value]
  }, [])
}

function Demo() {
  const [input, setInput] = useState('[1, [2, [3, [4]], 5]]')
  let result: number[] | null = null
  let error = ''
  try {
    const parsed = JSON.parse(input)
    result = flattenArray(parsed as NestedNumberArray)
  } catch {
    error = 'Invalid JSON array'
  }

  return (
    <div className="mt-4 space-y-3 rounded-xl border border-slate-200 bg-slate-50 p-4">
      <h3 className="text-sm font-semibold text-slate-900">Try it</h3>
      <p className="text-xs text-slate-500">Enter a valid JSON nested array of numbers.</p>
      <input
        type="text"
        placeholder="e.g. [1, [2, [3, [4]], 5]]"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        className="w-full rounded-md border border-slate-300 px-3 py-2 font-mono text-sm focus:border-blue-500 focus:outline-none"
      />
      {error && <p className="text-xs text-red-500">{error}</p>}
      {result && (
        <div className="rounded-md bg-white px-3 py-2 text-sm">
          <span className="font-medium text-slate-500">Flattened: </span>
          <span className="font-mono text-slate-800">[{result.join(', ')}]</span>
        </div>
      )}
    </div>
  )
}

export const flattenArrayExample: Example = {
  title: 'Flatten Nested Array',
  category: 'Recursion',
  prompt: 'Convert a nested array like [1, [2, [3]]] into [1, 2, 3].',
  explanation:
    'A common recursion exercise that also exposes how well the candidate handles unions.',
  solution: `type NestedNumberArray = Array<number | NestedNumberArray>

function flattenArray(values: NestedNumberArray): number[] {
  return values.reduce<number[]>((result, value) => {
    if (Array.isArray(value)) {
      return [...result, ...flattenArray(value)]
    }

    return [...result, value]
  }, [])
}`,
  Demo,
}
