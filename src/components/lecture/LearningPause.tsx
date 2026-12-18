interface Props {
  title: '暂停一下' | '检查一下' | '想一想' | '说一说'
  prompt: string
}

export default function LearningPause({ title, prompt }: Props) {
  return (
    <aside
      className="mb-5 flex flex-wrap items-center gap-2 rounded-lg border border-cyan-200 bg-cyan-50/70 px-3 py-2 text-xs"
      aria-label={title}
    >
      <span className="font-semibold text-cyan-900">【{title}】</span>
      <span className="text-cyan-800">{prompt}</span>
    </aside>
  )
}
