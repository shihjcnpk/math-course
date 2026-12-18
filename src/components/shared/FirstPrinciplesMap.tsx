import { useState } from 'react'
import { Link } from 'react-router-dom'
import { KNOWLEDGE_THREADS } from '@/data/knowledge-threads'

const THREAD_ENTRY_LECTURE: Record<string, { id: number; label: string }> = {
  'number-expression': { id: 2, label: '从第2讲（数的扩展）开始' },
  'equation-inequality': { id: 12, label: '从第12讲（等式与方程）开始' },
  'geometry-reasoning': { id: 19, label: '从第19讲（点线角）开始' },
  'function': { id: 31, label: '从第31讲（坐标系）开始' },
  'data-statistics': { id: 36, label: '从第36讲（调查与图表）开始' },
}

export default function FirstPrinciplesMap() {
  const [activeId, setActiveId] = useState(KNOWLEDGE_THREADS[0]?.id ?? 'number-expression')
  const activeThread = KNOWLEDGE_THREADS.find((t) => t.id === activeId) ?? KNOWLEDGE_THREADS[0]
  if (!activeThread) return null

  const entry = THREAD_ENTRY_LECTURE[activeThread.id] ?? { id: 1, label: '从第1讲开始' }

  return (
    <section className="mb-8 rounded-xl border border-indigo-200 bg-gradient-to-br from-indigo-50/80 via-white to-blue-50/60 p-5 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
        <div>
          <h2 className="text-lg font-bold text-indigo-950">🧭 初中数学第一性原理：五大公理基石</h2>
          <p className="text-xs text-gray-600 mt-0.5">
            先看懂“为什么必须发明它”和“最底层的几条根基”，再点进课程，不用死记硬背一百个公式。
          </p>
        </div>
        <Link
          to="/lectures/1"
          className="text-xs font-medium px-3 py-1.5 rounded-lg bg-indigo-600 text-white hover:bg-indigo-700 transition-colors"
        >
          先看第1讲总地图 →
        </Link>
      </div>

      {/* Thread tabs */}
      <div className="flex flex-wrap gap-2 mb-4">
        {KNOWLEDGE_THREADS.map((thread) => {
          const isActive = thread.id === activeThread.id
          return (
            <button
              key={thread.id}
              type="button"
              onClick={() => setActiveId(thread.id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all ${
                isActive
                  ? 'bg-indigo-700 text-white border-indigo-700 shadow-sm'
                  : 'bg-white text-indigo-800 border-indigo-200 hover:border-indigo-400'
              }`}
            >
              {thread.name}
            </button>
          )
        })}
      </div>

      {/* Active thread card */}
      <div className="rounded-xl border border-indigo-100 bg-white p-4 space-y-3 text-sm">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <div className="rounded-lg bg-amber-50/80 border border-amber-200 p-3">
            <p className="text-xs font-bold text-amber-800 mb-1">💡 旧方法卡在哪？（为什么要发明）</p>
            <p className="text-gray-700 text-xs leading-relaxed">{activeThread.why_invented}</p>
          </div>
          <div className="rounded-lg bg-blue-50/80 border border-blue-200 p-3">
            <p className="text-xs font-bold text-blue-800 mb-1">🪨 最底层公理基石（不可再拆）</p>
            <p className="text-gray-700 text-xs leading-relaxed">{activeThread.first_principle_axiom}</p>
          </div>
        </div>

        <div className="rounded-lg bg-slate-50 border border-slate-200 p-3">
          <p className="text-xs font-bold text-slate-800 mb-1.5">🌱 从一条根基长出来的因果链</p>
          <ol className="space-y-1 text-xs text-gray-700">
            {activeThread.derivation_chain.map((step, i) => (
              <li key={i} className="leading-relaxed">{step}</li>
            ))}
          </ol>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-lg bg-emerald-50 border border-emerald-200 px-3 py-2.5">
          <p className="text-xs font-semibold text-emerald-900">
            ✨ 一句话看穿本质：{activeThread.unifying_insight}
          </p>
          <Link
            to={`/lectures/${entry.id}`}
            className="flex-shrink-0 text-xs font-semibold text-emerald-800 bg-white border border-emerald-300 px-3 py-1 rounded-md hover:bg-emerald-100 transition-colors"
          >
            {entry.label} →
          </Link>
        </div>
      </div>

      {/* Causal order tip */}
      <div className="mt-3 rounded-lg bg-white/90 border border-indigo-100 px-3 py-2 text-xs text-gray-600 flex flex-wrap items-center gap-1.5">
        <span className="font-semibold text-indigo-800">🧩 推荐因果通关路线：</span>
        <span>模块二（2—11讲）</span>
        <span>→</span>
        <span>模块三基础（12—17讲）</span>
        <span>→</span>
        <Link to="/lectures/31" className="text-indigo-700 font-medium underline hover:text-indigo-900">
          先学坐标系与一次函数（31—34讲）
        </Link>
        <span>→</span>
        <Link to="/lectures/18" className="text-indigo-700 font-medium underline hover:text-indigo-900">
          再回第18讲打通方程·不等式·函数大一统
        </Link>
        <span>→</span>
        <span>几何（19—30讲）与统计（36—38讲）</span>
      </div>
    </section>
  )
}
