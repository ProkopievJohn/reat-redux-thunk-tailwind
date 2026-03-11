import { useState } from 'react'
import type { Example } from '../types'

function isValidParentheses(value: string): boolean {
  const pairs: Record<string, string> = { ')': '(', ']': '[', '}': '{' }
  const stack: string[] = []
  for (const character of value) {
    if ('([{'.includes(character)) {
      stack.push(character)
      continue
    }
    if (pairs[character]) {
      if (stack.pop() !== pairs[character]) return false
    }
  }
  return stack.length === 0
}

function Demo() {
  const [input, setInput] = useState('(){[]}')
  const result = input ? isValidParentheses(input) : null

  return (
    <div className="mt-4 space-y-3 rounded-xl border border-slate-200 bg-slate-50 p-4">
      <h3 className="text-sm font-semibold text-slate-900">Try it</h3>
      <input
        type="text"
        placeholder="e.g. ()[]{} or ({[]})"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        className="w-full rounded-md border border-slate-300 px-3 py-2 font-mono text-sm focus:border-blue-500 focus:outline-none"
      />
      {result !== null && (
        <span
          className={`inline-block rounded-full px-3 py-1 text-xs font-semibold ${
            result ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
          }`}
        >
          {result ? '✓ Valid' : '✗ Invalid'}
        </span>
      )}
    </div>
  )
}

export const validParenthesesExample: Example = {
  title: 'Valid Parentheses',
  category: 'Stacks',
  prompt: 'Verify that (), {}, and [] are opened and closed in the correct order.',
  explanation: 'Checks whether the candidate can model state with a stack and handle mismatches safely.',
  solution: `function isValidParentheses(value: string): boolean {
  const pairs: Record<string, string> = {
    ')': '(',
    ']': '[',
    '}': '{',
  }
  const stack: string[] = []

  for (const character of value) {
    if (character === '(' || character === '[' || character === '{') {
      stack.push(character)
      continue
    }

    if (pairs[character]) {
      const previous = stack.pop()

      if (previous !== pairs[character]) {
        return false
      }
    }
  }

  return stack.length === 0
}`,
  Demo,
}
