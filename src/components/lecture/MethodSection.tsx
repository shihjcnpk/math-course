import type { CoreMethod } from '@/types'
import MathText from '@/components/shared/MathText'

interface Props {
  methods: CoreMethod[]
}

export default function MethodSection({ methods }: Props) {
  if (!methods.length) return null
  return (
    <section className="mb-8">
      <h2 className="text-lg font-semibold text-gray-800 mb-4">核心方法</h2>
      <div className="space-y-4">
        {methods.map((m, i) => (
          <div key={i} className="bg-white rounded-lg border border-gray-200 p-4">
            <h3 className="font-semibold text-gray-900 mb-2">
              <MathText>{m.name}</MathText>
            </h3>
            <p className="mb-2.5 rounded bg-indigo-50/70 px-3 py-1.5 text-xs text-indigo-900 leading-relaxed">
              <span className="font-semibold">原理依据：</span>
              <MathText>{m.derivation}</MathText>
            </p>
            <ol className="list-decimal list-inside space-y-1 text-sm text-gray-700 mb-3">
              {m.steps.map((s, j) => (
                <li key={j}>
                  <MathText>{s}</MathText>
                </li>
              ))}
            </ol>
            {m.visualExplanation && (
              <div className="p-2 bg-slate-50 rounded text-center text-xs text-slate-700 overflow-x-auto border border-slate-200">
                <MathText>{m.visualExplanation}</MathText>
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  )
}
