import { ArrowUpRight } from 'lucide-react'
import { twMerge } from 'tailwind-merge'
import type { AgentCardData } from '../types'

interface AgentCardProps {
  agent: AgentCardData
  index: number
}

export default function AgentCard({ agent, index }: AgentCardProps) {
  const Icon = agent.icon

  return (
    <a
      href={agent.url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`打开 ${agent.name}`}
      className="agent-card group animate-fade-up"
      style={{ animationDelay: `${index * 70}ms` }}
    >
      <div className="flex items-start justify-between gap-3">
        <div
          className={twMerge(
            'grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-gradient-to-br text-white shadow-lg shadow-orange-900/10 transition-transform duration-300 group-hover:rotate-3 group-hover:scale-110',
            agent.accent,
          )}
        >
          <Icon className="h-7 w-7" />
        </div>
        <span className="rounded-full border border-orange-100 bg-orange-50/80 px-3 py-1 text-[11px] font-medium text-orange-700/80">
          {agent.category}
        </span>
      </div>

      <h3 className="mt-6 text-xl font-semibold text-stone-800">{agent.name}</h3>
      <p className="mt-2.5 flex-1 text-sm leading-6 text-stone-600">{agent.description}</p>

      <div className="mt-6 flex items-center justify-between border-t border-orange-100 pt-4">
        <span className="text-xs font-medium tracking-wide text-stone-500 transition-colors duration-300 group-hover:text-orange-600">
          进入 Agent
        </span>
        <ArrowUpRight className="h-4 w-4 text-stone-500 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-orange-600" />
      </div>
    </a>
  )
}
