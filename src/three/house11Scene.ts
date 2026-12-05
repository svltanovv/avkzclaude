import * as THREE from 'three'
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js'
import { HOUSE11_ROOMS } from '../data/house11Rooms'
import type { Room3D } from '../data/house11Rooms'

export { HOUSE11_ROOMS }

/**
 * Interactive 3D model of house №11 (КГ Apple Village), built from the 11 BURO
 * working drawings (wall plan + furniture plan, sheets 3–6).
 *
 * All coordinates below are in pixels of the scanned drawing (sheet 3);
 * 1 px = 11.27 mm, measured against the 8800 / 5650 / 3920 mm dimension lines.
 * Window rule from the sales team: a wide window on the plan is a floor-to-ceiling
 * glazing, a narrow one has a sill at 70 cm.
 */

export type Level = 'all' | 'f1' | 'f2'
export type WallMode = 'cut' | 'full'

export interface HouseSceneApi {
  setLevel: (l: Level) => void
  setWallMode: (w: WallMode) => void
  setTopView: (top: boolean) => void
  select: (id: string | null, focus?: boolean) => void
  /** Screen positions (px) of every room's pin, recomputed each frame */
  onFrame: (cb: (pins: { id: string; x: number; y: number; visible: boolean }[]) => void) => void
  onSelect: (cb: (id: string | null) => void) => void
  dispose: () => void
}

const S = 0.01127
const CX = ((1805 - 263) * S) / 2
const CZ = ((1210 - 158) * S) / 2
const X = (p: number) => (p - 263) * S - CX
const Z = (p: number) => (p - 158) * S - CZ
const MZ = 2.6

type Seg = ['w' | 'g' | 'G' | 'L', number, number, number, number, number]

// [type, x1, y1, x2, y2, thickness]: w wall, g window, G full glazing, L low partition
const WALLS: Seg[] = [
  ['w', 263, 167, 600, 167, 18], ['g', 600, 167, 812, 167, 18], ['w', 812, 167, 1410, 167, 18],
  ['w', 272, 158, 272, 545, 18], ['g', 272, 545, 272, 597, 18], ['w', 272, 597, 272, 762, 18], ['g', 272, 762, 272, 810, 18], ['w', 272, 810, 272, 935, 18], ['g', 272, 935, 272, 990, 18], ['w', 272, 990, 272, 1103, 18], ['g', 272, 1103, 272, 1155, 18], ['w', 272, 1155, 272, 1210, 18],
  ['w', 263, 1201, 538, 1201, 18], ['w', 529, 1035, 529, 1085, 18], ['g', 529, 1085, 529, 1165, 18], ['w', 529, 1165, 529, 1210, 18],
  ['w', 520, 1042, 605, 1042, 18], ['g', 605, 1042, 655, 1042, 18], ['w', 655, 1042, 720, 1042, 18], ['w', 830, 1042, 883, 1042, 18], ['w', 874, 1033, 874, 1210, 18],
  ['w', 865, 1201, 1100, 1201, 18], ['g', 1100, 1201, 1258, 1201, 18], ['w', 1258, 1201, 1413, 1201, 18], ['g', 1413, 1201, 1572, 1201, 18], ['w', 1572, 1201, 1802, 1201, 18],
  ['w', 1793, 850, 1793, 1037, 18], ['g', 1793, 1037, 1793, 1087, 18], ['w', 1793, 1087, 1793, 1210, 18], ['w', 1490, 859, 1802, 859, 18],
  ['G', 1402, 176, 1402, 505, 8], ['w', 1395, 512, 1505, 512, 16], ['G', 1497, 520, 1497, 850, 8], ['G', 1410, 162, 1800, 162, 8], ['G', 1797, 162, 1797, 850, 8],
  ['w', 281, 333, 535, 333, 9], ['w', 535, 255, 535, 415, 9], ['w', 535, 485, 535, 515, 9], ['w', 889, 176, 889, 515, 9],
  ['w', 281, 515, 730, 515, 9], ['w', 805, 515, 970, 515, 9], ['L', 970, 515, 1140, 515, 9], ['L', 875, 520, 875, 660, 9], ['w', 707, 520, 707, 760, 9],
  ['w', 281, 852, 290, 852, 9], ['w', 365, 852, 735, 852, 9], ['w', 850, 852, 1400, 852, 9], ['w', 1470, 852, 1490, 852, 9],
  ['w', 443, 857, 443, 1074, 9], ['w', 691, 857, 691, 950, 9], ['w', 281, 1074, 520, 1074, 9], ['w', 877, 940, 877, 1033, 9],
  ['w', 877, 963, 1020, 963, 9], ['w', 1018, 963, 1018, 975, 9], ['w', 1018, 1045, 1018, 1192, 9], ['w', 1336, 857, 1336, 1192, 9],
]

