import { useState } from 'react'
import type { Example } from '../types'

function isPangram(sentence: string): boolean {
  const letters = new Set(sentence.toLowerCase().replace(/[^a-z]/g, ''))
  return letters.size === 26
}

function getMissingLetters(sentence: string): string[] {
  const letters = new Set(sentence.toLowerCase().replace(/[^a-z]/g, ''))
  return 'abcdefghijklmnopqrstuvwxyz'.split('').filter((c) => !letters.has(c))
}

function Demo() {
  const [input, setInput] = useState('')
  const result = input.trim() !== '' ? isPangram(input) : null
  const missing = input.trim() !== '' ? getMissingLetters(input) : []

  return (
    <div className="mt-4 space-y-3 rounded-xl border border-slate-200 bg-slate-50 p-4">
      <h3 className="text-sm font-semibold text-slate-900">Try it</h3>
      <input
        type="text"
        placeholder="e.g. The quick brown fox jumps over the lazy dog"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none"
      />
      {result !== null && (
        <div className="space-y-2">
          <span
            className={`inline-block rounded-full px-3 py-1 text-xs font-semibold ${
              result ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
            }`}
          >
            {result ? '✓ Pangram' : '✗ Not a pangram'}
          </span>
          {missing.length > 0 && (
            <p className="text-xs text-slate-500">
              Missing: <span className="font-mono font-medium">{missing.join(', ')}</span>
            </p>
          )}
        </div>
      )}
    </div>
  )
}

export const pangramCheckExample: Example = {
  title: 'Pangram Check',
  category: 'Strings',
  prompt: 'Determine whether a sentence uses every letter of the alphabet at least once.',
  explanation: 'Tests Set usage and normalization. A quick follow-up is to also count the missing letters.',
  solution: `function isPangram(sentence: string): boolean {
  const letters = new Set(sentence.toLowerCase().replace(/[^a-z]/g, ''))

  return letters.size === 26
}`,
  Demo,
}
