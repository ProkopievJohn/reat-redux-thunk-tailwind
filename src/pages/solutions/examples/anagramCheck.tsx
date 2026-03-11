import { useState } from 'react'
import type { Example } from '../types'

function areAnagrams(first: string, second: string): boolean {
  const normalize = (value: string) => value.toLowerCase().split('').sort().join('')
  return normalize(first) === normalize(second)
}

function Demo() {
  const [first, setFirst] = useState('')
  const [second, setSecond] = useState('')
  const result = first.trim() && second.trim() ? areAnagrams(first, second) : null

  return (
    <div className="mt-4 space-y-3 rounded-xl border border-slate-200 bg-slate-50 p-4">
      <h3 className="text-sm font-semibold text-slate-900">Try it</h3>
      <div className="grid gap-2 sm:grid-cols-2">
        <input
          type="text"
          placeholder="First word (e.g. listen)"
          value={first}
          onChange={(e) => setFirst(e.target.value)}
          className="rounded-md border border-slate-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none"
        />
        <input
          type="text"
          placeholder="Second word (e.g. silent)"
          value={second}
          onChange={(e) => setSecond(e.target.value)}
          className="rounded-md border border-slate-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none"
        />
      </div>
      {result !== null && (
        <span
          className={`inline-block rounded-full px-3 py-1 text-xs font-semibold ${
            result ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
          }`}
        >
          {result ? '✓ Anagrams' : '✗ Not anagrams'}
        </span>
      )}
    </div>
  )
}

export const anagramCheckExample: Example = {
  title: 'Anagram Check',
  category: 'Strings',
  prompt: 'Check whether two strings contain the same characters in a different order.',
  explanation: 'Interviewers often look for normalization and a solid comparison strategy.',
  solution: `function areAnagrams(first: string, second: string): boolean {
  const normalize = (value: string) => value.toLowerCase().split('').sort().join('')

  return normalize(first) === normalize(second)
}`,
  Demo,
}
