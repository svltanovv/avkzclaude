import { useEffect, useRef, useState } from 'react'
import { HOUSE11_ROOMS } from '../data/house11Rooms'
import { mountHouse11, type HouseSceneApi, type Level, type WallMode } from '../three/house11Scene'
import type { Lang } from '../utils/whatsapp'
import type { RoomZone } from '../data/floorplans'

interface House3DViewerProps {
  lang: Lang
  selectedId: string | null
  onSelect: (id: string | null) => void
  large?: boolean
}

const PIN_RING: Record<RoomZone, string> = {
  living: 'border-[#C9A96E]/80 text-[#F3DFB8]',
  bedroom: 'border-[#6FA38B]/85 text-[#CFE9DC]',
  wet: 'border-[#6AC1D4]/85 text-[#D2F0F7]',
  utility: 'border-white/45 text-[#E5E3DD]',
  terrace: 'border-[#D5B883]/85 text-[#F6E4C1]',
  mezzanine: 'border-[#F0D39A] text-[#FFF1D6]',
}

const L = {
  ru: { all: 'Весь дом', f1: '1 этаж', f2: '2-й ярус', cut: 'Срез стен', full: 'Полные стены', top: 'Сверху', pins: 'Метки', hint: 'Вращайте пальцем или мышью · клик по комнате — подробности', webgl: 'Ваш браузер не поддерживает 3D. Посмотрите 2.5D-планировку.' },
  kz: { all: 'Бүкіл үй', f1: '1 қабат', f2: '2-қабат', cut: 'Қабырға кесігі', full: 'Толық қабырға', top: 'Үстінен', pins: 'Белгілер', hint: 'Саусақпен не тінтуірмен айналдырыңыз · бөлмені басыңыз', webgl: 'Браузеріңіз 3D-ны қолдамайды. 2.5D жоспарын қараңыз.' },
}

