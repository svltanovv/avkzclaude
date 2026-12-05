import * as THREE from 'three'
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js'
import type { FloorKind, Room3D } from '../data/plans3d'
import type { BedMats, Kit, PlanGeometry, Seg } from './plans/types'

/**
 * Generic interactive 3D cutaway for an Apple Village layout.
 * Window rule from the sales team: a wide window on the plan (> 1.2 m) is a floor-to-ceiling glazing,
 * a narrow one has a sill at 70 cm.
 */

export type Level = 'all' | 'f1' | 'f2'
export type WallMode = 'cut' | 'full'

export interface PlanSceneApi {
  setLevel: (l: Level) => void
  setWallMode: (w: WallMode) => void
  setTopView: (top: boolean) => void
  select: (id: string | null, focus?: boolean) => void
  onFrame: (cb: (pins: { id: string; x: number; y: number; visible: boolean }[]) => void) => void
  onSelect: (cb: (id: string | null) => void) => void
  dispose: () => void
}

const TILES: Partial<Record<FloorKind, [string, string, number]>> = {
  tile: ['#e2ddd3', '#cbc3b6', 64],
  tech: ['#bfc2c4', '#a4a8ab', 64],
  wet: ['#c6dfe7', '#a6c4ce', 64],
  hammam: ['#4fa3a8', '#3c878c', 21],
}
const PLANKS: Partial<Record<FloorKind, [number, number, number]>> = {
  wood: [190, 145, 98],
  oak: [208, 172, 128],
  deck: [150, 104, 66],
}

function makeTexture(kind: FloorKind): THREE.CanvasTexture {
  const c = document.createElement('canvas')
  c.width = c.height = 256
  const g = c.getContext('2d')!
  const tile = TILES[kind]
  if (tile) {
    const [bg, line, step] = tile
    g.fillStyle = bg
    g.fillRect(0, 0, 256, 256)
    if (kind === 'hammam') {
      for (let x = 0; x < 256; x += step)
        for (let y = 0; y < 256; y += step) {
          const v = (Math.sin(x * 1.7 + y * 2.3) * 14) | 0
          g.fillStyle = `rgb(${79 + v},${163 + v},${168 + v})`
          g.fillRect(x + 1, y + 1, step - 2, step - 2)
        }
    }
    g.strokeStyle = line
    g.lineWidth = kind === 'hammam' ? 2 : 3
    for (let i = 0; i <= 256; i += step) {
      g.beginPath(); g.moveTo(i, 0); g.lineTo(i, 256); g.stroke()
      g.beginPath(); g.moveTo(0, i); g.lineTo(256, i); g.stroke()
    }
  } else {
    const base = PLANKS[kind] ?? PLANKS.wood!
    const w = kind === 'deck' ? 28 : 32
    for (let x = 0; x < 256; x += w) {
      for (let y = -((x * 53) % 256); y < 256; y += 256) {
        const v = (Math.sin(x * 7.1 + y * 3.3) * 6) | 0
        g.fillStyle = `rgb(${base[0] + v},${base[1] + v},${base[2] + v})`
        g.fillRect(x, y, w, 256)
        g.fillStyle = 'rgba(0,0,0,.12)'
        g.fillRect(x, y, 1.5, 256)
        g.fillRect(x, y, w, 1.5)
      }
    }
  }
  const t = new THREE.CanvasTexture(c)
  t.wrapS = t.wrapT = THREE.RepeatWrapping
  t.colorSpace = THREE.SRGBColorSpace
  t.anisotropy = 4
  return t
}

