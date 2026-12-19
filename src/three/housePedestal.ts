// 3D-дом Apple Village на пьедестале. Размеры в метрах.
// План (стены, окна, двери): обмерный план «11 BURO», дом 23. Высоты и отделка: по видео с дрона.
// Оси: x — вдоль фасада от улицы к забору, z — вглубь дома (0 — фасад с террасой), y — вверх.
import * as THREE from 'three'
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js'
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js'

const SIZE = {
  W: 11.99, D: 17.47,
  ridgeX: 8.05, ridgeY: 5.44,     // конёк
  slopeL: 0.23, slopeR: 0.39,     // уклоны скатов
  roofT: 0.42,                    // карниз
  overL: 1.05, overR: 0.95, overF: 1.0, overB: 0.6,
  blockW: 4.12,                   // глухая часть фасада
  deckY: 0.36, plinth: 0.55,
  glassL: -3.4, glassR: -4.4, stub: [7.92, 8.11],   // два уступа витража
  doorH: 2.7, beamH: 3.2,         // верх раздвижных дверей, верх ригеля
  porch: { z0: -10.6, z1: -14.42, depth: 1.8, floor: 0.42, top: 2.75 }
}
const COLOR = { wall: '#674838', wall2: '#5f4234', trim: 0x1d2125, deck: '#4b4e4c', roof: '#33383c', gold: 0xd2a85c }

type V2 = [number, number]
type V3 = [number, number, number]
type Draw = (g: CanvasRenderingContext2D, w: number, h: number) => void

export interface HousePedestalOptions {
  /** slow swing around the facade; off under prefers-reduced-motion */
  autoplay?: boolean
  /** the text on the rim of the pedestal */
  lettering?: string
  /** camera angle at the start, radians (0 = straight at the terrace) */
  startAngle?: number
  /** half of the height that must fit into the frame, metres */
  fitHeight?: number
  /** height of the point the camera looks at, metres */
  targetY?: number
  /** called once, after the first drawn frame (then the poster can be hidden) */
  onReady?: () => void
}

export interface HousePedestalApi {
  dispose: () => void
}