export default function House3DViewer({ lang, selectedId, onSelect, large }: House3DViewerProps) {
  const stageRef = useRef<HTMLDivElement>(null)
  const apiRef = useRef<HouseSceneApi | null>(null)
  const pinRefs = useRef(new Map<string, HTMLButtonElement>())
  const onSelectRef = useRef(onSelect)
  onSelectRef.current = onSelect
  const [level, setLevel] = useState<Level>('all')
  const [walls, setWalls] = useState<WallMode>('cut')
  const [top, setTop] = useState(false)
  const [pins, setPins] = useState(true)
  const [failed, setFailed] = useState(false)
  const tr = L[lang]

  useEffect(() => {
    const el = stageRef.current
    if (!el) return
    let api: HouseSceneApi
    try {
      api = mountHouse11(el)
    } catch {
      setFailed(true)
      return
    }
    apiRef.current = api
    api.onSelect((id) => onSelectRef.current(id))
    api.onFrame((list) => {
      list.forEach((p) => {
        const b = pinRefs.current.get(p.id)
        if (!b) return
        b.style.transform = `translate(${p.x}px, ${p.y}px) translate(-50%, -50%)`
        b.style.visibility = p.visible ? 'visible' : 'hidden'
      })
    })
    return () => {
      api.dispose()
      apiRef.current = null
    }
  }, [])

  useEffect(() => { apiRef.current?.setLevel(level) }, [level])
  useEffect(() => { apiRef.current?.setWallMode(walls) }, [walls])
  useEffect(() => {
    const api = apiRef.current
    if (!api) return
    api.select(selectedId, true)
    const room = HOUSE11_ROOMS.find((r) => r.id === selectedId)
    if (room?.mezzanine && level === 'f1') setLevel('all')
    if (room && !room.mezzanine && level === 'f2') setLevel('all')
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedId])

  const selected = HOUSE11_ROOMS.find((r) => r.id === selectedId)

  const pill = (active: boolean) =>
    `rounded-full px-2.5 sm:px-3 min-h-9 text-[11px] sm:text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
      active ? 'bg-[#C9A96E] text-[#141816] font-semibold' : 'text-[#E4DFD5] hover:bg-white/10'
    }`
  const group = 'flex shrink-0 rounded-full border border-white/15 bg-[#111513]/80 backdrop-blur-md p-1 pointer-events-auto'

  return (
    <div
      ref={stageRef}
      className={`relative rounded-2xl overflow-hidden border border-[#C9A96E]/25 shadow-2xl bg-[radial-gradient(120%_90%_at_50%_30%,#26302B,#0E1210)] ${
        large ? 'h-[78vh]' : 'h-[62vh] min-h-[380px] max-h-[620px]'
      }`}
    >
      {failed && (
        <div className="absolute inset-0 grid place-items-center p-6 text-center text-sm text-[#D4D0C8]">{tr.webgl}</div>
      )}

      {/* room pins */}
      <div className="absolute inset-0 pointer-events-none">
        {pins &&
          HOUSE11_ROOMS.map((r) => {
            const on = r.id === selectedId
            return (
              <button
                key={r.id}
                type="button"
                ref={(b) => {
                  if (b) pinRefs.current.set(r.id, b)
                  else pinRefs.current.delete(r.id)
                }}
                onClick={() => onSelect(on ? null : r.id)}
                aria-label={`${r.id}. ${lang === 'kz' ? r.nameKz : r.nameRu}`}
                style={{ visibility: 'hidden' }}
                className={`absolute left-0 top-0 pointer-events-auto flex items-center justify-center rounded-full border backdrop-blur-md font-bold cursor-pointer w-7 h-7 text-[11px] transition-colors ${
                  on
                    ? 'bg-[#C9A96E] border-[#F6E4C1] text-[#111513] shadow-[0_0_20px_rgba(201,169,110,0.75)]'
                    : `bg-[#111513]/80 ${PIN_RING[r.zone]} hover:bg-[#1B221E]`
                }`}
              >
                {r.id}
              </button>
            )
          })}
      </div>

      {/* controls */}
      <div className="absolute left-2 right-2 top-2 sm:left-3 sm:right-3 sm:top-3 flex gap-1.5 sm:gap-2 overflow-x-auto [scrollbar-width:none] sm:flex-wrap sm:overflow-visible sm:pointer-events-none">
        <div className={group} role="group">
          {(['all', 'f1', 'f2'] as Level[]).map((l) => (
            <button key={l} type="button" aria-pressed={level === l} onClick={() => setLevel(l)} data-track={`house3d_level_${l}`} className={pill(level === l)}>
              {tr[l]}
            </button>
          ))}
        </div>
        <div className={group} role="group">
          {(['cut', 'full'] as WallMode[]).map((w) => (
            <button key={w} type="button" aria-pressed={walls === w} onClick={() => setWalls(w)} data-track={`house3d_walls_${w}`} className={pill(walls === w)}>
              {tr[w]}
            </button>
          ))}
        </div>
        <div className={group}>
          <button type="button" aria-pressed={top} onClick={() => { setTop(!top); apiRef.current?.setTopView(!top) }} className={pill(top)}>
            {tr.top}
          </button>
          <button type="button" aria-pressed={pins} onClick={() => setPins(!pins)} className={pill(pins)}>
            {tr.pins}
          </button>
        </div>
      </div>

      {/* selected room card */}
      {selected ? (
        <div className="absolute right-3 bottom-3 w-[min(290px,calc(100%-24px))] rounded-xl border border-[#C9A96E]/45 bg-[#111513]/95 backdrop-blur-md px-4 py-3 shadow-xl">
          <button type="button" aria-label="Close" onClick={() => onSelect(null)} className="absolute top-1 right-1 w-8 h-8 text-[#B7B5AE] hover:text-white cursor-pointer">
            ×
          </button>
          <div className="text-[11px] font-semibold text-[#D5B883]">
            №{selected.id} · {selected.mezzanine ? tr.f2 : tr.f1}
          </div>
          <div className="font-display text-lg text-[#F6F4EF] leading-tight pr-5">
            {lang === 'kz' ? selected.nameKz : selected.nameRu}
          </div>
          <p className="text-xs text-[#D4D0C8]/85 mt-1 leading-relaxed">{lang === 'kz' ? selected.descKz : selected.descRu}</p>
        </div>
      ) : (
        <div className="pointer-events-none absolute bottom-3 left-3 hidden sm:block rounded-full bg-[#111513]/80 backdrop-blur-md border border-white/12 px-3 py-1 text-[10px] text-[#D8D4CC]">
          {tr.hint}
        </div>
      )}
    </div>
  )
}
