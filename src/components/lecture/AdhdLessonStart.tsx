import { Link } from 'react-router-dom'
import { getLectureMeta } from '@/data/lectures'
import { getNodeById } from '@/data/knowledge-nodes'
import type { KnowledgeThreadDefinition, LectureMeta, ResolvedLessonSupport } from '@/types'
import ConceptTag from '@/components/shared/ConceptTag'
import MathText from '@/components/shared/MathText'

interface Props {
  support: ResolvedLessonSupport
  threads: KnowledgeThreadDefinition[]
  meta: LectureMeta
}

export default function AdhdLessonStart({ support, threads, meta }: Props) {
  return (
    <section className="mb-6" aria-labelledby="lesson-start-title">
      <div className="rounded-xl border border-indigo-200 bg-indigo-50/70 p-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 id="lesson-start-title" className="text-base font-semibold text-indigo-950">
            体系定位与核心任务
          </h2>
          <div className="flex flex-wrap items-center gap-1.5 text-xs text-indigo-700">
            <span className="font-semibold text-indigo-900">所属知识主线：</span>
            {threads.map((thread) => (
              <span
                key={thread.id}
                className="rounded-full bg-indigo-700 px-2 py-0.5 font-medium text-white"
              >
                {thread.name}
              </span>
            ))}
            <span className="rounded-full bg-white px-2 py-0.5 text-slate-600">
              {support.textbook_chapters.join('；')}
            </span>
          </div>
        </div>

        <dl className="mt-3 grid grid-cols-1 gap-2.5 text-sm md:grid-cols-2">
          <div className="rounded-lg bg-white/90 px-3 py-2 border border-indigo-100">
            <dt className="text-xs font-semibold text-indigo-800">本节核心问题</dt>
            <dd className="mt-0.5 text-slate-900">
              <MathText>{support.core_question}</MathText>
            </dd>
          </div>
          <div className="rounded-lg bg-white/90 px-3 py-2 border border-rose-100">
            <dt className="text-xs font-semibold text-rose-700">容易混淆或误用</dt>
            <dd className="mt-0.5 text-slate-700">
              <MathText>{support.attention_anchor.common_trap}</MathText>
            </dd>
          </div>
        </dl>

        <p className="mt-2.5 rounded-lg bg-white px-3 py-2 text-sm text-indigo-950 border border-indigo-100">
          <span className="font-semibold">本节只解决一个关键问题：</span>
          <MathText>{support.start.one_task}</MathText>
        </p>

        <div className="mt-3 grid grid-cols-1 gap-2 rounded-lg bg-white/90 p-3 text-xs border border-indigo-100 md:grid-cols-3">
          <div>
            <span className="font-semibold text-amber-700">前置铺垫：</span>
            {meta.prerequisiteLectureIds.length > 0 ? (
              <span className="inline-flex flex-wrap gap-x-2 gap-y-1">
                {meta.prerequisiteLectureIds.map((pid) => {
                  const pl = getLectureMeta(pid)
                  return pl ? (
                    <Link
                      key={pid}
                      to={`/lectures/${pid}`}
                      className="text-slate-600 hover:text-primary-600 underline decoration-slate-300"
                    >
                      第{pid}讲·{pl.title}
                    </Link>
                  ) : null
                })}
              </span>
            ) : (
              <span className="text-slate-400">知识链起点</span>
            )}
          </div>
          <div>
            <span className="font-semibold text-blue-700">本讲节点：</span>
            <span className="inline-flex flex-wrap gap-1 align-middle">
              {meta.conceptIds.map((cid) =>
                getNodeById(cid) ? <ConceptTag key={cid} conceptId={cid} /> : null
              )}
            </span>
          </div>
          <div>
            <span className="font-semibold text-emerald-700">后续生长：</span>
            {meta.followupLectureIds.length > 0 ? (
              <span className="inline-flex flex-wrap gap-x-2 gap-y-1">
                {meta.followupLectureIds.map((fid) => {
                  const fl = getLectureMeta(fid)
                  return fl ? (
                    <Link
                      key={fid}
                      to={`/lectures/${fid}`}
                      className="text-slate-600 hover:text-primary-600 underline decoration-slate-300"
                    >
                      第{fid}讲·{fl.title}
                    </Link>
                  ) : null
                })}
              </span>
            ) : (
              <span className="text-slate-400">本链综合终点</span>
            )}
          </div>
        </div>

        <details className="mt-2.5 rounded-lg border border-emerald-200 bg-emerald-50/70 px-3 py-2 text-xs">
          <summary className="cursor-pointer font-medium text-emerald-900">
            课前1分钟热身：<MathText>{support.start.warmup_question}</MathText>
          </summary>
          <p className="mt-1.5 text-emerald-800">
            答案：<MathText>{support.start.warmup_answer}</MathText>
          </p>
        </details>
      </div>
    </section>
  )
}
