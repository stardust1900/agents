import { useEffect, useRef } from 'react'

declare global {
  interface Window {
    adsbygoogle?: Array<Record<string, unknown>>
  }
}

const HIDDEN_STATUSES = new Set(['unfilled', 'empty', 'notfilled'])
const CHECK_DELAYS = [400, 1000, 2000, 4000, 7000, 9000]

export default function AutoRelaxedAd() {
  const containerRef = useRef<HTMLDivElement | null>(null)
  const pushedRef = useRef(false)

  useEffect(() => {
    const container = containerRef.current
    if (!container || !container.querySelector('ins.adsbygoogle')) return

    const timeoutIds: number[] = []
    let observer: MutationObserver | null = null

    const hide = () => {
      container.style.display = 'none'
    }

    const isFilled = () => {
      const ins = container.querySelector('ins.adsbygoogle')
      if (!ins) return false
      const status = ins.getAttribute('data-ad-status')?.trim().toLowerCase()
      if (status && HIDDEN_STATUSES.has(status)) return false
      if (status === 'filled') return true
      return ins.querySelector('iframe') !== null || ins.children.length > 0
    }

    const syncVisibility = () => {
      if (isFilled()) {
        container.style.display = 'block'
      } else {
        hide()
      }
    }

    hide()

    if (!pushedRef.current) {
      pushedRef.current = true
      try {
        ;(window.adsbygoogle = window.adsbygoogle || []).push({})
      } catch (error) {
        console.error('AdSense push failed:', error)
      }
    }

    if (typeof MutationObserver !== 'undefined') {
      observer = new MutationObserver(syncVisibility)
      observer.observe(container, {
        attributes: true,
        attributeFilter: ['data-ad-status'],
        childList: true,
        subtree: true,
      })
    }

    CHECK_DELAYS.forEach((delay) => {
      timeoutIds.push(window.setTimeout(syncVisibility, delay))
    })

    timeoutIds.push(
      window.setTimeout(() => {
        observer?.disconnect()
        observer = null
        syncVisibility()
      }, 10000)
    )

    return () => {
      observer?.disconnect()
      timeoutIds.forEach((id) => window.clearTimeout(id))
    }
  }, [])

  return (
    <div
      ref={containerRef}
      className="glass-panel mb-14 rounded-3xl p-4 sm:p-5"
      style={{ display: 'none' }}
    >
      <ins
        className="adsbygoogle"
        style={{ display: 'block' }}
        data-ad-format="autorelaxed"
        data-ad-client="ca-pub-3202703159392077"
        data-ad-slot="3217296369"
      />
    </div>
  )
}
