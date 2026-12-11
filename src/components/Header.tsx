import { Sparkles } from 'lucide-react'

interface HeaderProps {
  count: number
}

export default function Header({ count }: HeaderProps) {
  return (
    <header className="fixed inset-x-0 top-0 z-50 h-[72px] border-b border-orange-100 bg-cream-50/80 backdrop-blur-xl">
      <div className="mx-auto flex h-full max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-10">
        <a
          href="/"
          className="flex items-center gap-3 rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-400"
          aria-label="Agent Hub 首页"
        >
          <span className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-orange-400 via-amber-400 to-rose-400 shadow-lg shadow-orange-400/30">
            <Sparkles className="h-5 w-5 text-white" />
          </span>
          <span className="text-lg font-semibold tracking-tight text-stone-800">Agent Hub</span>
        </a>

        <div className="flex items-center gap-4">
          <span className="hidden text-sm text-stone-500 sm:inline">一个入口，连接所有 AI 能力</span>
          <span className="rounded-full border border-orange-200 bg-orange-50 px-3 py-1 text-xs font-medium text-orange-700">
            {count} 个 Agent 已就绪
          </span>
        </div>
      </div>
    </header>
  )
}
