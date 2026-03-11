import type { Example } from './types'

export const examples: Example[] = [
  {
    title: 'Reverse a String',
    category: 'Strings',
    prompt: 'Return the input string in reverse order.',
    explanation: 'Tests basic string handling and whether the candidate can keep the solution simple.',
    solution: `function reverseString(value: string): string {
  return value.split('').reverse().join('')
}`,
  },
  {
    title: 'Palindrome Check',
    category: 'Strings',
    prompt: 'Check whether a string reads the same forward and backward.',
    explanation: 'Typical follow-up: ignore casing and non-letter characters.',
    solution: `function isPalindrome(value: string): boolean {
  const normalized = value.toLowerCase().replace(/[^a-z0-9]/g, '')

  return normalized === normalized.split('').reverse().join('')
}`,
  },
  {
    title: 'FizzBuzz',
    category: 'Control Flow',
    prompt: 'Print numbers from 1 to n with Fizz, Buzz, and FizzBuzz replacements.',
    explanation: 'Simple problem that exposes whether branching logic is careful and readable.',
    solution: `function fizzBuzz(limit: number): string[] {
  const result: string[] = []

  for (let number = 1; number <= limit; number += 1) {
    if (number % 15 === 0) {
      result.push('FizzBuzz')
    } else if (number % 3 === 0) {
      result.push('Fizz')
    } else if (number % 5 === 0) {
      result.push('Buzz')
    } else {
      result.push(String(number))
    }
  }

  return result
}`,
  },
  {
    title: 'Two Sum',
    category: 'Arrays',
    prompt: 'Return the indices of two numbers that add up to a target.',
    explanation: 'A common interview problem used to compare brute-force thinking with hash-map optimization.',
    solution: `function twoSum(numbers: number[], target: number): [number, number] | null {
  const seen = new Map<number, number>()

  for (let index = 0; index < numbers.length; index += 1) {
    const current = numbers[index]
    const needed = target - current

    if (seen.has(needed)) {
      return [seen.get(needed) as number, index]
    }

    seen.set(current, index)
  }

  return null
}`,
  },
  {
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
  },
  {
    title: 'Debounce Utility',
    category: 'Frontend',
    prompt: 'Delay execution until the user stops triggering the function for a given time.',
    explanation: 'Very common in frontend interviews for search inputs, resize handlers, and scroll events.',
    solution: `function debounce<T extends unknown[]>(
  callback: (...args: T) => void,
  delay: number,
): (...args: T) => void {
  let timerId: ReturnType<typeof setTimeout> | undefined

  return (...args: T) => {
    if (timerId) {
      clearTimeout(timerId)
    }

    timerId = setTimeout(() => {
      callback(...args)
    }, delay)
  }
}`,
  },
  {
    title: 'Remove Duplicates',
    category: 'Arrays',
    prompt: 'Return a new array that keeps only the first occurrence of each value.',
    explanation: 'Checks whether the candidate can use a Set or reason about uniqueness efficiently.',
    solution: `function removeDuplicates(values: number[]): number[] {
  return [...new Set(values)]
}`,
  },
  {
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
  },
  {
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
  },
  {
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
  },
  {
    title: 'Anagram Check',
    category: 'Strings',
    prompt: 'Check whether two strings contain the same characters in a different order.',
    explanation: 'Interviewers often look for normalization and a solid comparison strategy.',
    solution: `function areAnagrams(first: string, second: string): boolean {
  const normalize = (value: string) => value.toLowerCase().split('').sort().join('')

  return normalize(first) === normalize(second)
}`,
  },
  {
    title: 'Factorial',
    category: 'Math',
    prompt: 'Return the factorial of a non-negative integer.',
    explanation: 'Simple on purpose, but it shows whether base cases and loops are handled cleanly.',
    solution: `function factorial(value: number): number {
  if (value < 0) {
    throw new Error('Factorial is undefined for negative numbers.')
  }

  let result = 1

  for (let number = 2; number <= value; number += 1) {
    result *= number
  }

  return result
}`,
  },
  {
    title: 'Flatten Nested Array',
    category: 'Recursion',
    prompt: 'Convert a nested array like [1, [2, [3]]] into [1, 2, 3].',
    explanation: 'A common recursion exercise that also exposes how well the candidate handles unions.',
    solution: `type NestedNumberArray = Array<number | NestedNumberArray>

function flattenArray(values: NestedNumberArray): number[] {
  return values.reduce<number[]>((result, value) => {
    if (Array.isArray(value)) {
      return [...result, ...flattenArray(value)]
    }

    return [...result, value]
  }, [])
}`,
  },
  {
    title: 'Fibonacci Sequence',
    category: 'Sequences',
    prompt: 'Generate the first n Fibonacci numbers, where each value is the sum of the previous two.',
    explanation: 'This is a classic interview exercise because it can be solved iteratively, recursively, or with dynamic programming.',
    solution: `function generateFibonacci(count: number): number[] {
  if (count <= 0) {
    return []
  }

  if (count === 1) {
    return [0]
  }

  const sequence = [0, 1]

  for (let index = 2; index < count; index += 1) {
    sequence.push(sequence[index - 1] + sequence[index - 2])
  }

  return sequence
}`,
  },
]