import { useState } from 'react'
import type { Example } from '../types'

function reverseString(value: string): string {
  return value.split('').reverse().join('')
}

function Demo() {
  const [input, setInput] = useState('')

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
      {input && (
        <div className="rounded-md bg-white px-3 py-2 text-sm">
          <span className="font-medium text-slate-500">Result: </span>
          <span className="font-mono text-slate-800">{reverseString(input)}</span>
        </div>
      )}
    </div>
  )
}

export const reverseStringExample: Example = {
  title: 'Reverse a String',
  category: 'Strings',
  prompt: 'Return the input string in reverse order.',
  explanation: 'Tests basic string handling and whether the candidate can keep the solution simple.',
  solution: `function reverseString(value: string): string {
  return value.split('').reverse().join('')
}`,
  Demo,
}
