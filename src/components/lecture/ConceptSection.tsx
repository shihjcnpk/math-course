import type { ConceptExplanation } from '@/types'
import KaTeXRenderer from '@/components/shared/KaTeXRenderer'
import MathText from '@/components/shared/MathText'
import GeometryExampleDiagram from '@/components/lecture/GeometryExampleDiagram'

interface Props {
  concepts: ConceptExplanation[]
  lectureId: number
}

export default function ConceptSection({ concepts, lectureId }: Props) {
  if (!concepts.length) return null
  return (
    <section className="mb-8">
      <h2 className="text-lg font-semibold text-gray-800 mb-4">概念理解</h2>
      <div className="space-y-5">
        {concepts.map((c, i) => (
          <div key={i} className="bg-white rounded-lg border border-gray-200 p-4">
            <h3 className="font-semibold text-gray-900 mb-3"><MathText>{c.title}</MathText></h3>

            {c.whyNeeded && (
              <div className="mb-3 p-3 bg-orange-50/80 rounded border border-orange-200 text-sm">
                <p className="font-semibold text-orange-800 mb-1">💡 为什么要发明它？（旧方法卡在哪了）</p>
                <p className="text-gray-700 leading-relaxed"><MathText>{c.whyNeeded}</MathText></p>
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
              <div className="p-3 bg-amber-50 rounded border border-amber-100">
                <p className="font-medium text-amber-700 mb-1">🌱 生活直觉</p>
                <p className="text-gray-700 leading-relaxed"><MathText>{c.everydayAnalogy}</MathText></p>
              </div>
              <div className="p-3 bg-indigo-50/70 rounded border border-indigo-100">
                <p className="font-medium text-indigo-800 mb-1">🔍 第一性原理推导（从底层长出来）</p>
                <p className="text-gray-700 leading-relaxed">
                  <MathText>{c.firstPrincipleDerivation || c.formalDefinition}</MathText>
                </p>
              </div>
            </div>

            <div className="mt-3 p-3 bg-blue-50 rounded border border-blue-100 text-sm">
              <p className="font-medium text-blue-700 mb-1">📐 数学表述与公式</p>
              <p className="text-gray-700 leading-relaxed"><MathText>{c.formalDefinition}</MathText></p>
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
                  <span className="font-semibold text-blue-800">🔑 符号含义与适用边界：</span>
                  <MathText>{c.formulaGuide}</MathText>
                </div>
              )}
            </div>

            <GeometryExampleDiagram
              lectureId={lectureId}
              problem={c.formalDefinition}
              context="exercise"
              diagramId={`concept-${i}`}
            />
            {c.associationReminders.length > 0 && (
              <div className="mt-3 space-y-2">
                {c.associationReminders.map((r, j) => (
                  <div
                    key={j}
                    className="rounded-md border border-primary-100 bg-primary-50 px-3 py-2 text-sm font-medium leading-relaxed text-primary-800"
                  >
                    <MathText>{r}</MathText>
                  </div>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  )
}