/** throws when WebGL is unavailable */
export function mountHousePedestal(el: HTMLElement, opts: HousePedestalOptions = {}): HousePedestalApi {
  const o = { autoplay: true, lettering: 'APPLE VILLAGE', startAngle: -0.3, fitHeight: 8, targetY: 0.75, ...opts }
  const S = SIZE, { W, D } = S
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 2))
  renderer.toneMapping = THREE.ACESFilmicToneMapping
  renderer.toneMappingExposure = 0.98
  renderer.shadowMap.enabled = true
  renderer.shadowMap.type = THREE.PCFShadowMap
  el.appendChild(renderer.domElement)
  renderer.domElement.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;cursor:grab'
  if (getComputedStyle(el).position === 'static') el.style.position = 'relative'

  const scene = new THREE.Scene()
  const pm = new THREE.PMREMGenerator(renderer)
  scene.environment = pm.fromScene(new RoomEnvironment(), 0.04).texture
  scene.environmentIntensity = 0.5
  const house = new THREE.Group(); house.position.set(-W / 2, 0, D / 2 - 0.225)
  const root = new THREE.Group(); root.add(house); scene.add(root)

  // ---------- процедурные текстуры
  let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647
  const tex = (w: number, h: number, draw: Draw, meters?: V2) => {
    const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d')!, w, h)
    const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace
    t.anisotropy = 8; if (meters) t.repeat.set(1 / meters[0], 1 / meters[1]); return t
  }
  const shade = (hex: string, k: number) => '#' + new THREE.Color(hex).multiplyScalar(k).getHexString()
  const boards = (hex: string, n: number, vertical: boolean): Draw => (g, w, h) => {
    const s = (vertical ? w : h) / n
    for (let i = 0; i < n; i++) {
      g.fillStyle = shade(hex, 0.9 + rnd() * 0.2)
      if (vertical) g.fillRect(i * s, 0, s + 1, h); else g.fillRect(0, i * s, w, s + 1)
      for (let k = 0; k < 26; k++) {
        g.fillStyle = `rgba(${rnd() < 0.5 ? '0,0,0' : '255,225,200'},${0.02 + rnd() * 0.035})`
        const p = i * s + rnd() * s, q = rnd() * (vertical ? h : w), L = (0.2 + rnd() * 0.6) * h
        if (vertical) g.fillRect(p, q, 1.5, L); else g.fillRect(q, p, L, 1.5)
      }
      g.fillStyle = 'rgba(12,8,6,.82)'; const e = s * 0.075
      if (vertical) g.fillRect(i * s, 0, e, h); else g.fillRect(0, i * s, w, e)
      g.fillStyle = 'rgba(255,230,205,.13)'
      if (vertical) g.fillRect(i * s + e, 0, e * 0.7, h); else g.fillRect(0, i * s + e, w, e * 0.7)
    }
  }
  const shingles: Draw = (g, w, h) => {
    const rows = 8, rh = h / rows, cols = 10, cw = w / cols
    for (let r = 0; r < rows; r++) for (let c = -1; c <= cols; c++) {
      const x = c * cw + (r % 2 ? cw / 2 : 0)
      g.fillStyle = shade(COLOR.roof, 0.75 + rnd() * 0.6); g.fillRect(x, r * rh, cw - 1.5, rh)
      g.fillStyle = 'rgba(0,0,0,.5)'; g.fillRect(x, r * rh + rh - 3, cw, 3)
    }
  }
  const grass: Draw = (g, w, h) => {
    g.fillStyle = '#34491f'; g.fillRect(0, 0, w, h)
    for (let i = 0; i < 16000; i++) { g.fillStyle = `hsla(${84 + rnd() * 28},${32 + rnd() * 22}%,${11 + rnd() * 19}%,.55)`; g.fillRect(rnd() * w, rnd() * h, 1.6, 4 + rnd() * 3); }
  }
  const paving: Draw = (g, w, h) => { // брусчатка 20×30 вразбежку: тёплый серый, вкрапления графита и светлой
    const n = 12, s = h / n, m = 8, L = w / m; g.fillStyle = '#2f2d29'; g.fillRect(0, 0, w, h)
    for (let y = 0; y < n; y++) for (let x = 0; x < m; x++) {
      const q = rnd(), c = shade(q < 0.13 ? '#474542' : q < 0.3 ? '#9c9486' : q < 0.62 ? '#7d766b' : '#8b8375', 0.62 + rnd() * 0.14), X = x * L + (y % 2 ? L / 2 : 0)
      g.fillStyle = c; for (const k of [X, X - w]) g.fillRect(k + 2, y * s + 2, L - 4, s - 4)
    }
  }
  const drape: Draw = (g, w, h) => { // кремовая штора
    g.fillStyle = '#e8d9b4'; g.fillRect(0, 0, w, h)
    for (let i = 0; i < 46; i++) { g.fillStyle = `rgba(${rnd() < 0.6 ? '92,70,34' : '255,248,224'},${0.1 + rnd() * 0.24})`; g.fillRect(rnd() * w, 0, 2 + rnd() * 9, h); }
    const v = g.createLinearGradient(0, 0, 0, h); v.addColorStop(0, 'rgba(40,24,8,.35)'); v.addColorStop(0.25, 'rgba(0,0,0,0)'); v.addColorStop(1, 'rgba(30,18,6,.6)'); g.fillStyle = v; g.fillRect(0, 0, w, h)
  }
  const curtain: Draw = (g, w, h) => { // тёплый свет за шторой
    const v = g.createLinearGradient(0, 0, 0, h); v.addColorStop(0, '#ffd9a0'); v.addColorStop(0.45, '#c98a48'); v.addColorStop(1, '#4a2c14'); g.fillStyle = v; g.fillRect(0, 0, w, h)
    for (let i = 0; i < 22; i++) { g.fillStyle = `rgba(30,14,4,${0.08 + rnd() * 0.22})`; g.fillRect(i * w / 22, 0, w / 22 * (0.3 + rnd() * 0.5), h); }
    g.fillStyle = 'rgba(8,6,5,.75)'; g.fillRect(w * 0.36, 0, w * 0.28, h)
  }
  const std = (p: THREE.MeshStandardMaterialParameters) => new THREE.MeshStandardMaterial({ roughness: 0.75, metalness: 0, ...p })
  const M = {
    wall: std({ map: tex(1024, 512, boards(COLOR.wall, 8, true), [1.2, 2.4]), roughness: 0.68 }),
    post: std({ map: tex(512, 512, boards(COLOR.wall2, 3, true), [0.5, 2.4]), roughness: 0.68 }),
    deck: std({ map: tex(1024, 512, boards(COLOR.deck, 8, false), [2.4, 1.12]), roughness: 0.6 }),
    roof: std({ map: tex(1024, 1024, shingles, [3, 2.4]), roughness: 0.9 }),
    trim: std({ color: COLOR.trim, roughness: 0.5, metalness: 0.25 }),
    plinth: std({ color: 0x262a30, roughness: 0.55 }),
    soffit: std({ color: 0x2e3135, roughness: 0.8 }),
    frame: std({ color: 0x14171a, roughness: 0.4, metalness: 0.4 }),
    glass: std({ color: 0x8fa6b5, roughness: 0.04, metalness: 0.85, transparent: true, opacity: 0.24, depthWrite: false, envMapIntensity: 1.6 }),
    pane: std({ color: 0x4a3622, roughness: 0.08, metalness: 0.5, emissive: 0xffffff, emissiveMap: tex(128, 256, curtain), emissiveIntensity: 0.62, envMapIntensity: 1.4 }),
    drape: std({ color: 0x4d4636, roughness: 0.1, metalness: 0.35, emissive: 0xffffff, emissiveMap: tex(256, 256, drape), emissiveIntensity: 0.42, envMapIntensity: 1.2 }),
    door: std({ color: 0x4a5053, roughness: 0.45, metalness: 0.35 }),
    cap: std({ color: 0x4b4d4c, roughness: 0.85 }),
    plaster: std({ color: 0xe6d8c4, roughness: 0.95 }),
    floorIn: std({ map: tex(512, 512, boards('#a98259', 6, false), [2, 1.2]), roughness: 0.5 }),
    sofa: std({ color: 0x59655f, roughness: 0.95 }),
    wood: std({ color: 0x8a6242, roughness: 0.6 }),
    led: std({ color: 0xffffff, emissive: 0xffd9a0, emissiveIntensity: 4 }),
    lamp: std({ color: 0xffffff, emissive: 0xffc98a, emissiveIntensity: 3.2 }),
    grass: std({ map: tex(512, 512, grass, [2.6, 2.6]), roughness: 1 }),
    paving: std({ map: tex(1024, 1024, paving, [2.4, 2.4]), roughness: 0.9 }),
    stone: std({ color: 0x14201d, roughness: 0.6, metalness: 0.05 }),
    gold: std({ color: COLOR.gold, roughness: 0.26, metalness: 1, envMapIntensity: 1.7 }),
    thuja: std({ color: 0xffffff, vertexColors: true, roughness: 1 })
  }

  // ---------- помощники
  const planarUV = (src: THREE.BufferGeometry) => { // текстура в метрах по любой грани
    const g = src.index ? src.toNonIndexed() : src; g.computeVertexNormals()
    const p = g.attributes.position, n = g.attributes.normal, uv = new Float32Array(p.count * 2)
    for (let i = 0; i < p.count; i++) {
      const ax = Math.abs(n.getX(i)), ay = Math.abs(n.getY(i)), az = Math.abs(n.getZ(i))
      const a = ay > 0.7 ? [p.getX(i), p.getZ(i)] : ax > az ? [p.getZ(i), p.getY(i)] : [p.getX(i), p.getY(i)]
      uv[i * 2] = a[0]; uv[i * 2 + 1] = a[1]
    }
    g.setAttribute('uv', new THREE.BufferAttribute(uv, 2)); return g
  }
  const add = (g: THREE.BufferGeometry, m: THREE.Material, parent: THREE.Object3D = house, cast = true) => {
    const x = new THREE.Mesh(g, m); x.castShadow = cast; x.receiveShadow = true; parent.add(x); return x
  }
  const box = (x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, m: THREE.Material, cast = true) => {
    const g = new THREE.BoxGeometry(Math.abs(x1 - x0), Math.abs(y1 - y0), Math.abs(z1 - z0))
    g.translate((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2); return add(planarUV(g), m, house, cast)
  }
  const prism = (pts: V2[], z0: number, z1: number, m: THREE.Material, cast = true) => { // профиль в плоскости фасада, вытянутый вглубь
    const s = new THREE.Shape(pts.map((p) => new THREE.Vector2(p[0], p[1])))
    const g = new THREE.ExtrudeGeometry(s, { depth: Math.abs(z1 - z0), bevelEnabled: false })
    g.translate(0, 0, Math.min(z0, z1)); return add(planarUV(g), m, house, cast)
  }
  const top = (x: number) => S.ridgeY - (x < S.ridgeX ? (S.ridgeX - x) * S.slopeL : (x - S.ridgeX) * S.slopeR)
  const under = (x: number) => top(x) - S.roofT
  const gable = (x0: number, x1: number, y0: number, lift = 0.04) => { // участок стены под скатом
    const a: V2[] = [[x0, y0], [x1, y0], [x1, under(x1) + lift]]
    if (x0 < S.ridgeX && x1 > S.ridgeX) a.push([S.ridgeX, under(S.ridgeX) + lift])
    a.push([x0, under(x0) + lift]); return a
  }

  // ---------- крыша
  const xl = -S.overL, xr = W + S.overR, zf = S.overF, zb = -D - S.overB
  prism([[xl, under(xl)], [S.ridgeX, under(S.ridgeX)], [xr, under(xr)], [xr, top(xr)], [S.ridgeX, top(S.ridgeX)], [xl, top(xl)]], zf, zb, M.soffit)
  for (const [a, b] of [[xl, S.ridgeX], [S.ridgeX, xr]]) {
    const t = 0.07, e = 0.06, lo = a === xl ? a - e : a, hi = b === xr ? b + e : b
    prism([[lo, top(lo)], [hi, top(hi)], [hi, top(hi) + t], [lo, top(lo) + t]], zf + e, zb - e, M.roof)
  }
  const ridge = add(new THREE.BoxGeometry(0.34, 0.06, zf - zb + 0.14), M.trim); ridge.position.set(S.ridgeX, S.ridgeY + 0.08, (zf + zb) / 2)
  for (const z of [zf + 0.03, zb - 0.03]) prism([[xl, under(xl) - 0.02], [S.ridgeX, under(S.ridgeX) - 0.02], [xr, under(xr) - 0.02], [xr, top(xr)], [S.ridgeX, top(S.ridgeX)], [xl, top(xl)]], z - 0.025, z + 0.025, M.trim)
  // водосток
  const tube = (pts: V3[], r = 0.055) => add(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map((p) => new THREE.Vector3(...p)), false, 'catmullrom', 0.08), 48, r, 10), M.trim)
  for (const [x, w] of [[xl - 0.07, -0.08], [xr + 0.07, W + 0.08]]) {
    const y = top(x < 0 ? xl : xr) - 0.1; const g = new THREE.CylinderGeometry(0.085, 0.085, zf - zb, 12); g.rotateX(Math.PI / 2); g.translate(x, y, (zf + zb) / 2); add(g, M.trim)
    const z = x < 0 ? -0.12 : -0.3; tube([[x, y, z], [x, y - 0.32, z], [w, under(Math.min(Math.max(w, 0), W)) - 0.22, z], [w, 0.12, z]])
  }

  // ---------- стены (по обмерному плану)
  const t = 0.2, B = S.blockW, P = S.plinth, Q = S.porch
  prism(gable(0, B, P), 0, -t, M.wall)                                  // глухой фасад
  box(B - t, B, P, under(B) + 0.03, -t, S.glassL, M.wall)               // щека террасы
  const street = (z0: number, z1: number, y0 = P) => box(0, t, y0, under(0) + 0.04, z0, z1, M.wall)
  street(-t, Q.z0); street(Q.z1, -D); street(Q.z0, Q.z1, Q.top)         // сторона улицы с нишей входа
  box(W - t, W, P, under(W) + 0.04, S.glassR, -D, M.wall)               // правая стена
  prism(gable(0, W, P), -D, -D + t, M.wall)                             // торец
  const pl = (a: number, b: number, c: number, d: number) => box(a, b, 0, P, c, d, M.plinth), e = 0.04
  pl(-e, B, e, -t); pl(B - t, B + e, -t, S.glassL); pl(-e, t, e, Q.z0); pl(-e, t, Q.z1, -D - e); pl(W - t, W + e, S.glassR, -D - e); pl(-e, W + e, -D + t, -D - e)
  for (let i = 1; i < 5; i++) box(B * i / 5 - 0.007, B * i / 5 + 0.007, 0, P, e, e + 0.003, M.frame, false)
  for (let z = -0.9; z > -D; z -= 0.9) if (z > Q.z0 || z < Q.z1) box(-e - 0.003, -e, 0, P, z - 0.007, z + 0.007, M.frame, false)

  // ---------- терраса: графитовый настил, две ступени, низкий парапет
  const deck0 = -0.38
  box(B, W - 0.02, 0, S.deckY - 0.05, deck0 - 0.04, S.glassR - 0.2, M.plinth)
  box(B, W - 0.02, S.deckY - 0.05, S.deckY, deck0, S.glassR, M.deck)
  box(B, W - 0.3, 0, 0.15, -0.02, deck0, M.plinth); box(B, W - 0.3, 0.15, 0.19, 0.0, deck0, M.deck)
  const post = (x: number, z: number, w: number) => { box(x - w / 2, x + w / 2, P - 0.02, under(x) + 0.12, z - w / 2, z + w / 2, M.post); box(x - w / 2 - 0.06, x + w / 2 + 0.06, 0, P, z - w / 2 - 0.06, z + w / 2 + 0.06, M.plinth); }
  post(S.ridgeX, -0.27, 0.46); post(W - 0.27, -0.27, 0.46)
  box(S.stub[0], S.stub[1], S.deckY, under(8) + 0.05, S.glassL + 0.04, S.glassR, M.post)
  box(W - 0.3, W, 0, 0.6, -0.5, S.glassR, M.plinth); box(W - 0.34, W + 0.04, 0.6, 0.67, -0.5, S.glassR, M.cap)

  // ---------- витраж террасы: 4 + 4 створки, ригель, треугольные фрамуги
  const glazing = (x0: number, x1: number, z: number, n: number) => {
    for (let i = 0; i <= n; i++) { const x = x0 + (x1 - x0) * i / n, w = i % n ? 0.032 : 0.06; box(x - w, x + w, S.deckY, under(x) + 0.02, z - 0.05, z + 0.05, M.frame); }
    box(x0, x1, S.deckY, S.deckY + 0.08, z - 0.05, z + 0.05, M.frame); box(x0, x1, S.doorH, S.beamH, z - 0.1, z + 0.1, M.trim)
    prism([[x0, under(x0) - 0.07], [x1, under(x1) - 0.07], [x1, under(x1) + 0.02], [x0, under(x0) + 0.02]], z - 0.04, z + 0.04, M.frame)
    const g = prism(gable(x0, x1, S.deckY), z - 0.006, z + 0.006, M.glass, false); g.receiveShadow = false; g.renderOrder = 2
  }
  glazing(B, S.stub[0], S.glassL, 4); glazing(S.stub[1], W - t, S.glassR, 4)

  // ---------- интерьер за стеклом (условный: перегородок в плане нет)
  const zr = -9.6, f = S.deckY, xb = W - t
  box(B, xb, f, f + 0.012, S.glassL, zr, M.floorIn, false)
  prism(gable(B, xb, f), zr, zr - 0.1, M.plaster, false)
  box(B - 0.1, B + 0.02, f, under(B), S.glassL - 0.06, zr, M.plaster, false)
  box(xb - 0.02, xb, f, under(xb), S.glassR - 0.06, zr, M.plaster, false)
  prism([[B, under(B) - 0.03], [S.ridgeX, under(S.ridgeX) - 0.03], [xb, under(xb) - 0.03], [xb, under(xb) - 0.01], [S.ridgeX, under(S.ridgeX) - 0.01], [B, under(B) - 0.01]], S.glassR - 0.08, zr, M.plaster, false)
  box(8.7, 11.1, f, f + 0.42, -6.6, -7.5, M.sofa, false); box(8.7, 11.1, f, f + 0.85, -7.35, -7.6, M.sofa, false)
  box(9.4, 10.4, f, f + 0.3, -5.6, -6.0, M.wood, false)
  box(4.6, 7.4, f, f + 0.92, zr + 0.6, zr, M.wood, false); box(5.0, 6.9, f, f + 0.9, -6.6, -7.2, M.trim, false)
  const cur = (x0: number, x1: number, z: number) => { for (let x = x0; x < x1; x += 0.11) { const c = new THREE.CylinderGeometry(0.06, 0.06, S.doorH - f, 8); c.translate(x, (S.doorH + f) / 2, z); add(c, M.plaster, house, false); } }
  cur(B + 0.12, B + 0.7, S.glassL - 0.25); cur(7.2, 7.8, S.glassL - 0.25); cur(8.25, 8.7, S.glassR - 0.25); cur(11.1, 11.65, S.glassR - 0.25)
  for (const x of [5.3, 5.95, 6.6]) { const q = add(new THREE.SphereGeometry(0.11, 16, 12), M.lamp, house, false); q.position.set(x, 2.35, -6.9); box(x - 0.008, x + 0.008, 2.4, under(x), -6.892, -6.908, M.frame, false); }

  // ---------- окна и двери: проём w×h, снаружи тёмный наличник
  const opening = (w: number, h: number, kind: 'small' | 'big' | 'door' = 'small') => {
    const g = new THREE.Group(), b = (sx: number, sy: number, sz: number, x: number, y: number, z: number, m: THREE.Material) => { const q = add(new THREE.BoxGeometry(sx, sy, sz), m, g, false); q.position.set(x, y, z); return q; }
    const k = 0.13 // ширина наличника
    if (kind !== 'door') for (const y of [-k / 2, h + k / 2]) b(w + 2 * k, k, 0.12, 0, y, 0.03, M.trim)
    else b(w + 2 * k, k, 0.12, 0, h + k / 2, 0.03, M.trim)
    for (const x of [-1, 1]) b(k, h, 0.12, x * (w + k) / 2, h / 2, 0.03, M.trim)
    if (kind === 'door') {
      b(w, h, 0.05, 0, h / 2, 0.01, M.door); b(w, 0.16, 0.012, 0, 0.1, 0.04, M.gold)
      const sp = w > 1 ? w * 0.18 : null // двустворчатая: широкая и узкая створки
      if (sp !== null) { b(0.02, h, 0.02, -sp, h / 2, 0.035, M.frame); b(0.16, 1.1, 0.02, -(w / 2 + sp) / 2, h * 0.66, 0.035, M.pane); }
      const cx = sp !== null ? (w / 2 - sp) / 2 : 0, dw = sp !== null ? w * 0.48 : w * 0.66
      b(dw, 0.75, 0.015, cx, h * 0.72, 0.04, M.trim); for (let i = 0; i < 4; i++) b(dw * (0.95 - i * 0.06), 0.1, 0.015, cx, 0.42 + i * 0.19, 0.04, M.trim)
      b(0.03, 0.26, 0.05, sp !== null ? -sp + 0.09 : w / 2 - 0.1, 1.05, 0.06, M.gold)
    } else {
      b(w, h, 0.02, 0, h / 2, 0.012, kind === 'big' ? M.drape : M.pane)
      b(w, 0.05, 0.05, 0, 0.025, 0.03, M.frame); b(w, 0.05, 0.05, 0, h - 0.025, 0.03, M.frame); for (const x of [-1, 1]) b(0.05, h, 0.05, x * (w / 2 - 0.025), h / 2, 0.03, M.frame)
      if (kind === 'big') { b(0.08, h, 0.05, w * 0.07, h / 2, 0.03, M.frame); for (let i = 1; i < 4; i++) b(w * 0.4, 0.014, 0.02, w * 0.29, h * i / 4, 0.03, M.cap); }
    }
    house.add(g); return g
  }
  const small = 1.54, y0 = 1.06                                          // узкие окна 550 мм
  opening(0.55, small).position.set(1.71, y0, 0)                         // фасад
  const onStreet = (a: number, b: number, y: number, h: number, kind: 'small' | 'big' | 'door' = 'small', x = 0) => { const g = opening(Math.abs(b - a), h, kind); g.rotation.y = -Math.PI / 2; g.position.set(x, y, (a + b) / 2); }
  onStreet(-2.66, -4.46, 0.42, 2.2, 'big'); onStreet(-6.18, -7.96, 0.42, 2.2, 'big')
  for (const x of [0.94, 2.84, 4.75, 7.28]) { const g = opening(0.55, small); g.rotation.y = Math.PI; g.position.set(x, y0, -D); }  // торец: 4 окна
  { const g = opening(2.44, 2.2, 'big'); g.rotation.y = Math.PI / 2; g.position.set(W, 0.42, -12.37); }                              // правая стена

  // ---------- ниша входа
  const d = Q.depth, fl = Q.floor
  box(d, d + t, 0, under(d), Q.z0, Q.z1, M.wall); box(t, d, 0, Q.top + 0.1, Q.z0 + t, Q.z0, M.wall); box(t, d, 0, Q.top + 0.1, Q.z1, Q.z1 - t, M.wall)
  box(0, d, Q.top, Q.top + 0.08, Q.z0, Q.z1, M.soffit); box(0.02, d, 0, fl, Q.z0, Q.z1, M.deck)
  box(-0.32, 0.02, 0, fl * 2 / 3, Q.z0 - 0.02, Q.z1 + 0.02, M.deck); box(-0.64, -0.32, 0, fl / 3, Q.z0 - 0.02, Q.z1 + 0.02, M.deck)
  onStreet(-11.0, -12.31, fl, 2.12, 'door', d); onStreet(-13.01, -13.57, 1.1, 1.36, 'small', d)
  { const g = opening(0.9, 2.1, 'door'); g.position.set(0.95, fl, Q.z1); }
  { const g = opening(0.45, 1.36); g.rotation.y = Math.PI; g.position.set(1.42, 1.1, Q.z0); }
  for (const z of [-11.5, -13.5]) { const q = add(new THREE.CylinderGeometry(0.07, 0.07, 0.02, 16), M.lamp, house, false); q.position.set(0.8, Q.top - 0.01, z); }

  // ---------- пьедестал
  const R = 13.5
  const lathe = (pts: V2[], m: THREE.Material) => add(new THREE.LatheGeometry(pts.slice().reverse().map((p) => new THREE.Vector2(p[0], p[1])), 160), m, root)
  lathe([[R, -0.02], [R + 0.28, -0.02], [R + 0.34, -0.08], [R + 0.34, -1.32], [R + 0.28, -1.38], [0, -1.38]], M.stone)
  lathe([[R + 0.34, -1.5], [R + 0.7, -1.5], [R + 0.76, -1.56], [R + 0.76, -2.0], [0, -2.0]], M.stone)
  lathe([[R - 0.02, -1.38], [R + 0.34, -1.38], [R + 0.46, -1.41], [R + 0.46, -1.47], [R + 0.34, -1.5]], M.gold)
  lathe([[R - 0.06, 0.0], [R - 0.06, 0.035], [R + 0.05, 0.035], [R + 0.05, -0.02]], M.gold)
  const disc = add(planarUV(new THREE.CylinderGeometry(R, R, 0.1, 128)), M.grass, root, false); disc.position.y = -0.05
  const pav = (x0: number, x1: number, z0: number, z1: number) => box(x0, x1, -0.03, 0.025, z0, z1, M.paving, false)
  const E = { front: 2.05, back: -D - 1.6, left: -1.45, right: W + 1.45 }  // край брусчатки вокруг дома
  pav(E.left, E.right, E.front, 0); pav(E.left, 0, 0, E.back); pav(W, E.right, 0, E.back); pav(0, W, -D, E.back); pav(-3.8, E.left, -11.7, -13.3)
  const letters = (font: string) => { // одна надпись на четверть обода; высота холста считается из длины, чтобы буквы не тянуло
    const c = document.createElement('canvas'); c.width = 4096; c.height = Math.round(4096 * 1.2 / (Math.PI * (R + 0.35) / 2)); const g = c.getContext('2d')!
    g.fillStyle = '#fff'; g.font = `500 164px ${font}`; g.textAlign = 'center'; g.textBaseline = 'middle'; if ('letterSpacing' in g) g.letterSpacing = '14px'
    g.fillText(o.lettering, 2048 + 7, c.height * 0.53)
    const x = new THREE.CanvasTexture(c); x.wrapS = THREE.RepeatWrapping; x.repeat.x = 4; x.anisotropy = 8; return x
  }
  if (o.lettering) {
    const mat = std({ color: COLOR.gold, roughness: 0.3, metalness: 0.9, transparent: true, emissive: 0xa87428, emissiveIntensity: 0.85, depthWrite: false })
    const rim = add(new THREE.CylinderGeometry(R + 0.35, R + 0.35, 1.2, 160, 1, true), mat, root, false); rim.position.y = -0.7; rim.rotation.y = -Math.PI / 4 - 0.18; rim.visible = false
    const set = (ft: string) => { mat.alphaMap = letters(ft); mat.needsUpdate = true; rim.visible = true; dirty = true; }
    ;(document.fonts?.load ? document.fonts.load('500 132px Lora', o.lettering) : Promise.resolve()).then(() => set('Lora, Georgia, serif'), () => set('Georgia, serif'))
  }

  // ---------- туи и садовые светильники
  const thuja = (x: number, z: number, h: number, fat = 0.19, hue = 0.29) => {
    const g = new THREE.ConeGeometry(1, 1, 40, 44, false), p = g.attributes.position, col = new Float32Array(p.count * 3), c = new THREE.Color()
    const ph = rnd() * 9
    for (let i = 0; i < p.count; i++) {
      const y = p.getY(i) + 0.5, a = Math.atan2(p.getZ(i), p.getX(i)), inner = Math.hypot(p.getX(i), p.getZ(i)) < 1e-4 && y < 0.5
      const n = Math.sin(a * 11 + y * 37 + ph) * Math.sin(y * 71 + a * 5 + ph * 2), m = Math.sin(a * 23 - y * 53 + ph * 3)
      const r = inner ? 0 : h * fat * Math.pow(Math.sin(Math.PI * Math.pow(Math.min(1, y * 0.94 + 0.06), 0.55)), 0.8) * (1 + 0.16 * n + 0.1 * m)
      p.setXYZ(i, Math.cos(a) * r, y * h, Math.sin(a) * r)
      c.setHSL(hue + 0.02 * m, 0.42, 0.045 + 0.035 * (n + 1) * 0.6 + 0.03 * y); col.set([c.r, c.g, c.b], i * 3)
    }
    g.setAttribute('color', new THREE.BufferAttribute(col, 3)); g.computeVertexNormals(); const q = add(g, M.thuja); q.position.set(x, 0, z)
  }
  const ball = (x: number, z: number, r: number) => { // круглый куст
    const g = new THREE.SphereGeometry(1, 36, 26), p = g.attributes.position, col = new Float32Array(p.count * 3), c = new THREE.Color(), ph = rnd() * 9
    for (let i = 0; i < p.count; i++) {
      const X = p.getX(i), Y = p.getY(i), Z = p.getZ(i), n = Math.sin(X * 17 + ph) * Math.sin(Y * 19 + ph) * Math.sin(Z * 18), k = r * (1 + 0.14 * n)
      p.setXYZ(i, X * k, Y * k * 0.92 + r * 0.8, Z * k); c.setHSL(0.27, 0.45, 0.06 + 0.035 * (n + 1)); col.set([c.r, c.g, c.b], i * 3)
    }
    g.setAttribute('color', new THREE.BufferAttribute(col, 3)); g.computeVertexNormals(); add(g, M.thuja).position.set(x, 0, z)
  }
  // улица: туи и круглые кусты через один; справа горные сосны; сзади туи
  for (const z of [0.6, -2.6, -5.8, -9.0, -15.2]) thuja(-2.3, z, 1.5 + rnd() * 0.4)
  for (const z of [-1.0, -4.2, -7.4, -16.4]) ball(-2.25, z, 0.42)
  for (const [z, h] of [[0.8, 1.6], [-1.7, 1.9], [-4.4, 1.6], [-7.4, 2.0], [-10.4, 1.7], [-13.5, 1.9], [-16.2, 1.6]]) thuja(W + 2.6, z, h, 0.36, 0.34)
  for (const [x, h] of [[2.2, 2.0], [4.4, 2.3], [6.6, 2.1], [8.8, 2.3]]) thuja(x, -D - 2.6, h)

  // ---------- садовые светильники: [x, z, поворот]; свет веером поперёк дорожки
  const lampsAt: V3[] = [
    ...[0.6, 4.0, 7.4, 10.9].map((x): V3 => [x, E.front + 0.16, 0]),
    ...[-0.2, -3.4, -6.6, -10.2, -14.4, -17.4].map((z): V3 => [E.left - 0.16, z, 1]),
    ...[-0.4, -3.05, -5.9, -8.9, -12.0, -14.9].map((z): V3 => [E.right + 0.16, z, 1]),
    ...[1.1, 3.3, 5.5, 7.7, 9.9].map((x): V3 => [x, E.back - 0.16, 0])
  ]
  let haloMat!: THREE.PointsMaterial
  {
    const w = 0.21, h = 0.66, k = 0.035, fr = new THREE.Shape([[-w / 2, 0], [w / 2, 0], [w / 2, h], [-w / 2, h]].map((q) => new THREE.Vector2(q[0], q[1])))
    fr.holes.push(new THREE.Path([[-w / 2 + k, 0.02], [w / 2 - k, 0.02], [w / 2 - k, h - k], [-w / 2 + k, h - k]].map((q) => new THREE.Vector2(q[0], q[1]))))
    const gf = new THREE.ExtrudeGeometry(fr, { depth: 0.08, bevelEnabled: false }); gf.translate(0, 0, -0.04)
    const gl = new THREE.BoxGeometry(0.028, h - 0.14, 0.086); gl.translate(-w / 2 + k + 0.012, h / 2 + 0.02, 0)
    const body = new THREE.InstancedMesh(gf, M.frame, lampsAt.length), led = new THREE.InstancedMesh(gl, M.led, lampsAt.length), m = new THREE.Matrix4()
    const halo = new Float32Array(lampsAt.length * 3)
    lampsAt.forEach(([x, z, turn], i) => { m.makeRotationY(turn ? Math.PI / 2 : 0).setPosition(x, 0, z); body.setMatrixAt(i, m); led.setMatrixAt(i, m); halo.set([x, 0.4, z], i * 3); })
    body.castShadow = true; house.add(body, led)
    const hg = new THREE.BufferGeometry(); hg.setAttribute('position', new THREE.BufferAttribute(halo, 3))
    haloMat = new THREE.PointsMaterial({ size: 1.5, map: tex(64, 64, (g) => { const q = g.createRadialGradient(32, 32, 0, 32, 32, 32); q.addColorStop(0, 'rgba(255,205,130,1)'); q.addColorStop(0.25, 'rgba(255,170,80,.35)'); q.addColorStop(1, 'rgba(255,150,60,0)'); g.fillStyle = q; g.fillRect(0, 0, 64, 64); }), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending })
    const pts = new THREE.Points(hg, haloMat); pts.renderOrder = 3; house.add(pts)
  }
  // Карта света: сколько света фонарей падает в точку участка. 21 настоящий источник телефон бы не потянул.
  const MAP = 30, N = 768, lm = new Float32Array(N * N), reach = 3.6
  for (const [x, z, turn] of lampsAt) {
    const cx = (x + house.position.x) / MAP * N + N / 2, cz = (z + house.position.z) / MAP * N + N / 2, rp = reach / MAP * N | 0
    for (let j = Math.max(0, cz - rp | 0); j < Math.min(N, cz + rp); j++) for (let i = Math.max(0, cx - rp | 0); i < Math.min(N, cx + rp); i++) {
      const dx = (i + 0.5 - cx) * MAP / N, dz = (j + 0.5 - cz) * MAP / N, d = Math.hypot(dx, dz); if (d >= reach) continue
      const ax = Math.abs(turn ? dx : dz) / (d + 1e-4), fan = THREE.MathUtils.smoothstep(ax, 0.34, 0.72), near = Math.exp(-d * d / 0.03) * 0.5
      lm[j * N + i] += (Math.max(fan, near) / (1 + (d / 0.72) ** 2)) * (1 - d / reach) ** 0.8
    }
  }
  const lmTex = new THREE.DataTexture(Uint8Array.from(lm, (v) => Math.min(255, v * 235)), N, N, THREE.RedFormat)
  lmTex.magFilter = lmTex.minFilter = THREE.LinearFilter; lmTex.needsUpdate = true
  const lampK = { value: 10 }
  for (const m of [M.grass, M.paving, M.thuja, M.wall, M.post, M.plinth, M.deck, M.cap]) m.onBeforeCompile = (sh) => {
    sh.uniforms.lampMap = { value: lmTex }; sh.uniforms.lampK = lampK
    sh.vertexShader = 'varying vec3 vLamp;\n' + sh.vertexShader.replace('#include <project_vertex>', '#include <project_vertex>\n  vLamp = (modelMatrix * vec4(transformed, 1.0)).xyz;')
    sh.fragmentShader = 'varying vec3 vLamp; uniform sampler2D lampMap; uniform float lampK;\n' + sh.fragmentShader.replace('#include <emissivemap_fragment>',
      `#include <emissivemap_fragment>
  totalEmissiveRadiance += diffuseColor.rgb * vec3(1.0, 0.60, 0.20) * texture2D(lampMap, vLamp.xz / ${MAP.toFixed(1)} + 0.5).r * lampK * exp(-max(vLamp.y - 0.15, 0.0) * 1.7);`)
  }

  // ---------- свет
  const sky = new THREE.HemisphereLight(0xc4d6e6, 0x2a2a24, 0.7); scene.add(sky)
  const key = new THREE.DirectionalLight(0xffead2, 2.5); key.position.set(-13, 16, 17); key.castShadow = true
  key.shadow.mapSize.set(2048, 2048); key.shadow.bias = -0.0004; key.shadow.normalBias = 0.03; key.shadow.radius = 5
  Object.assign(key.shadow.camera, { left: -17, right: 17, top: 15, bottom: -15, near: 2, far: 56 }); scene.add(key)
  const fill = new THREE.DirectionalLight(0x9fc0e0, 0.9); fill.position.set(14, 7, -12); scene.add(fill)
  const pt = (x: number, y: number, z: number, i: number, d: number) => { const l = new THREE.PointLight(0xffb469, i, d, 1.8); l.position.set(x, y, z); house.add(l); }
  pt(6.0, 2.6, -6.6, 26, 9); pt(9.9, 3.3, -7.0, 30, 9); pt(6.0, 3.3, -1.8, 9, 6); pt(10.1, 3.5, -2.3, 10, 6.5); pt(0.6, 2.4, -12.5, 5, 5)

  // вечерний свет
  key.intensity = 1.3; key.color.set(0xd3dcee); sky.intensity = 0.95; sky.color.set(0x8fa8cc); fill.intensity = 0.5
  scene.environmentIntensity = 0.3; M.led.emissiveIntensity = 5; haloMat.opacity = 0.8

  // ---------- камера и управление
  const cam = new THREE.PerspectiveCamera(26, 1, 1, 200), target = new THREE.Vector3(0, o.targetY, 0)
  const ctl = new OrbitControls(cam, renderer.domElement)
  ctl.target.copy(target); ctl.enablePan = false; ctl.enableZoom = false; ctl.enableDamping = true; ctl.dampingFactor = 0.07
  ctl.minPolarAngle = 1.3; ctl.maxPolarAngle = 1.46             // сильнее наклонять нельзя: дом и пьедестал не помещаются в кадр
  renderer.domElement.style.touchAction = 'pan-y'             // вертикальный свайп листает страницу
  const pol0 = () => (cam.aspect < 1 ? 1.3 : 1.39)             // на телефоне смотрим чуть сверху
  const setAngle = (az: number, pol = pol0()) => { const d = cam.userData.d || 48; cam.position.set(Math.sin(az) * Math.sin(pol) * d, Math.cos(pol) * d, Math.cos(az) * Math.sin(pol) * d).add(target); cam.lookAt(target); dirty = true; }
  let placed = false, dirty = true, vis = true, raf = 0, hold = 0, ph = 0, az0 = o.startAngle, last = 0
  const fit = () => {
    const w = el.clientWidth || 1, h = el.clientHeight || 1; renderer.setSize(w, h, false); cam.aspect = w / h
    const v = Math.tan(THREE.MathUtils.degToRad(cam.fov / 2)), d = Math.max((R + 0.95) / (v * cam.aspect), o.fitHeight / v) + 3
    const k = cam.position.clone().sub(target); cam.userData.d = d; if (placed) cam.position.copy(k.setLength(d).add(target)); else { placed = true; setAngle(az0, pol0()); }
    cam.updateProjectionMatrix(); dirty = true
  }
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches || !o.autoplay
  ctl.addEventListener('start', () => { dragging = true; hold = Infinity; renderer.domElement.style.cursor = 'grabbing'; })
  ctl.addEventListener('end', () => { dragging = false; hold = performance.now() + 2500; renderer.domElement.style.cursor = 'grab'; })
  ctl.addEventListener('change', () => { dirty = true; })
  let dragging = false, drawn = 0, ready = false
  const frame = (now: number) => {
    raf = vis ? requestAnimationFrame(frame) : 0
    if (!dragging && now - drawn < 30) return                    // сама по себе модель крутится в ~30 кадров/с: бережём батарею
    const dt = Math.min(0.05, (now - last) / 1000 || 0); last = now
    if (!still && now > hold) {
      const az = ctl.getAzimuthalAngle(); ph += dt * 0.28
      const goal = -0.18 + 0.72 * Math.sin(ph - 0.34)            // покачивание вокруг фасада
      setAngle(az + (goal - az) * Math.min(1, dt * 1.6), ctl.getPolarAngle() + (pol0() - ctl.getPolarAngle()) * Math.min(1, dt * 1.2))
    }
    ctl.update()
    if (!dirty) return
    renderer.render(scene, cam); dirty = false; drawn = now
    if (!ready) { ready = true; o.onReady?.(); }
  }
  const ro = new ResizeObserver(fit); ro.observe(el); fit()
  renderer.shadowMap.autoUpdate = false; renderer.shadowMap.needsUpdate = true
  const io = new IntersectionObserver(([e]) => { vis = e.isIntersecting; if (vis && !raf) { last = performance.now(); raf = requestAnimationFrame(frame); } })
  io.observe(el)
  return {
    dispose() {
      vis = false; cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); ctl.dispose()
      scene.traverse((x) => { (x as THREE.Mesh).geometry?.dispose(); })
      for (const m of [...Object.values(M), haloMat]) { (m as THREE.MeshStandardMaterial).map?.dispose(); m.dispose(); }
      lmTex.dispose(); scene.environment?.dispose(); pm.dispose(); renderer.dispose(); renderer.domElement.remove()
    },
  }
}