export function mountPlan(container: HTMLElement, geo: PlanGeometry, rooms: Room3D[]): PlanSceneApi {
  const S = geo.scale
  const [X0, Y0, X1, Y1] = geo.bounds
  const CX = ((X1 - X0) * S) / 2
  const CZ = ((Y1 - Y0) * S) / 2
  const X = (p: number) => (p - X0) * S - CX
  const Z = (p: number) => (p - Y0) * S - CZ
  const MZ = geo.mezzanineH ?? 2.6

  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
  renderer.toneMapping = THREE.ACESFilmicToneMapping
  renderer.toneMappingExposure = 1.05
  renderer.shadowMap.enabled = true
  renderer.shadowMap.type = THREE.PCFSoftShadowMap
  renderer.domElement.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;display:block;touch-action:none'
  container.prepend(renderer.domElement)

  const scene = new THREE.Scene()
  const cam = new THREE.PerspectiveCamera(38, 1, 0.1, 200)
  const ctr = new OrbitControls(cam, renderer.domElement)
  ctr.enableDamping = true
  ctr.maxPolarAngle = Math.PI * 0.47
  ctr.minDistance = 6
  ctr.maxDistance = 45
  // phones: while the model is idle a vertical swipe scrolls the page and a sideways swipe turns the house.
  // Once the user is turning it, every touch on the model belongs to the model until it has settled,
  // so a second finger or a re-grab while it is still spinning never scrolls the page.
  const coarse = window.matchMedia('(pointer: coarse)').matches
  const HOLD_MS = 1400
  let grabbed = false
  let dragging = false
  let lastMove = 0
  const setGrab = (on: boolean) => {
    if (grabbed === on) return
    grabbed = on
    renderer.domElement.style.touchAction = on ? 'none' : 'pan-y'
  }
  if (coarse) renderer.domElement.style.touchAction = 'pan-y'
  // grab only once the finger has really turned the model: a vertical swipe that the browser
  // takes for page scroll never produces a 'change', so it keeps scrolling
  ctr.addEventListener('start', () => { dragging = true })
  ctr.addEventListener('end', () => { dragging = false; if (grabbed) lastMove = performance.now() })
  ctr.addEventListener('change', () => {
    if (dragging && coarse) setGrab(true)
    if (dragging || grabbed) lastMove = performance.now()
  })
  // iOS Safari reads touch-action only when a touch begins, so also stop the scroll directly
  const onTouchMove = (e: TouchEvent) => { if (grabbed || e.touches.length > 1) e.preventDefault() }
  if (coarse) renderer.domElement.addEventListener('touchmove', onTouchMove, { passive: false })

  scene.add(new THREE.HemisphereLight(0xfff6ea, 0x3a3f46, 2.2))
  const sun = new THREE.DirectionalLight(0xfff0dc, 3.2)
  sun.position.set(-9, 18, -7)
  sun.castShadow = true
  sun.shadow.mapSize.set(2048, 2048)
  Object.assign(sun.shadow.camera, { left: -14, right: 14, top: 14, bottom: -14, near: 1, far: 50 })
  sun.shadow.bias = -0.0008
  scene.add(sun)
  const fill = new THREE.DirectionalLight(0xdfe8ff, 0.9)
  fill.position.set(10, 8, 12)
  scene.add(fill)

  const textures = new Map<FloorKind, THREE.CanvasTexture>()
  const tex = (k: FloorKind) => {
    if (!textures.has(k)) textures.set(k, makeTexture(k))
    return textures.get(k)!
  }
  const ground = new THREE.Group()
  const mezz = new THREE.Group()
  const walls = new THREE.Group()
  scene.add(ground, mezz, walls)
  const disposables: { dispose: () => void }[] = []
  const mat = (color: number, o: THREE.MeshStandardMaterialParameters = {}) => {
    const m = new THREE.MeshStandardMaterial({ color, roughness: 0.8, ...o })
    disposables.push(m)
    return m
  }
  const talls: THREE.Mesh[] = []

  function bx(x1: number, y1: number, x2: number, y2: number, y0: number, h: number, m: THREE.Material, grp: THREE.Object3D = ground, cast = true) {
    const w = Math.max(Math.abs(x2 - x1) * S, 0.01)
    const d = Math.max(Math.abs(y2 - y1) * S, 0.01)
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m)
    mesh.position.set(X((x1 + x2) / 2), y0 + h / 2, Z((y1 + y2) / 2))
    mesh.castShadow = cast
    mesh.receiveShadow = true
    grp.add(mesh)
    if (grp === ground && y0 === 0 && h >= 1.6) { mesh.userData.h = h; talls.push(mesh) }
    return mesh
  }
  function cyl(x: number, y: number, r: number, y0: number, h: number, m: THREE.Material, grp: THREE.Object3D = ground) {
    const mesh = new THREE.Mesh(new THREE.CylinderGeometry(r * S, r * S, h, 24), m)
    mesh.position.set(X(x), y0 + h / 2, Z(y))
    mesh.castShadow = true
    mesh.receiveShadow = true
    grp.add(mesh)
    return mesh
  }

  const C = {
    wood: mat(0x9c6a42, { roughness: 0.6 }), oak: mat(0xc79a68, { roughness: 0.6 }), white: mat(0xf2efe9, { roughness: 0.5 }),
    green: mat(0x7f9a7a), dark: mat(0x34363b, { roughness: 0.5 }), stone: mat(0xd8d3cb, { roughness: 0.35 }),
    sofa: mat(0xd9d2c5), grey: mat(0x8d9096), rug: mat(0xbfb3a0, { roughness: 1 }), out: mat(0xe9e4da),
    marble: mat(0xe8e4de, { roughness: 0.25 }), fire: mat(0xff9a3c, { emissive: 0xff7a1a, emissiveIntensity: 0.8 }),
  }
  const px = (m: number) => m / S

  // bed sized in metres so it reads the same on every drawing scale
  function bed(x1: number, y1: number, x2: number, y2: number, head: 'l' | 'r' | 't', grp: THREE.Object3D = ground, m: BedMats = C) {
    const ins = px(0.04)
    bx(x1, y1, x2, y2, 0, 0.3, m.wood, grp)
    bx(x1 + ins, y1 + ins, x2 - ins, y2 - ins, 0.3, 0.2, m.white, grp)
    const hb = px(0.08), duvet = px(0.62), p0 = px(0.12), p1 = px(0.45)
    if (head === 't') {
      bx(x1, y1, x2, y1 + hb, 0, 0.95, m.wood, grp)
      bx(x1 + ins, y1 + duvet, x2 - ins, y2 - ins, 0.5, 0.06, m.green, grp)
      const two = (x2 - x1) * S > 1.3
      if (two) {
        bx(x1 + px(0.1), y1 + p0, (x1 + x2) / 2 - px(0.04), y1 + p1, 0.5, 0.12, m.white, grp)
        bx((x1 + x2) / 2 + px(0.04), y1 + p0, x2 - px(0.1), y1 + p1, 0.5, 0.12, m.white, grp)
      } else bx(x1 + px(0.1), y1 + p0, x2 - px(0.1), y1 + p1, 0.5, 0.12, m.white, grp)
    } else {
      const hx = head === 'l' ? x1 : x2
      const s = head === 'l' ? 1 : -1
      const span = (a: number, b: number): [number, number] => (a < b ? [a, b] : [b, a])
      const [a1, a2] = span(hx, hx + s * hb)
      bx(a1, y1, a2, y2, 0, 0.95, m.wood, grp)
      const [d1, d2] = span(hx + s * duvet, head === 'l' ? x2 - ins : x1 + ins)
      bx(d1, y1 + ins, d2, y2 - ins, 0.5, 0.06, m.green, grp)
      const [q1, q2] = span(hx + s * p0, hx + s * p1)
      const mid = (y1 + y2) / 2
      if ((y2 - y1) * S > 1.3) {
        bx(q1, y1 + px(0.1), q2, mid - px(0.04), 0.5, 0.12, m.white, grp)
        bx(q1, mid + px(0.04), q2, y2 - px(0.1), 0.5, 0.12, m.white, grp)
      } else bx(q1, y1 + px(0.1), q2, y2 - px(0.1), 0.5, 0.12, m.white, grp)
    }
  }
  function sofa(x1: number, y1: number, x2: number, y2: number, back: 't' | 'l' | 'r' | 'b', m: THREE.Material = C.sofa) {
    bx(x1, y1, x2, y2, 0, 0.42, m)
    const t = px(0.2)
    const b = { t: [x1, y1, x2, y1 + t], l: [x1, y1, x1 + t, y2], r: [x2 - t, y1, x2, y2], b: [x1, y2 - t, x2, y2] }[back]
    bx(b[0], b[1], b[2], b[3], 0.42, 0.4, m)
  }

  // plinth + soft ground shadow
  const shadowMat = new THREE.ShadowMaterial({ opacity: 0.35 })
  disposables.push(shadowMat)
  const shadowPlane = new THREE.Mesh(new THREE.PlaneGeometry(80, 80), shadowMat)
  shadowPlane.rotation.x = -Math.PI / 2
  shadowPlane.position.y = -0.32
  shadowPlane.receiveShadow = true
  scene.add(shadowPlane)
  const plinth = mat(0x1d221f)
  geo.plinth.forEach((r) => bx(r[0], r[1], r[2], r[3], -0.3, 0.28, plinth))

  // floors
  const floors: THREE.Mesh[] = []
  const roomMats = new Map<string, THREE.MeshStandardMaterial>()
  const roomPos = new Map<string, THREE.Vector3>()
  rooms.forEach((r) => {
    const m = mat(0xffffff, { map: tex(r.floor), roughness: 0.7, emissive: 0x000000 })
    roomMats.set(r.id, m)
    r.rects.forEach((q) => {
      const w = (q[2] - q[0]) * S
      const d = (q[3] - q[1]) * S
      let mesh: THREE.Mesh
      if (r.mezzanine) mesh = bx(q[0], q[1], q[2], q[3], MZ - 0.14, 0.14, m, mezz)
      else {
        mesh = new THREE.Mesh(new THREE.PlaneGeometry(w, d), m)
        mesh.rotation.x = -Math.PI / 2
        mesh.position.set(X((q[0] + q[2]) / 2), 0.005, Z((q[1] + q[3]) / 2))
        mesh.receiveShadow = true
        ground.add(mesh)
      }
      const uv = mesh.geometry.attributes.uv
      for (let i = 0; i < uv.count; i++) uv.setXY(i, (uv.getX(i) * w) / 1.6, (uv.getY(i) * d) / 1.6)
      mesh.userData.id = r.id
      floors.push(mesh)
    })
    const q = r.rects[0]
    roomPos.set(r.id, new THREE.Vector3(X((q[0] + q[2]) / 2), r.mezzanine ? MZ + 0.9 : 0.6, Z((q[1] + q[3]) / 2)))
  })

  const kit: Kit = {
    bx, cyl, bed, sofa, C, mat, ground, mezz,
    lift: (parent, y) => { const g = new THREE.Group(); g.position.y = y; parent.add(g); return g },
    light: (x, y, h, color, intensity, distance) => {
      const l = new THREE.PointLight(color, intensity, distance)
      l.position.set(X(x), h, Z(y))
      scene.add(l)
    },
  }
  geo.furnish(kit)

  // walls
  const WM = {
    wall: mat(0xf4f1ec, { roughness: 0.9 }), cap: mat(0x2a2c31, { roughness: 0.6 }),
    glass: mat(0xa9cbd6, { transparent: true, opacity: 0.28, roughness: 0.05, metalness: 0.1 }), frame: mat(0x1f2125, { roughness: 0.4 }),
  }
  let wallMode: WallMode = 'cut'
  let level: Level = 'all'
  const seg = (s: Seg, y0: number, h: number, m: THREE.Material) => {
    const [, x1, y1, x2, y2, t] = s
    if (h <= 0.001) return
    if (y1 === y2) bx(x1, y1 - t / 2, x2, y1 + t / 2, y0, h, m, walls)
    else bx(x1 - t / 2, y1, x1 + t / 2, y2, y0, h, m, walls)
  }
  function buildWalls() {
    walls.children.slice().forEach((o) => {
      walls.remove(o)
      ;(o as THREE.Mesh).geometry?.dispose()
    })
    talls.forEach((m) => {
      const h = m.userData.h as number
      const hh = wallMode === 'cut' ? Math.min(h, 1.2) : h
      m.scale.y = hh / h
      m.position.y = hh / 2
    })
    geo.walls.forEach((s) => {
      const tall = geo.isTallWall?.((s[1] + s[3]) / 2, (s[2] + s[4]) / 2) ?? false
      const H = wallMode === 'cut' ? 1.25 : tall ? geo.tallWallH ?? geo.wallH : geo.wallH
      const len = Math.hypot(s[3] - s[1], s[4] - s[2]) * S
      if (s[0] === 'w') { seg(s, 0, H, WM.wall); seg(s, H, 0.03, WM.cap) }
      else if (s[0] === 'L') { const h = Math.min(1.1, H); seg(s, 0, h, WM.wall); seg(s, h, 0.03, WM.cap) }
      else if (s[0] === 'g' && len > 1.2) { seg(s, 0, H, WM.glass); seg(s, H, 0.03, WM.cap) }
      else if (s[0] === 'g') {
        seg(s, 0, Math.min(0.7, H), WM.wall)
        if (H > 0.7) { const top = Math.min(2.3, H); seg(s, 0.7, top - 0.7, WM.glass); if (H > 2.3) seg(s, 2.3, H - 2.3, WM.wall) }
        seg(s, H, 0.03, WM.cap)
      } else { seg(s, 0, H, WM.glass); seg(s, H, 0.04, WM.frame) }
    })
    applyFade()
  }
  function fade(grp: THREE.Object3D, o: number) {
    grp.traverse((obj) => {
      const m = obj as THREE.Mesh
      if (!m.isMesh) return
      const mt = m.material as THREE.MeshStandardMaterial
      if (mt.userData.base === undefined) { mt.userData.base = mt.opacity; mt.userData.tr = mt.transparent }
      mt.opacity = o < 1 ? Math.min(mt.userData.base, o) : mt.userData.base
      mt.transparent = o < 1 || mt.userData.tr
      mt.depthWrite = o >= 1
      mt.needsUpdate = true
    })
  }
  function applyFade() {
    const o = level === 'f2' ? 0.18 : 1
    fade(ground, o)
    fade(walls, o)
    mezz.visible = level !== 'f1'
  }

  // camera: on a portrait phone screen the house turns lengthwise and fills the frame
  const BASE = new THREE.Vector3(9, 17, 15)
  let home = BASE.clone()
  let touched = false
  let top = false
  ctr.addEventListener('start', () => { touched = true })
  ctr.target.set(0, 0, 0)
  let goal: THREE.Vector3 | null = null
  let camGoal: THREE.Vector3 | null = null
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const resize = () => {
    const w = container.clientWidth
    const h = container.clientHeight
    if (!w || !h) return
    renderer.setSize(w, h, false)
    const a = w / h
    cam.aspect = a
    cam.fov = w < 600 ? 50 : 38
    cam.updateProjectionMatrix()
    home = a < 0.9 ? new THREE.Vector3(-10, 24, 0.5) : BASE.clone().multiplyScalar(a < 1.2 ? 1.25 : 1)
    if (!touched && !top) cam.position.copy(home)
  }
  const ro = new ResizeObserver(resize)
  ro.observe(container)
  cam.position.copy(home)
  resize()
  buildWalls()

  // picking
  let selectCb: ((id: string | null) => void) | null = null
  const ray = new THREE.Raycaster()
  const pt = new THREE.Vector2()
  let down: [number, number] | null = null
  const onDown = (e: PointerEvent) => { down = [e.clientX, e.clientY] }
  const onUp = (e: PointerEvent) => {
    if (!down || Math.hypot(e.clientX - down[0], e.clientY - down[1]) > 6) return
    const b = renderer.domElement.getBoundingClientRect()
    pt.set(((e.clientX - b.left) / b.width) * 2 - 1, -((e.clientY - b.top) / b.height) * 2 + 1)
    ray.setFromCamera(pt, cam)
    const vis = floors.filter((f) => (f.parent === mezz ? level !== 'f1' : level !== 'f2'))
    const hit = ray.intersectObjects(vis, false)[0]
    selectCb?.(hit ? (hit.object.userData.id as string) : null)
  }
  renderer.domElement.addEventListener('pointerdown', onDown)
  renderer.domElement.addEventListener('pointerup', onUp)

  let frameCb: Parameters<PlanSceneApi['onFrame']>[0] | null = null
  const v = new THREE.Vector3()
  let raf = 0
  const loop = () => {
    raf = requestAnimationFrame(loop)
    const k = reduce ? 1 : 0.08
    if (goal) { ctr.target.lerp(goal, k); if (ctr.target.distanceTo(goal) < 0.01) goal = null }
    if (camGoal) { cam.position.lerp(camGoal, k); if (cam.position.distanceTo(camGoal) < 0.02) camGoal = null }
    ctr.update()
    if (grabbed && !dragging && performance.now() - lastMove > HOLD_MS) setGrab(false)
    renderer.render(scene, cam)
    if (frameCb) {
      const w = container.clientWidth
      const h = container.clientHeight
      frameCb(rooms.map((r) => {
        v.copy(roomPos.get(r.id)!).project(cam)
        const onLevel = r.mezzanine ? level !== 'f1' : level !== 'f2'
        return { id: r.id, x: ((v.x + 1) / 2) * w, y: ((1 - v.y) / 2) * h, visible: onLevel && v.z < 1 }
      }))
    }
  }
  loop()

  return {
    setLevel(l) {
      level = l
      applyFade()
      const mz = rooms.find((r) => r.mezzanine)
      if (l === 'f2' && mz) { const q = mz.rects[0]; goal = new THREE.Vector3(X((q[0] + q[2]) / 2), MZ, Z((q[1] + q[3]) / 2)) }
    },
    setWallMode(w) { wallMode = w; buildWalls() },
    setTopView(t) { top = t; camGoal = t ? new THREE.Vector3(0, 26, 0.01) : home.clone(); goal = new THREE.Vector3(0, 0, 0) },
    select(id, focus) {
      roomMats.forEach((m, rid) => m.emissive.setHex(rid === id ? 0x6b5426 : 0))
      if (id && focus) {
        const r = rooms.find((x) => x.id === id)
        const p = roomPos.get(id)
        if (r && p) goal = new THREE.Vector3(p.x, r.mezzanine ? MZ : 0, p.z)
      }
    },
    onFrame(cb) { frameCb = cb },
    onSelect(cb) { selectCb = cb },
    dispose() {
      cancelAnimationFrame(raf)
      ro.disconnect()
      renderer.domElement.removeEventListener('pointerdown', onDown)
      renderer.domElement.removeEventListener('pointerup', onUp)
      renderer.domElement.removeEventListener('touchmove', onTouchMove)
      ctr.dispose()
      scene.traverse((o) => (o as THREE.Mesh).geometry?.dispose())
      disposables.forEach((d) => d.dispose())
      textures.forEach((t) => t.dispose())
      renderer.dispose()
      renderer.domElement.remove()
    },
  }
}
