import type { ComponentType } from 'react'

export interface AgentCardData {
  id: string
  name: string
  description: string
  category: string
  url: string
  icon: ComponentType<{ className?: string }>
  accent: string
}
