import { useEffect, useRef, useState } from 'react'
import { CircleHelp, Hand, Layers, MousePointerClick, Rotate3d, ZoomIn } from 'lucide-react'
import { PLAN_ROOMS, planHasMezzanine, type PlanId } from '../data/plans3d'
import { mountPlan, type PlanSceneApi, type Level, type WallMode } from '../three/planScene'
import { PLAN_GEOMETRY } from '../three/plans'
import type { Lang } from '../utils/whatsapp'
import type { RoomZone } from '../data/floorplans'

interface Plan3DViewerProps {
  planId: PlanId
  lang: Lang
  selectedId: string | null
  onSelect: (id: string | null) => void
  large?: boolean
  /** WebGL unavailable: the parent shows the picture of the plan instead */
  onFail?: () => void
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
  ru: { all: 'Весь дом', f1: '1 этаж', f2: '2-й ярус', cut: 'Срез стен', full: 'Полные стены', top: 'Сверху', pins: 'Метки', hint: 'Вращайте мышью · клик по комнате — подробности', hintTouch: 'Ведите пальцем вбок — поворот, двумя пальцами — масштаб', webgl: 'Ваш браузер не поддерживает 3D. Посмотрите 2.5D-планировку.',
    howTitle: 'Как смотреть 3D-модель', howAria: 'Как управлять 3D-моделью', ok: 'Понятно, смотреть',
    tRotate: 'Ведите пальцем вбок — дом поворачивается', tZoom: 'Два пальца — приблизить, отдалить и сдвинуть', tTap: 'Нажмите на комнату или номер — покажем описание',
    dRotate: 'Зажмите кнопку мыши и ведите — дом вращается', dZoom: 'Колёсико — приблизить, правая кнопка — сдвинуть', dTap: 'Клик по комнате или номеру — описание',
    buttons: 'Кнопки сверху: этажи, срез стен и вид сверху' },
  kz: { all: 'Бүкіл үй', f1: '1 қабат', f2: '2-қабат', cut: 'Қабырға кесігі', full: 'Толық қабырға', top: 'Үстінен', pins: 'Белгілер', hint: 'Тінтуірмен айналдырыңыз · бөлмені басыңыз', hintTouch: 'Бұру үшін саусақты жанға жүргізіңіз, масштаб — екі саусақпен', webgl: 'Браузеріңіз 3D-ны қолдамайды. 2.5D жоспарын қараңыз.',
    howTitle: '3D-модельді қалай қарау керек', howAria: '3D-модельді басқару', ok: 'Түсінікті, қарау',
    tRotate: 'Саусақты жанға жүргізіңіз — үй бұрылады', tZoom: 'Екі саусақ — үлкейту, кішірейту және жылжыту', tTap: 'Бөлмені немесе нөмірді басыңыз — сипаттамасы шығады',
    dRotate: 'Тінтуірді басып тұрып жүргізіңіз — үй айналады', dZoom: 'Дөңгелекше — үлкейту, оң жақ батырма — жылжыту', dTap: 'Бөлмені немесе нөмірді басыңыз — сипаттамасы',
    buttons: 'Жоғарыдағы батырмалар: қабаттар, қабырға кесігі және үстінен көрініс' },
}

