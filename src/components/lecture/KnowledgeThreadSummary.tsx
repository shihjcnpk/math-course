import type { KnowledgeThreadDefinition } from '@/types'

interface Props {
  threads: KnowledgeThreadDefinition[]
}

export default function KnowledgeThreadSummary({ threads }: Props) {
  if (!threads.length) return null

  return (
    <section className="mb-6 rounded-xl border border-indigo-200 bg-white p-4" aria-labelledby="thread-summary-title">
      <h2 id="thread-summary-title" className="text-lg font-semibold text-gray-900">单元知识网络结构表</h2>
      <p className="mt-1 text-sm text-gray-600">先找到本单元在数学网中的位置，再进入具体课程。</p>
      <div className="mt-4 space-y-4">
        {threads.map((thread) => (
          <article key={thread.id} className="rounded-lg border border-indigo-100 bg-indigo-50/40 p-4">
            <h3 className="font-semibold text-indigo-900">{thread.name}</h3>
            <p className="mt-1 text-sm text-gray-700">{thread.sequence.join(' → ')}</p>
            <div className="mt-3 grid grid-cols-1 gap-2.5 text-xs md:grid-cols-2">
              <div className="rounded-md bg-amber-50/90 border border-amber-200 p-2.5 text-gray-700">
                <span className="font-semibold text-amber-800 block mb-0.5">💡 为什么要发明：</span>
                {thread.why_invented}
              </div>
              <div className="rounded-md bg-blue-50/90 border border-blue-200 p-2.5 text-gray-700">
                <span className="font-semibold text-blue-800 block mb-0.5">🪨 底层公理基石：</span>
                {thread.first_principle_axiom}
              </div>
            </div>
            <p className="mt-2 rounded bg-emerald-50 border border-emerald-200 px-3 py-1.5 text-xs font-medium text-emerald-900">
              ✨ 看穿本质：{thread.unifying_insight}
            </p>
            <div className="mt-3 grid grid-cols-1 gap-3 text-xs text-gray-700 md:grid-cols-2">
              <div><span className="font-semibold text-indigo-800">教材章节：</span>第{thread.textbook_chapter_ids.join('、')}章</div>
              <div><span className="font-semibold text-indigo-800">前置：</span>{thread.prerequisites.join('；')}</div>
              <div><span className="font-semibold text-indigo-800">后续：</span>{thread.followups.join('；')}</div>
              <div><span className="font-semibold text-indigo-800">高频题型：</span>{thread.high_frequency_question_types.join('；')}</div>
              <div><span className="font-semibold text-indigo-800">高频错因：</span>{thread.high_frequency_error_types.join('；')}</div>
              <div><span className="font-semibold text-indigo-800">容易混淆：</span>{thread.confusable_topics.join('；')}</div>
            </div>
            <p className="mt-3 rounded bg-white px-3 py-2 text-sm font-medium text-indigo-900">
              本单元最重要的做题动作：{thread.key_action}
            </p>
          </article>
        ))}
      </div>
    </section>
  )
}
