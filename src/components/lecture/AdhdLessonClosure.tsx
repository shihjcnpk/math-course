import { REVIEW_SCHEDULE } from '@/data/adhd-support'
import type { ResolvedLessonSupport } from '@/types'
import MathText from '@/components/shared/MathText'
import { useStore } from '@/store'

interface Props {
  support: ResolvedLessonSupport
  lectureId: number
}

export default function AdhdLessonClosure({ support, lectureId }: Props) {
  const savedCompletedItems = useStore((state) => state.progress.lessonCompletion[lectureId])
  const completedItems = savedCompletedItems ?? []
  const setLessonCompletionItem = useStore((state) => state.setLessonCompletionItem)
  const completedCount = support.completion_standard.filter((_, index) => completedItems[index]).length

  return (
    <section className="mb-8 space-y-3" aria-labelledby="lesson-closure-title">
      <div className="rounded-xl border border-purple-200 bg-purple-50/70 p-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 id="lesson-closure-title" className="text-base font-semibold text-purple-900">
            间隔复习任务（提取记忆，不抄答案）
          </h2>
          <span className="text-xs text-purple-800">
            变式：<MathText>{support.variant_task}</MathText>
          </span>
        </div>
        <div className="mt-2.5 grid grid-cols-2 gap-2 md:grid-cols-5">
          {support.review_schedule.map((stage) => {
            const rule = REVIEW_SCHEDULE[stage]
            return (
              <div key={stage} className="rounded-lg border border-purple-100 bg-white px-2.5 py-2">
                <p className="text-xs font-bold text-purple-700">
                  {stage} · {rule.name}
                </p>
                <p className="mt-0.5 text-[11px] text-gray-600">{rule.task}</p>
              </div>
            )
          })}
        </div>
      </div>

      <details className="rounded-xl border border-blue-200 bg-white px-4 py-2.5">
        <summary className="cursor-pointer text-sm font-semibold text-gray-800">
          本节课完成标准（已达到 {completedCount}/{support.completion_standard.length} 项）
        </summary>
        <ul className="mt-2.5 grid grid-cols-1 gap-1.5 text-xs text-gray-600 md:grid-cols-2">
          {support.completion_standard.map((item, index) => (
            <li key={item}>
              <label className="flex cursor-pointer items-start gap-2 rounded p-1 hover:bg-blue-50">
                <input
                  type="checkbox"
                  checked={Boolean(completedItems[index])}
                  onChange={(event) => setLessonCompletionItem(lectureId, index, event.target.checked)}
                  className="mt-0.5 accent-blue-600"
                />
                <span className={completedItems[index] ? 'text-gray-400 line-through' : ''}>{item}</span>
              </label>
            </li>
          ))}
        </ul>
      </details>

      <details className="rounded-xl border border-teal-200 bg-teal-50/70 px-4 py-2.5">
        <summary className="cursor-pointer text-sm font-semibold text-teal-900">
          家长陪伴提示（专注习惯：{support.parent_guidance.one_habit}）
        </summary>
        <div className="mt-2 space-y-1 text-xs text-slate-700">
          <p>
            <span className="font-medium text-red-700">不要说：</span>“{support.parent_guidance.avoid}”
          </p>
          <p>
            <span className="font-medium text-green-700">可以说：</span>“{support.parent_guidance.say}”
          </p>
        </div>
      </details>
    </section>
  )
}
