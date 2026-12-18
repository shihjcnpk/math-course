import { useState, useEffect, Suspense } from 'react'
import { useParams, Link } from 'react-router-dom'
import { getLectureMeta, getPrevLectureId, getNextLectureId } from '@/data/lectures'
import { getModuleForLecture } from '@/data/modules'
import { getNodeById } from '@/data/knowledge-nodes'
import { getAnimationById, getAnimationsForLecture } from '@/data/animation-registry'
import { getLessonSupport } from '@/data/adhd-support'
import { getKnowledgeThreadsForLecture } from '@/data/knowledge-threads'
import { hasAnimationComponent } from '@/components/animation/animation-components'
import { useStore } from '@/store'
import AnimationPlayer from '@/components/animation/AnimationPlayer'
import StatusBadge from '@/components/shared/StatusBadge'
import ConceptTag from '@/components/shared/ConceptTag'
import MathText from '@/components/shared/MathText'
import ConnectionSection from '@/components/lecture/ConnectionSection'
import ConceptSection from '@/components/lecture/ConceptSection'
import MethodSection from '@/components/lecture/MethodSection'
import ExampleSection from '@/components/lecture/ExampleSection'
import ExerciseSection from '@/components/lecture/ExerciseSection'
import ErrorAnalysisSection from '@/components/lecture/ErrorAnalysisSection'
import OralTaskSection from '@/components/lecture/OralTaskSection'
import GeometryExampleDiagram from '@/components/lecture/GeometryExampleDiagram'
import AdhdLessonStart from '@/components/lecture/AdhdLessonStart'
import AdhdLessonClosure from '@/components/lecture/AdhdLessonClosure'
import LearningPause from '@/components/lecture/LearningPause'
import type { LectureStatus, Lecture } from '@/types'

interface LectureContentState {
  lectureId: number
  content: Lecture | null
  loadError: string | null
}

function useLectureContent(lectureId: number): LectureContentState {
  const [state, setState] = useState<LectureContentState>({ lectureId, content: null, loadError: null })

  useEffect(() => {
    let cancelled = false
    const id = String(lectureId).padStart(2, '0')
    import(`@/data/lectures/lecture-${id}.ts`)
      .then((moduleOrLecture) => {
        const loaded = moduleOrLecture as unknown
        const lecture = typeof loaded === 'object' && loaded !== null && 'default' in loaded
          ? (loaded as { default?: Lecture }).default
          : loaded as Lecture
        if (!lecture || lecture.meta.id !== lectureId) {
          throw new Error(`第${lectureId}讲课程模块格式无效`)
        }
        if (!cancelled) setState({ lectureId, content: lecture, loadError: null })
      })
      .catch((error: unknown) => {
        const message = error instanceof Error ? error.message : String(error)
        console.error(`第${lectureId}讲课程内容加载失败`, error)
        if (!cancelled) setState({ lectureId, content: null, loadError: message })
      })
    return () => { cancelled = true }
  }, [lectureId])

  return state.lectureId === lectureId
    ? state
    : { lectureId, content: null, loadError: null }
}

