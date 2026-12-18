import { CONCEPT_DIAGRAM_SCENES } from './concept-diagrams'

interface Props {
  diagramKey?: string
}

export default function ConceptDerivationDiagram({ diagramKey }: Props) {
  if (!diagramKey) return null
  const scene = CONCEPT_DIAGRAM_SCENES[diagramKey]
  if (!scene) return null

  return (
    <figure
      data-concept-diagram={diagramKey}
      className="my-3 rounded-lg border border-indigo-100 bg-slate-50/70 p-3"
    >
      <div className="mb-1.5 flex flex-wrap items-center gap-2">
        <span className="rounded bg-indigo-100 px-2 py-0.5 text-[11px] font-semibold text-indigo-800">
          第一性原理推证图
        </span>
        <span className="text-xs font-semibold text-slate-800">{scene.title}</span>
      </div>
      <svg
        viewBox="0 0 600 230"
        className="block h-auto w-full"
        role="img"
        aria-label={scene.title}
      >
        {scene.content}
      </svg>
      <figcaption className="mt-1.5 text-xs text-slate-600 leading-relaxed">
        {scene.caption}
      </figcaption>
    </figure>
  )
}
