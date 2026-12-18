import type { ConceptExplanation } from '@/types'
import KaTeXRenderer from '@/components/shared/KaTeXRenderer'
import MathText from '@/components/shared/MathText'
import GeometryExampleDiagram from '@/components/lecture/GeometryExampleDiagram'
import ConceptDerivationDiagram from '@/components/lecture/ConceptDerivationDiagram'

interface Props {
  concepts: ConceptExplanation[]
  lectureId: number
}

export default function ConceptSection({ concepts, lectureId }: Props) {
  if (!concepts.length) return null
  return (
    <section className="mb-8">
      <h2 className="text-lg font-semibold text-gray-800 mb-4">概念理解（第一性原理推证）</h2>
      <div className="space-y-5">
        {concepts.map((c, i) => (
          <div key={i} className="bg-white rounded-lg border border-gray-200 p-4">
            <h3 className="font-semibold text-gray-900 mb-3">
              <MathText>{c.title}</MathText>
            </h3>

            <div className="mb-3 rounded-lg border border-indigo-100 bg-indigo-50/60 p-3 text-sm space-y-1.5">
              {c.whyNeeded && (
                <p className="text-slate-800 leading-relaxed">
                  <span className="font-semibold text-orange-700">🎯 痛点起点：</span>
                  <MathText>{c.whyNeeded}</MathText>
                </p>
              )}
              <p className="text-slate-800 leading-relaxed">
                <span className="font-semibold text-indigo-800">🔍 第一性原理推证：</span>
                <MathText>{c.firstPrincipleDerivation || c.everydayAnalogy}</MathText>
              </p>
            </div>

            {c.diagramKey ? (
              <ConceptDerivationDiagram diagramKey={c.diagramKey} />
            ) : (
              <GeometryExampleDiagram
                lectureId={lectureId}
                problem={c.formalDefinition}
                context="exercise"
                diagramId={`concept-${i}`}
              />
            )}

            <div className="mt-3 p-3 bg-blue-50/70 rounded-lg border border-blue-100 text-sm">
              <p className="font-medium text-blue-800 mb-1">📐 数学定义与规则</p>
              <p className="text-gray-700 leading-relaxed">
                <MathText>{c.formalDefinition}</MathText>
              </p>
              {c.formula && c.formula.includes('$') && (
                <div className="mt-2 p-2 bg-white rounded text-center overflow-x-auto">
                  <MathText>{c.formula}</MathText>
                </div>
              )}
              {c.formula && !c.formula.includes('$') && (
                <div className="mt-2 p-2 bg-white rounded text-center overflow-x-auto">
                  <KaTeXRenderer formula={c.formula} displayMode />
                </div>
              )}
              {c.formulaGuide && (
                <div className="mt-2 rounded bg-white/90 border border-blue-200 px-3 py-2 text-xs text-slate-700 leading-relaxed">
                  <span className="font-semibold text-blue-800">🔑 符号与边界：</span>
                  <MathText>{c.formulaGuide}</MathText>
                </div>
              )}
            </div>

            {c.associationReminders.length > 0 && (
              <ul className="mt-3 space-y-1 rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-xs text-slate-700 list-disc list-inside">
                {c.associationReminders.map((r, j) => (
                  <li key={j} className="leading-relaxed">
                    <MathText>{r}</MathText>
                  </li>
                ))}
              </ul>
            )}
          </div>
        ))}
      </div>
    </section>
  )
}
