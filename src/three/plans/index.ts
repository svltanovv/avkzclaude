import type { PlanId } from '../../data/plans3d'
import type { PlanGeometry } from './types'
import { house11 } from './house11'
import { hammam } from './hammam'
import { dining } from './dining'
import { hall } from './hall'

export const PLAN_GEOMETRY: Record<PlanId, PlanGeometry> = { house11, hammam, dining, hall }
