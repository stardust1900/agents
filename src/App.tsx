import { ArrowDown } from 'lucide-react'
import AgentGrid from './components/AgentGrid'
import AutoRelaxedAd from './components/AutoRelaxedAd'
import Header from './components/Header'
import { agents } from './data/agents'

export default function App() {
  return (
    <div className="relative min-h-screen overflow-x-hidden">
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -left-32 -top-24 h-[420px] w-[420px] animate-glow-drift rounded-full bg-amber-300/40 blur-[120px]" />
        <div className="absolute -right-32 top-10 h-[380px] w-[380px] animate-glow-drift rounded-full bg-rose-300/30 blur-[120px] [animation-delay:3s]" />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(180,120,80,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(180,120,80,0.05)_1px,transparent_1px)] bg-[size:56px_56px] [mask-image:linear-gradient(to_bottom,black,transparent_75%)]" />
      </div>

      <Header count={agents.length} />

      <main className="relative mx-auto max-w-7xl px-5 pt-[72px] sm:px-8 lg:px-10">
        <section className="pb-14 pt-14 text-center sm:pt-20">
          <div className="inline-flex items-center gap-2 rounded-full border border-orange-200 bg-orange-50/80 px-4 py-1.5 text-xs font-medium text-orange-700">
            <span className="h-1.5 w-1.5 rounded-full bg-orange-500 shadow-[0_0_10px_#f97316]" />
            多 Agent 协作平台
          </div>

          <h1 className="mx-auto mt-6 max-w-4xl text-4xl font-bold leading-tight tracking-tight text-stone-800 sm:text-5xl">
            探索你的 <span className="text-gradient">AI Agent 工具箱</span>
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-stone-600 sm:text-lg">
            从知识问答、深度研究到内容创作与营销策划，一处集中管理、一键直达你的所有 AI 助手。
          </p>

          <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
            <a
              href="#agents"
              className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 px-5 py-2.5 text-sm font-medium text-white shadow-lg shadow-orange-500/25 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-orange-500/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-300 focus-visible:ring-offset-2 focus-visible:ring-offset-cream-50"
            >
              浏览全部 Agent
              <ArrowDown className="h-4 w-4" />
            </a>
            <span className="rounded-xl border border-orange-100 bg-white/70 px-5 py-2.5 text-sm text-stone-600">
              {agents.length} 个 Agent · 即点即用
            </span>
          </div>
        </section>

        <AgentGrid agents={agents} />
      </main>

      <section aria-label="推荐广告" className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <AutoRelaxedAd />
      </section>

      <footer className="relative border-t border-orange-100 py-8">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-5 text-xs text-stone-500 sm:flex-row sm:px-8 lg:px-10">
          <p>Agent Hub · 让每个 AI 能力都触手可及</p>
          <p>Built for multi-agent workflows</p>
        </div>
      </footer>
    </div>
  )
}
