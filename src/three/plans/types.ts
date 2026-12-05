import type * as THREE from 'three'
import type { Rect } from '../../data/plans3d'

/** [type, x1, y1, x2, y2, thickness] in drawing px. w wall · g window · G full glazing · L low partition */
export type Seg = ['w' | 'g' | 'G' | 'L', number, number, number, number, number]

export type MatName = 'wood' | 'oak' | 'white' | 'green' | 'dark' | 'stone' | 'sofa' | 'grey' | 'rug' | 'out' | 'marble' | 'fire'
export interface BedMats { wood: THREE.Material; white: THREE.Material; green: THREE.Material }

/** Drawing helpers handed to each plan's furnish(); all coordinates in drawing px, heights in metres */
export interface Kit {
  bx: (x1: number, y1: number, x2: number, y2: number, y0: number, h: number, mat: THREE.Material, grp?: THREE.Object3D, cast?: boolean) => THREE.Mesh
  cyl: (x: number, y: number, r: number, y0: number, h: number, mat: THREE.Material, grp?: THREE.Object3D) => THREE.Mesh
  bed: (x1: number, y1: number, x2: number, y2: number, head: 'l' | 'r' | 't', grp?: THREE.Object3D, mats?: BedMats) => void
  sofa: (x1: number, y1: number, x2: number, y2: number, back: 't' | 'l' | 'r' | 'b', mat?: THREE.Material) => void
  C: Record<MatName, THREE.MeshStandardMaterial>
  mat: (color: number, o?: THREE.MeshStandardMaterialParameters) => THREE.MeshStandardMaterial
  /** A group lifted to height y inside parent (for furniture on the mezzanine) */
  lift: (parent: THREE.Object3D, y: number) => THREE.Group
  light: (x: number, y: number, h: number, color: number, intensity: number, distance: number) => void
  ground: THREE.Group
  mezz: THREE.Group
}

export interface PlanGeometry {
  /** metres per drawing px */
  scale: number
  /** outer contour of the house on the drawing: x0, y0, x1, y1 */
  bounds: Rect
  wallH: number
  /** walls that rise to tallWallH in "full walls" mode (double-height rooms) */
  isTallWall?: (mx: number, my: number) => boolean
  tallWallH?: number
  mezzanineH?: number
  plinth: Rect[]
  walls: Seg[]
  furnish: (k: Kit) => void
}
