import type { ComponentType } from 'react'

export type Example = {
  title: string
  category: string
  prompt: string
  explanation: string
  solution: string
  Demo?: ComponentType
}