export default function Plan3DViewer({ planId, lang, selectedId, onSelect, large, onFail }: Plan3DViewerProps) {
  const rooms = PLAN_ROOMS[planId]
  const hasMezz = planHasMezzanine(planId)
  const stageRef = useRef<HTMLDivElement>(null)
  const apiRef = useRef<PlanSceneApi | null>(null)
  const pinRefs = useRef(new Map<string, HTMLButtonElement>())
  const onSelectRef = useRef(onSelect)
  onSelectRef.current = onSelect
  const [level, setLevel] = useState<Level>('all')
  const [walls, setWalls] = useState<WallMode>('cut')
  const [top, setTop] = useState(false)
  const [pins, setPins] = useState(true)
  const [failed, setFailed] = useState(false)
  const [howTo, setHowTo] = useState(() => {
    try { return sessionStorage.getItem('av3dHintSeen') !== '1' } catch { return true }
  })
  const closeHowTo = () => {
    setHowTo(false)
    try { sessionStorage.setItem('av3dHintSeen', '1') } catch { /* private mode */ }
  }
  const tr = L[lang]
  const coarse = typeof window !== 'undefined' && window.matchMedia('(pointer: coarse)').matches

  useEffect(() => {
    const el = stageRef.current
    if (!el) return
    let api: PlanSceneApi
    setLevel('all')
    setWalls('cut')
    setTop(false)
    try {
      api = mountPlan(el, PLAN_GEOMETRY[planId], PLAN_ROOMS[planId])
    } catch {
      setFailed(true)
      onFail?.()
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
  }, [planId])

  useEffect(() => { apiRef.current?.setLevel(level) }, [level])
  useEffect(() => { apiRef.current?.setWallMode(walls) }, [walls])
  useEffect(() => {
    const api = apiRef.current
    if (!api) return
    api.select(selectedId, true)
    const room = rooms.find((r) => r.id === selectedId)
    if (room?.mezzanine && level === 'f1') setLevel('all')
    if (room && !room.mezzanine && level === 'f2') setLevel('all')
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedId])

  const selected = rooms.find((r) => r.id === selectedId)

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
          rooms.map((r) => {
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
        {hasMezz && (
        <div className={group} role="group">
          {(['all', 'f1', 'f2'] as Level[]).map((l) => (
            <button key={l} type="button" aria-pressed={level === l} onClick={() => setLevel(l)} data-track={`house3d_level_${l}`} className={pill(level === l)}>
              {tr[l]}
            </button>
          ))}
        </div>
        )}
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
        <div className={group}>
          <button type="button" aria-label={tr.howAria} title={tr.howAria} onClick={() => setHowTo(true)} data-track="house3d_help" className={`${pill(howTo)} inline-flex items-center justify-center !px-2`}>
            <CircleHelp className="w-[18px] h-[18px]" />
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
            №{selected.id}{hasMezz ? ` · ${selected.mezzanine ? tr.f2 : tr.f1}` : ''}
          </div>
          <div className="font-display text-lg text-[#F6F4EF] leading-tight pr-5">
            {lang === 'kz' ? selected.nameKz : selected.nameRu}
          </div>
          <p className="text-xs text-[#D4D0C8]/85 mt-1 leading-relaxed">{lang === 'kz' ? selected.descKz : selected.descRu}</p>
        </div>
      ) : (
        <div className="pointer-events-none absolute bottom-3 left-3 right-3 sm:right-auto rounded-full bg-[#111513]/80 backdrop-blur-md border border-white/12 px-3 py-1 text-[10px] text-center sm:text-left text-[#D8D4CC]">
          {coarse ? tr.hintTouch : tr.hint}
        </div>
      )}

      {/* how-to overlay */}
      {howTo && !failed && (
        <div
          className="absolute inset-0 z-20 grid place-items-center bg-[#0B0F0D]/70 backdrop-blur-[3px] p-4"
          onClick={closeHowTo}
          role="dialog"
          aria-modal="false"
          aria-label={tr.howTitle}
        >
          <div className="w-full max-w-[340px] rounded-2xl border border-[#C9A96E]/45 bg-[#121714]/95 px-5 pt-5 pb-4 shadow-2xl text-[#F1ECE2]" onClick={(e) => e.stopPropagation()}>
            <div className="mx-auto mb-3 grid place-items-center w-16 h-16 rounded-full bg-[#C9A96E]/15 ring-1 ring-[#C9A96E]/50">
              {coarse ? <Hand className="hint-swipe w-8 h-8 text-[#F2D9A2]" /> : <Rotate3d className="hint-swipe w-8 h-8 text-[#F2D9A2]" />}
            </div>
            <div className="font-display text-lg text-center leading-tight mb-3">{tr.howTitle}</div>
            <ul className="space-y-2.5 text-[13px] leading-snug text-[#DCD7CC]">
              {[
                { Icon: Rotate3d, text: coarse ? tr.tRotate : tr.dRotate },
                { Icon: ZoomIn, text: coarse ? tr.tZoom : tr.dZoom },
                { Icon: MousePointerClick, text: coarse ? tr.tTap : tr.dTap },
                { Icon: Layers, text: tr.buttons },
              ].map(({ Icon, text }) => (
                <li key={text} className="flex items-start gap-2.5">
                  <Icon className="w-[18px] h-[18px] shrink-0 mt-px text-[#D5B883]" />
                  <span>{text}</span>
                </li>
              ))}
            </ul>
            <button type="button" onClick={closeHowTo} data-track="house3d_help_ok" className="btn-cta mt-4 w-full rounded-full py-2.5 text-sm cursor-pointer">
              {tr.ok}
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