export default function LecturePage() {
  const { lectureId } = useParams<{ lectureId: string }>()
  const id = parseInt(lectureId || '1')
  const meta = getLectureMeta(id)
  const { content, loadError } = useLectureContent(id)
  const module = meta ? getModuleForLecture(id) : null
  const lessonSupport = getLessonSupport(id)
  const knowledgeThreads = getKnowledgeThreadsForLecture(id)
  const status = useStore((s) => s.progress.lectureStatuses[id] || 'not-started')
  const markLectureStatus = useStore((s) => s.markLectureStatus)
  const setLastStudied = useStore((s) => s.setLastStudied)
  const addStudyTime = useStore((s) => s.addStudyTime)

  const [focusMode, setFocusMode] = useState(false)
  const [stageState, setStageState] = useState<{ lectureId: number; stage: 1 | 2 | 3 | 4 }>({
    lectureId: id,
    stage: 1,
  })
  const activeStage: 1 | 2 | 3 | 4 = stageState.lectureId === id ? stageState.stage : 1
  const setActiveStage = (stage: 1 | 2 | 3 | 4) => setStageState({ lectureId: id, stage })

  useEffect(() => {
    setLastStudied(id)
    const timer = window.setInterval(() => {
      if (document.visibilityState === 'visible') addStudyTime(1)
    }, 60_000)
    return () => window.clearInterval(timer)
  }, [id, setLastStudied, addStudyTime])

  if (!meta) {
    return <div className="text-center py-12 text-gray-500">课程未找到</div>
  }
  const displayMeta = content?.meta ?? meta

  const prevId = getPrevLectureId(id)
  const nextId = getNextLectureId(id)
  const prevLecture = prevId ? getLectureMeta(prevId) : null
  const nextLecture = nextId ? getLectureMeta(nextId) : null
  const recommendedNextLecture = displayMeta.recommendedNextLectureId
    ? getLectureMeta(displayMeta.recommendedNextLectureId)
    : null
  const contentAnimations = (content?.animationIds ?? [])
    .map((animationId) => getAnimationById(animationId))
    .filter((animation): animation is NonNullable<typeof animation> => Boolean(animation))
  const animations = [...getAnimationsForLecture(id), ...contentAnimations]
    .filter((animation, index, all) => all.findIndex((item) => item.id === animation.id) === index)
  const displayAnimations = animations.filter((anim) => hasAnimationComponent(anim.id))

  const stageItems: Array<{ stage: 1 | 2 | 3 | 4; label: string }> = [
    { stage: 1, label: '第1关：热身与定位' },
    { stage: 2, label: '第2关：追根溯源懂概念' },
    { stage: 3, label: '第3关：方法与例题拆解' },
    { stage: 4, label: '第4关：实战训练与开口讲' },
  ]
  const showStage = (stage: 1 | 2 | 3 | 4) => !focusMode || activeStage === stage
  const handleStageClick = (stage: 1 | 2 | 3 | 4) => {
    setActiveStage(stage)
    if (!focusMode) {
      document.getElementById(`lecture-stage-${stage}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  const handleStatusChange = (newStatus: LectureStatus) => {
    markLectureStatus(id, newStatus)
    setLastStudied(id)
  }

  return (
    <div className="max-w-4xl">
      <div className="mb-6">
        <div className="flex items-center gap-2 mb-2">
          {module && (
            <Link to={`/modules/${module.id}`} className="text-xs px-2 py-0.5 rounded-full bg-primary-50 text-primary-700 font-medium">
              {module.subtitle}：{module.title}
            </Link>
          )}
          <StatusBadge status={status} size="md" />
        </div>
        <h1 className="text-2xl font-bold text-gray-900">
          第{id}讲：{displayMeta.title}
        </h1>
        <p className="text-gray-500 mt-1 text-lg leading-relaxed"><MathText>{displayMeta.oneLineMainIdea}</MathText></p>
      </div>

      <div className="flex flex-wrap gap-2 mb-6">
        {(['not-started', 'in-progress', 'needs-review', 'error-prone', 'mastered'] as LectureStatus[]).map((s) => (
          <button
            key={s}
            onClick={() => handleStatusChange(s)}
            className={`text-sm px-3 py-1 rounded-full border transition-colors ${
              status === s
                ? 'border-primary-400 bg-primary-50 text-primary-700'
                : 'border-gray-200 text-gray-500 hover:border-gray-300'
            }`}
          >
            <StatusBadge status={s} size="sm" />
          </button>
        ))}
      </div>

      {/* 4-stage navigation bar + optional single-stage focus mode */}
      <div className="mb-6 rounded-xl border border-slate-200 bg-white p-3 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap gap-1.5">
            {stageItems.map((item) => {
              const active = activeStage === item.stage
              return (
                <button
                  key={item.stage}
                  type="button"
                  onClick={() => handleStageClick(item.stage)}
                  className={`px-2.5 py-1 rounded-lg text-xs font-medium border transition-colors ${
                    active
                      ? 'border-indigo-500 bg-indigo-50 text-indigo-800'
                      : 'border-gray-200 bg-gray-50 text-gray-600 hover:border-indigo-300'
                  }`}
                >
                  {item.label}
                </button>
              )
            })}
          </div>
          <button
            type="button"
            onClick={() => setFocusMode((v) => !v)}
            className={`px-3 py-1 rounded-lg text-xs font-semibold border transition-colors ${
              focusMode
                ? 'border-emerald-500 bg-emerald-50 text-emerald-800'
                : 'border-indigo-200 bg-white text-indigo-700 hover:bg-indigo-50'
            }`}
          >
            {focusMode ? '切换为全文连读模式' : '切换为专注单关模式'}
          </button>
        </div>
      </div>

      {displayMeta.learningOrderNote && (
        <div className="mb-6 rounded-xl border border-sky-200 bg-sky-50 p-4 text-sm text-sky-950">
          <p className="font-semibold text-sky-900 mb-1">🧭 第一性原理学习路线提示</p>
          <p className="leading-relaxed"><MathText>{displayMeta.learningOrderNote}</MathText></p>
          {recommendedNextLecture && (
            <Link
              to={`/lectures/${recommendedNextLecture.id}`}
              className="inline-block mt-2 text-xs font-semibold text-sky-800 bg-white border border-sky-300 px-3 py-1 rounded-md hover:bg-sky-100"
            >
              推荐下一步：第{recommendedNextLecture.id}讲 {recommendedNextLecture.title} →
            </Link>
          )}
        </div>
      )}

      {showStage(1) && (
        <div id="lecture-stage-1">
          {lessonSupport && <AdhdLessonStart support={lessonSupport} threads={knowledgeThreads} />}

          <section className="mb-8 p-4 bg-white rounded-lg border border-gray-200">
            <h2 className="font-semibold text-gray-800 mb-3">讲次链路</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
              <div>
                <h3 className="font-medium text-amber-600 mb-1">前置讲次</h3>
                <ul className="space-y-1">
                  {displayMeta.prerequisiteLectureIds.map((pid) => {
                    const pl = getLectureMeta(pid)
                    return pl ? (
                      <li key={pid}>
                        <Link to={`/lectures/${pid}`} className="text-gray-600 hover:text-primary-600">
                          第{pid}讲：{pl.title}
                        </Link>
                      </li>
                    ) : null
                  })}
                  {displayMeta.prerequisiteLectureIds.length === 0 && (
                    <li className="text-gray-400">本讲是这条知识链的起点</li>
                  )}
                </ul>
              </div>
              <div>
                <h3 className="font-medium text-blue-600 mb-1">本讲概念</h3>
                <ul className="space-y-1">
                  {displayMeta.conceptIds.map((cid) => {
                    const node = getNodeById(cid)
                    return node ? (
                      <li key={cid} className="flex items-center gap-1">
                        <ConceptTag conceptId={cid} />
                      </li>
                    ) : null
                  })}
                </ul>
              </div>
              <div>
                <h3 className="font-medium text-green-600 mb-1">后续讲次</h3>
                <ul className="space-y-1">
                  {displayMeta.followupLectureIds.map((fid) => {
                    const fl = getLectureMeta(fid)
                    return fl ? (
                      <li key={fid}>
                        <Link to={`/lectures/${fid}`} className="text-gray-600 hover:text-primary-600">
                          第{fid}讲：{fl.title}
                        </Link>
                      </li>
                    ) : null
                  })}
                  {displayMeta.followupLectureIds.length === 0 && (
                    <li className="text-gray-400">本讲当前是这条知识链的终点</li>
                  )}
                </ul>
              </div>
            </div>
          </section>

          {displayMeta.objectives.length > 0 && (
            <section className="mb-8">
              <h2 className="font-semibold text-gray-800 mb-2">学习目标</h2>
              <ul className="list-disc list-inside space-y-1 text-gray-600">
                {displayMeta.objectives.map((obj, i) => <li key={i}><MathText>{obj}</MathText></li>)}
              </ul>
            </section>
          )}

          {displayMeta.overview && (
            <section className="mb-8 lecture-content">
              <h2 className="font-semibold text-gray-800 mb-2">本讲概述</h2>
              <p className="text-gray-600 leading-relaxed"><MathText>{displayMeta.overview}</MathText></p>
            </section>
          )}
        </div>
      )}

      <Suspense fallback={<div className="text-center py-8 text-gray-400">加载课程内容中...</div>}>
        {content ? (
          <>
            {showStage(1) && <ConnectionSection network={content.knowledgeNetwork} />}

            {showStage(2) && (
              <div id="lecture-stage-2">
                <ConceptSection concepts={content.concepts} lectureId={id} />
                {displayAnimations.length > 0 && (
                  <section className="mb-8 p-4 bg-white rounded-lg border border-indigo-200">
                    <h2 className="font-semibold text-indigo-950 mb-3">🎬 动态直观图解（动手点一点，看懂底层过程）</h2>
                    <div className="grid grid-cols-1 gap-4">
                      {displayAnimations.map((anim) => (
                        <AnimationPlayer key={anim.id} animationId={anim.id} />
                      ))}
                    </div>
                  </section>
                )}
                <LearningPause title="暂停一下" prompt="先用一句话说出本讲最重要的概念，再继续学习解题方法。" />
              </div>
            )}

            {showStage(3) && (
              <div id="lecture-stage-3">
                <MethodSection methods={content.coreMethods} />
                <LearningPause title="想一想" prompt="接下来每道题先说出所属知识主线、题型和第一步，再展开计算或证明。" />
                <ExampleSection questions={content.typicalQuestions} threads={knowledgeThreads} lectureId={id} />
                <ErrorAnalysisSection mistakes={content.commonMistakes} />
                <LearningPause title="检查一下" prompt="回看刚才的例题：关键词圈了吗？题型和第一步说清楚了吗？休息3分钟后再做变式训练。" />
              </div>
            )}

            {showStage(4) && (
              <div id="lecture-stage-4">
                <ExerciseSection
                  basic={content.exercises.basic}
                  intermediate={content.exercises.intermediate}
                  challenge={content.exercises.challenge}
                  knowledgeTransfer={content.exercises.knowledgeTransfer}
                  lectureId={id}
                  lectureTitle={displayMeta.title}
                />
                <LearningPause title="说一说" prompt="请用一句话说出本节核心知识，再说出它从哪里来、下一步会用到哪里。" />
                <OralTaskSection task={content.oralTask} lectureId={id} />

                {content.errorCard.fields.errorNumber && (
                  <section className="mb-8 p-4 bg-white rounded-lg border border-gray-200">
                    <h2 className="font-semibold text-gray-800 mb-3">错题复盘卡</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-sm">
                      {[
                        ['编号', content.errorCard.fields.errorNumber],
                        ['类型', content.errorCard.fields.errorType],
                        ['错因', content.errorCard.fields.errorReason],
                        ['正确方法', content.errorCard.fields.correctMethod],
                        ['同类再练', content.errorCard.fields.similarPractice],
                      ].map(([label, value]) => (
                        <div key={label} className={label === '同类再练' ? 'md:col-span-2' : ''}>
                          <div className="flex gap-2">
                            <span className="font-medium text-gray-700 flex-shrink-0">{label}：</span>
                            <span className="text-gray-600"><MathText>{value}</MathText></span>
                          </div>
                          {label === '同类再练' && (
                            <GeometryExampleDiagram
                              lectureId={id}
                              problem={value}
                              context="exercise"
                              diagramId="error-card-similar"
                            />
                          )}
                        </div>
                      ))}
                    </div>
                  </section>
                )}
              </div>
            )}
          </>
        ) : loadError ? (
          <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-center text-sm text-red-700">
            课程内容加载失败：{loadError}
          </div>
        ) : (
          <div className="text-center py-8 text-gray-400">加载课程内容中...</div>
        )}
      </Suspense>

      {showStage(4) && lessonSupport && <AdhdLessonClosure support={lessonSupport} lectureId={id} />}

      {focusMode && (
        <div className="flex justify-between items-center my-6 p-3 rounded-xl bg-indigo-50 border border-indigo-200">
          <button
            type="button"
            disabled={activeStage <= 1}
            onClick={() => setActiveStage(Math.max(1, activeStage - 1) as 1 | 2 | 3 | 4)}
            className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-white border border-indigo-200 text-indigo-800 disabled:opacity-40"
          >
            ← 上一关
          </button>
          <span className="text-xs font-semibold text-indigo-900">当前：{stageItems[activeStage - 1].label}</span>
          <button
            type="button"
            disabled={activeStage >= 4}
            onClick={() => setActiveStage(Math.min(4, activeStage + 1) as 1 | 2 | 3 | 4)}
            className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-indigo-600 text-white disabled:opacity-40"
          >
            下一关 →
          </button>
        </div>
      )}

      <div className="flex flex-wrap justify-between gap-3 mt-8 pt-4 border-t border-gray-200">
        {prevLecture ? (
          <Link to={`/lectures/${prevId}`} className="text-primary-600 hover:text-primary-700 font-medium">
            ← 第{prevId}讲：{prevLecture.title}
          </Link>
        ) : <div />}
        {recommendedNextLecture && (
          <Link
            to={`/lectures/${recommendedNextLecture.id}`}
            className="px-3 py-1 rounded-lg bg-sky-50 border border-sky-200 text-sky-800 hover:bg-sky-100 text-sm font-semibold"
          >
            🧭 推荐因果下一讲：第{recommendedNextLecture.id}讲 →
          </Link>
        )}
        {nextLecture ? (
          <Link to={`/lectures/${nextId}`} className="text-primary-600 hover:text-primary-700 font-medium">
            第{nextId}讲：{nextLecture.title} →
          </Link>
        ) : <div />}
      </div>
    </div>
  )
}
