import { useState } from 'react'
import type { Example } from '../types'

function isPalindrome(value: string): boolean {
  const normalized = value.toLowerCase().replace(/[^a-z0-9]/g, '')
  return normalized === normalized.split('').reverse().join('')
}

function Demo() {
  const [input, setInput] = useState('')
  const result = input.trim() !== '' ? isPalindrome(input) : null

  return (
    <div className="mt-4 space-y-3 rounded-xl border border-slate-200 bg-slate-50 p-4">
      <h3 className="text-sm font-semibold text-slate-900">Try it</h3>
      <input
        type="text"
        placeholder="e.g. racecar, A man a plan a canal Panama"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none"
      />
      {result !== null && (
        <span
          className={`inline-block rounded-full px-3 py-1 text-xs font-semibold ${
            result ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
          }`}
        >
          {result ? '✓ Palindrome' : '✗ Not a palindrome'}
        </span>
      )}
    </div>
  )
}

export const palindromeCheckExample: Example = {
  title: 'Palindrome Check',
  category: 'Strings',
  prompt: 'Check whether a string reads the same forward and backward.',
  explanation: 'Typical follow-up: ignore casing and non-letter characters.',
  solution: `function isPalindrome(value: string): boolean {
  const normalized = value.toLowerCase().replace(/[^a-z0-9]/g, '')

  return normalized === normalized.split('').reverse().join('')
}`,
  Demo,
}