function makeTexture(kind: Room3D['floor']): THREE.CanvasTexture {
  const c = document.createElement('canvas')
  c.width = c.height = 256
  const g = c.getContext('2d')!
  if (kind === 'tile') {
    g.fillStyle = '#e4ded4'
    g.fillRect(0, 0, 256, 256)
    g.strokeStyle = '#cfc7ba'
    g.lineWidth = 3
    for (let i = 0; i <= 256; i += 64) {
      g.beginPath(); g.moveTo(i, 0); g.lineTo(i, 256); g.stroke()
      g.beginPath(); g.moveTo(0, i); g.lineTo(256, i); g.stroke()
    }
  } else {
    const base = kind === 'deck' ? [150, 104, 66] : kind === 'light' ? [214, 190, 160] : [190, 145, 98]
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

export function mountHouse11(container: HTMLElement): HouseSceneApi {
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

  const TX = { wood: makeTexture('wood'), tile: makeTexture('tile'), deck: makeTexture('deck'), light: makeTexture('light') }
  const ground = new THREE.Group()
  const mezz = new THREE.Group()
  const walls = new THREE.Group()
  scene.add(ground, mezz, walls)
  const disposables: { dispose: () => void }[] = [...Object.values(TX)]
  const M = (color: number, o: THREE.MeshStandardMaterialParameters = {}) => {
    const m = new THREE.MeshStandardMaterial({ color, roughness: 0.8, ...o })
    disposables.push(m)
    return m
  }

  function bx(x1: number, y1: number, x2: number, y2: number, y0: number, h: number, mat: THREE.Material, grp: THREE.Object3D, cast = true) {
    const w = Math.max(Math.abs(x2 - x1) * S, 0.01)
    const d = Math.max(Math.abs(y2 - y1) * S, 0.01)
    const geo = new THREE.BoxGeometry(w, h, d)
    const m = new THREE.Mesh(geo, mat)
    m.position.set(X((x1 + x2) / 2), y0 + h / 2, Z((y1 + y2) / 2))
    m.castShadow = cast
    m.receiveShadow = true
    grp.add(m)
    return m
  }

  // plinth + soft ground shadow
  const shadowMat = new THREE.ShadowMaterial({ opacity: 0.35 })
  disposables.push(shadowMat)
  const shadowPlane = new THREE.Mesh(new THREE.PlaneGeometry(80, 80), shadowMat)
  shadowPlane.rotation.x = -Math.PI / 2
  shadowPlane.position.y = -0.32
  shadowPlane.receiveShadow = true
  scene.add(shadowPlane)
  const plinth = M(0x1d221f)
  ;[[255, 150, 1410, 1218], [1410, 150, 1810, 868], [1482, 850, 1810, 1218]].forEach((r) => bx(r[0], r[1], r[2], r[3], -0.3, 0.28, plinth, ground))

  // floors
  const floors: THREE.Mesh[] = []
  const roomMats = new Map<string, THREE.MeshStandardMaterial>()
  const roomPos = new Map<string, THREE.Vector3>()
  HOUSE11_ROOMS.forEach((r) => {
    const grp = r.mezzanine ? mezz : ground
    const mat = M(0xffffff, { map: TX[r.floor], roughness: 0.7, emissive: 0x000000 })
    roomMats.set(r.id, mat)
    r.rects.forEach((q) => {
      const w = (q[2] - q[0]) * S
      const d = (q[3] - q[1]) * S
      let mesh: THREE.Mesh
      if (r.mezzanine) {
        mesh = bx(q[0], q[1], q[2], q[3], MZ - 0.14, 0.14, mat, grp)
      } else {
        mesh = new THREE.Mesh(new THREE.PlaneGeometry(w, d), mat)
        mesh.rotation.x = -Math.PI / 2
        mesh.position.set(X((q[0] + q[2]) / 2), 0.005, Z((q[1] + q[3]) / 2))
        mesh.receiveShadow = true
        grp.add(mesh)
      }
      const uv = mesh.geometry.attributes.uv
      for (let i = 0; i < uv.count; i++) uv.setXY(i, (uv.getX(i) * w) / 1.6, (uv.getY(i) * d) / 1.6)
      mesh.userData.id = r.id
      floors.push(mesh)
    })
    const q = r.rects[0]
    roomPos.set(r.id, new THREE.Vector3(X((q[0] + q[2]) / 2), r.mezzanine ? MZ + 0.9 : 0.6, Z((q[1] + q[3]) / 2)))
  })

  // furniture (simplified volumes from the furniture plan, sheet 5)
  const C = {
    wood: M(0x9c6a42, { roughness: 0.6 }), oak: M(0xc79a68, { roughness: 0.6 }), white: M(0xf2efe9, { roughness: 0.5 }),
    green: M(0x7f9a7a), dark: M(0x34363b, { roughness: 0.5 }), stone: M(0xd8d3cb, { roughness: 0.35 }),
    sofa: M(0xd9d2c5), grey: M(0x8d9096), rug: M(0xbfb3a0, { roughness: 1 }), out: M(0xe9e4da),
  }
  type Mats = { wood: THREE.Material; white: THREE.Material; green: THREE.Material }
  const bed = (x1: number, y1: number, x2: number, y2: number, head: 'r' | 't', g: THREE.Object3D, m: Mats = C) => {
    bx(x1, y1, x2, y2, 0, 0.3, m.wood, g)
    bx(x1 + 4, y1 + 4, x2 - 4, y2 - 4, 0.3, 0.2, m.white, g)
    if (head === 'r') {
      bx(x2 - 8, y1, x2, y2, 0, 0.95, m.wood, g)
      bx(x1 + 4, y1 + 4, x2 - 55, y2 - 4, 0.5, 0.06, m.green, g)
      bx(x2 - 45, y1 + 10, x2 - 14, (y1 + y2) / 2 - 4, 0.5, 0.12, m.white, g)
      bx(x2 - 45, (y1 + y2) / 2 + 4, x2 - 14, y2 - 10, 0.5, 0.12, m.white, g)
    } else {
      bx(x1, y1, x2, y1 + 8, 0, 0.95, m.wood, g)
      bx(x1 + 4, y1 + 55, x2 - 4, y2 - 4, 0.5, 0.06, m.green, g)
      bx(x1 + 10, y1 + 14, x2 - 10, y1 + 44, 0.5, 0.12, m.white, g)
    }
  }
  const sofa = (x1: number, y1: number, x2: number, y2: number, back: 't' | 'l' | 'r', g: THREE.Object3D, m: THREE.Material = C.sofa) => {
    bx(x1, y1, x2, y2, 0, 0.42, m, g)
    const b = { t: [x1, y1, x2, y1 + 18], l: [x1, y1, x1 + 18, y2], r: [x2 - 18, y1, x2, y2] }[back]
    bx(b[0], b[1], b[2], b[3], 0.42, 0.4, m, g)
  }
  const G = ground
  bed(710, 255, 880, 430, 'r', G); bx(845, 226, 880, 252, 0, 0.5, C.oak, G); bx(845, 433, 880, 459, 0, 0.5, C.oak, G); bx(640, 240, 700, 445, 0, 0.02, C.rug, G, false)
  bx(1030, 176, 1362, 228, 0, 0.9, C.white, G); bx(1030, 176, 1362, 228, 0.9, 0.04, C.stone, G)
  bx(893, 240, 950, 430, 0, 0.9, C.white, G); bx(893, 240, 950, 430, 0.9, 0.04, C.stone, G)
  bx(893, 176, 1030, 228, 0, 0.9, C.white, G); bx(893, 176, 1030, 228, 0.9, 0.04, C.stone, G)
  bx(1110, 186, 1180, 218, 0.94, 0.01, C.dark, G, false); bx(900, 300, 940, 340, 0.94, 0.01, C.grey, G, false)
  bx(893, 430, 950, 505, 0, 2.1, C.dark, G); bx(1270, 176, 1320, 228, 0, 2.1, C.oak, G)
  bx(960, 600, 1200, 780, 0, 0.02, C.rug, G, false); sofa(890, 532, 1195, 598, 't', G); bx(890, 598, 952, 640, 0, 0.42, C.sofa, G)
  bx(1020, 663, 1138, 717, 0, 0.38, C.wood, G); bx(900, 815, 1285, 850, 0, 0.5, C.dark, G); bx(1045, 846, 1145, 850, 0.75, 0.6, C.dark, G)
  sofa(1530, 180, 1715, 245, 't', G, C.out); sofa(1460, 258, 1530, 440, 'l', G, C.out); bx(1577, 290, 1622, 372, 0, 0.4, C.wood, G); bx(1545, 823, 1757, 850, 0, 0.45, C.wood, G)
  bx(281, 520, 430, 570, 0.72, 0.04, C.oak, G); bx(285, 522, 295, 568, 0, 0.72, C.oak, G); bx(420, 522, 430, 568, 0, 0.72, C.oak, G); bx(345, 580, 390, 622, 0, 0.45, C.grey, G)
  bx(430, 520, 630, 568, 0, 2.2, C.white, G)
  bx(285, 345, 350, 500, 0, 0.55, C.white, G); bx(385, 365, 415, 410, 0, 0.42, C.white, G); bx(440, 340, 505, 382, 0, 0.85, C.oak, G)
  bx(281, 176, 535, 210, 0, 2.0, C.oak, G); bx(281, 298, 535, 330, 0, 2.0, C.oak, G)
  bx(395, 866, 438, 915, 0, 0.85, C.oak, G); bx(372, 945, 410, 985, 0, 0.42, C.white, G); bx(286, 1008, 438, 1070, 0, 0.55, C.white, G)
  bx(450, 862, 540, 948, 0, 0.06, C.white, G); bx(565, 875, 597, 915, 0, 0.42, C.white, G); bx(625, 860, 688, 905, 0, 0.85, C.oak, G); bx(452, 985, 500, 1028, 0, 0.85, C.white, G)
  bx(470, 1085, 520, 1130, 0, 1.3, C.grey, G)
  bx(695, 860, 736, 940, 0, 2.2, C.white, G)
  bx(880, 968, 918, 1190, 0, 2.0, C.oak, G); bx(918, 1152, 1015, 1190, 0, 2.0, C.oak, G)
  bx(1022, 965, 1052, 1190, 0, 2.2, C.white, G); sofa(1245, 975, 1320, 1165, 'r', G); bx(1130, 1000, 1230, 1140, 0, 0.02, C.rug, G, false)
  bed(1605, 872, 1785, 977, 'r', G); bed(1605, 1085, 1785, 1190, 'r', G); bx(1342, 872, 1392, 962, 0, 2.2, C.white, G); bx(1342, 1100, 1392, 1190, 0, 2.2, C.white, G)
  bx(1708, 995, 1785, 1065, 0.72, 0.04, C.oak, G); bx(1708, 995, 1718, 1065, 0, 0.72, C.oak, G); bx(1400, 1005, 1442, 1048, 0, 0.45, C.grey, G)
  for (let i = 0; i < 13; i++) {
    const y2 = 748 - i * (228 / 13)
    const y1 = y2 - 228 / 13 - 2
    bx(632, y1, 705, y2, ((i + 1) * MZ) / 13 - 0.05, 0.05, C.oak, G)
    bx(632, y1, 705, y2, 0, ((i + 1) * MZ) / 13 - 0.05, C.white, G, i % 3 === 0)
  }
  ;[[527, 507], [882, 507], [527, 858], [882, 858], [1340, 858]].forEach((p) => bx(p[0] - 11, p[1] - 11, p[0] + 11, p[1] + 11, 0, 3, C.dark, G))

  // mezzanine: own materials so fading the ground floor leaves it intact
  const MM = { wood: M(0x9c6a42), white: M(0xf2efe9), green: M(0x7f9a7a), glass: M(0xbfd8e0, { transparent: true, opacity: 0.35, roughness: 0.1 }) }
  const mb = new THREE.Group()
  mb.position.y = MZ
  mezz.add(mb)
  bed(287, 526, 392, 700, 't', mb, MM); bed(455, 526, 560, 700, 't', mb, MM); bx(405, 530, 445, 565, 0, 0.45, MM.wood, mb)
  bx(281, 744, 630, 750, MZ, 1.0, MM.glass, mezz, false); bx(627, 590, 633, 750, MZ, 1.0, MM.glass, mezz, false)
  bx(281, 744, 630, 750, MZ + 1.0, 0.04, MM.wood, mezz); bx(627, 590, 633, 750, MZ + 1.0, 0.04, MM.wood, mezz)

  // walls
  const WM = {
    wall: M(0xf4f1ec, { roughness: 0.9 }), cap: M(0x2a2c31, { roughness: 0.6 }),
    glass: M(0xa9cbd6, { transparent: true, opacity: 0.28, roughness: 0.05, metalness: 0.1 }), frame: M(0x1f2125, { roughness: 0.4 }),
  }
  let wallMode: WallMode = 'cut'
  let level: Level = 'all'
  const seg = (s: Seg, y0: number, h: number, mat: THREE.Material) => {
    const [, x1, y1, x2, y2, t] = s
    if (h <= 0.001) return
    if (y1 === y2) bx(x1, y1 - t / 2, x2, y1 + t / 2, y0, h, mat, walls)
    else bx(x1 - t / 2, y1, x1 + t / 2, y2, y0, h, mat, walls)
  }
  function buildWalls() {
    walls.children.slice().forEach((o) => {
      walls.remove(o)
      ;(o as THREE.Mesh).geometry?.dispose()
    })
    WALLS.forEach((s) => {
      const mx = (s[1] + s[3]) / 2
      const my = (s[2] + s[4]) / 2
      const tall = mx <= 712 && my >= 510 && my <= 857 // double-height children's room, ceiling up to 5 m
      const H = wallMode === 'cut' ? 1.25 : tall ? 5.0 : 3.0
      const len = Math.hypot(s[3] - s[1], s[4] - s[2]) * S
      if (s[0] === 'w') { seg(s, 0, H, WM.wall); seg(s, H, 0.03, WM.cap) }
      else if (s[0] === 'L') { const h = Math.min(1.1, H); seg(s, 0, h, WM.wall); seg(s, h, 0.03, WM.cap) }
      else if (s[0] === 'g' && len > 1.2) { seg(s, 0, H, WM.glass); seg(s, H, 0.03, WM.cap) } // wide window = floor-to-ceiling
      else if (s[0] === 'g') { // narrow window = sill at 70 cm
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

  // camera + resize
  const home = new THREE.Vector3(9, 17, 15)
  cam.position.copy(home)
  ctr.target.set(0, 0, 0)
  let goal: THREE.Vector3 | null = null
  let camGoal: THREE.Vector3 | null = null
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const resize = () => {
    const w = container.clientWidth
    const h = container.clientHeight
    renderer.setSize(w, h, false)
    cam.aspect = w / h
    cam.fov = w < 600 ? 52 : 38
    cam.updateProjectionMatrix()
  }
  const ro = new ResizeObserver(resize)
  ro.observe(container)
  resize()
  buildWalls()

  // picking
  let selectCb: ((id: string | null) => void) | null = null
  const ray = new THREE.Raycaster()
  const pt = new THREE.Vector2()
  let down: [number, number] | null = null
  const onDown = (e: PointerEvent) => { down = [e.clientX, e.clientY] }
  const onUp = (e: PointerEvent) => {
    if (!down || Math.hypot(e.clientX - down[0], e.clientY - down[1]) > 5) return
    const b = renderer.domElement.getBoundingClientRect()
    pt.set(((e.clientX - b.left) / b.width) * 2 - 1, -((e.clientY - b.top) / b.height) * 2 + 1)
    ray.setFromCamera(pt, cam)
    const vis = floors.filter((f) => {
      const inMezz = f.parent === mezz
      return inMezz ? level !== 'f1' : level !== 'f2'
    })
    const hit = ray.intersectObjects(vis, false)[0]
    selectCb?.(hit ? (hit.object.userData.id as string) : null)
  }
  renderer.domElement.addEventListener('pointerdown', onDown)
  renderer.domElement.addEventListener('pointerup', onUp)

  let frameCb: Parameters<HouseSceneApi['onFrame']>[0] | null = null
  const v = new THREE.Vector3()
  let raf = 0
  const loop = () => {
    raf = requestAnimationFrame(loop)
    const k = reduce ? 1 : 0.08
    if (goal) { ctr.target.lerp(goal, k); if (ctr.target.distanceTo(goal) < 0.01) goal = null }
    if (camGoal) { cam.position.lerp(camGoal, k); if (cam.position.distanceTo(camGoal) < 0.02) camGoal = null }
    ctr.update()
    renderer.render(scene, cam)
    if (frameCb) {
      const w = container.clientWidth
      const h = container.clientHeight
      frameCb(HOUSE11_ROOMS.map((r) => {
        v.copy(roomPos.get(r.id)!).project(cam)
        const onLevel = r.mezzanine ? level !== 'f1' : level !== 'f2'
        return { id: r.id, x: ((v.x + 1) / 2) * w, y: ((1 - v.y) / 2) * h, visible: onLevel && v.z < 1 }
      }))
    }
  }
  loop()

  const api: HouseSceneApi = {
    setLevel(l) {
      level = l
      applyFade()
      if (l === 'f2') goal = new THREE.Vector3(X(455), MZ, Z(630))
    },
    setWallMode(w) { wallMode = w; buildWalls() },
    setTopView(top) { camGoal = top ? new THREE.Vector3(0, 26, 0.01) : home.clone(); goal = new THREE.Vector3(0, 0, 0) },
    select(id, focus) {
      roomMats.forEach((m, rid) => m.emissive.setHex(rid === id ? 0x6b5426 : 0))
      if (id && focus) {
        const r = HOUSE11_ROOMS.find((x) => x.id === id)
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
      ctr.dispose()
      scene.traverse((o) => (o as THREE.Mesh).geometry?.dispose())
      disposables.forEach((d) => d.dispose())
      renderer.dispose()
      renderer.domElement.remove()
    },
  }
  return api
}
