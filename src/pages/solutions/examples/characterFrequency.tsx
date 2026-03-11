import { useState } from 'react'
import type { Example } from '../types'

function countCharacters(value: string): Record<string, number> {
  const counts: Record<string, number> = {}
  for (const character of value) {
    counts[character] = (counts[character] ?? 0) + 1
  }
  return counts
}

function Demo() {
  const [input, setInput] = useState('')
  const entries = input
    ? Object.entries(countCharacters(input)).sort((a, b) => b[1] - a[1])
    : []

  return (
    <div className="mt-4 space-y-3 rounded-xl border border-slate-200 bg-slate-50 p-4">
      <h3 className="text-sm font-semibold text-slate-900">Try it</h3>
      <input
        type="text"
        placeholder="Type any string..."
        value={input}
        onChange={(e) => setInput(e.target.value)}
        className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none"
      />
      {entries.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {entries.map(([char, count]) => (
            <div
              key={char}
              className="flex items-center gap-1 rounded-md border border-slate-300 bg-white px-2 py-1 text-xs"
            >
              <span className="font-mono font-medium">{char === ' ' ? '␣' : char}</span>
              <span className="text-slate-400">×</span>
              <span className="font-semibold text-blue-600">{count}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export const characterFrequencyExample: Example = {
  title: 'Character Frequency Counter',
  category: 'Strings',
  prompt: 'Count how many times each character appears in a string.',
  explanation: 'Useful for checking loop control, object updates, and clear data-shaping.',
  solution: `function countCharacters(value: string): Record<string, number> {
  const counts: Record<string, number> = {}

  for (const character of value) {
    counts[character] = (counts[character] ?? 0) + 1
  }

  return counts
}`,
  Demo,
}
