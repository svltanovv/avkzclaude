import { useEffect, useRef, useState } from 'react'
import posterImg from '../assets/photos/house-pedestal.webp'

interface HousePedestalProps {
  alt: string
  className?: string
}

/*
  The 3D house on the pedestal (first screen of /landing).
  The picture is on the screen at once; three.js and the model are loaded only after the page itself has loaded,
  so the form does not wait for them. The picture stays when WebGL is unavailable or the visitor saves traffic.
  The picture is a frame of the same scene at the starting angle: after a change of the model draw it again.
*/
export function HousePedestal({ alt, className = '' }: HousePedestalProps) {
  const stage = useRef<HTMLDivElement>(null)
  const [live, setLive] = useState(false)

  useEffect(() => {
    const net = (navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } }).connection
    if (net?.saveData || /2g/.test(net?.effectiveType ?? '')) return
    let gone = false
    let timer = 0
    let dispose: (() => void) | undefined

    const start = async () => {
      try {
        const { mountHousePedestal } = await import('../three/housePedestal')
        if (gone || !stage.current) return
        dispose = mountHousePedestal(stage.current, { fitHeight: 6.6, targetY: -0.85, onReady: () => setLive(true) }).dispose
      } catch { /* no WebGL or the chunk did not load: the picture stays */ }
    }
    const later = () => { timer = window.setTimeout(start, 600) }
    if (document.readyState === 'complete') later()
    else window.addEventListener('load', later, { once: true })

    return () => {
      gone = true
      window.clearTimeout(timer)
      window.removeEventListener('load', later)
      dispose?.()
    }
  }, [])

  return (
    <div className={`relative aspect-[2.16] ${className}`} role="img" aria-label={alt}>
      <img
        src={posterImg}
        alt=""
        fetchPriority="high"
        className={`absolute inset-0 w-full h-full object-contain transition-opacity duration-300 ${live ? 'opacity-0' : ''}`}
      />
      <div ref={stage} className={`absolute inset-0 transition-opacity duration-300 ${live ? '' : 'opacity-0'}`} />
    </div>
  )
}
