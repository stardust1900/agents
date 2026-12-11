import type { AgentCardData } from '../types'
import AgentCard from './AgentCard'

interface AgentGridProps {
  agents: AgentCardData[]
}

export default function AgentGrid({ agents }: AgentGridProps) {
  return (
    <section id="agents" aria-label="Agent 列表" className="scroll-mt-24 pb-20">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-orange-600/80">Explore Agents</p>
          <h2 className="mt-2 text-2xl font-semibold text-stone-800 sm:text-3xl">选择你的下一步</h2>
        </div>
        <p className="text-sm text-stone-500">共 {agents.length} 个工具 · 点击卡片即可打开</p>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {agents.map((agent, index) => (
          <AgentCard key={agent.id} agent={agent} index={index} />
        ))}
      </div>
    </section>
  )
}
