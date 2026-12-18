import { algebraScenes } from './algebraScenes'
import type { ConceptScene } from './DiagramPrimitives'
import { numberScenes } from './numberScenes'
import { systemAndGeoScenes } from './systemAndGeoScenes'

export const CONCEPT_DIAGRAM_SCENES: Record<string, ConceptScene> = {
  ...numberScenes,
  ...algebraScenes,
  ...systemAndGeoScenes,
}

export const CONCEPT_DIAGRAM_KEYS = Object.keys(CONCEPT_DIAGRAM_SCENES)
