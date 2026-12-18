import fs from 'node:fs'
import path from 'node:path'
import { createRequire } from 'node:module'
import ts from 'typescript'

const root = process.cwd()
const require = createRequire(import.meta.url)

function loadTsModule(relPath) {
  const fullPath = path.join(root, relPath)
  const source = fs.readFileSync(fullPath, 'utf8')
  const output = ts.transpileModule(source, {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
  }).outputText
  const mod = { exports: {} }
  const customRequire = (specifier) => {
    if (specifier.startsWith('@/')) {
      const target = specifier.slice(2)
      const candidates = [
        path.join(root, 'src', `${target}.ts`),
        path.join(root, 'src', target, 'index.ts'),
      ]
      const hit = candidates.find(p => fs.existsSync(p))
      if (hit) return loadTsModule(path.relative(root, hit))
    }
    if (specifier.startsWith('../../data/')) {
      const target = path.resolve(path.dirname(fullPath), specifier)
      return JSON.parse(fs.readFileSync(target, 'utf8'))
    }
    if (specifier === './knowledge-nodes') {
      return loadTsModule('src/data/knowledge-nodes.ts')
    }
    return require(specifier)
  }
  new Function('exports', 'require', 'module', output)(mod.exports, customRequire, mod)
  return mod.exports
}

function collectConceptDiagramKeys() {
  const sceneFiles = [
    'src/components/lecture/concept-diagrams/numberScenes.tsx',
    'src/components/lecture/concept-diagrams/algebraScenes.tsx',
    'src/components/lecture/concept-diagrams/systemAndGeoScenes.tsx',
  ]
  const keys = new Set()
  for (const rel of sceneFiles) {
    const src = fs.readFileSync(path.join(root, rel), 'utf8')
    for (const match of src.matchAll(/^  '([a-z0-9-]+)': \{/gm)) {
      keys.add(match[1])
    }
  }
  return keys
}

const threadsData = JSON.parse(fs.readFileSync(path.join(root, 'data', 'knowledge-threads.json'), 'utf8'))
const { knowledgeNodes } = loadTsModule('src/data/knowledge-nodes.ts')
const { lectureRegistry } = loadTsModule('src/data/lectures/index.ts')
const conceptDiagramKeys = collectConceptDiagramKeys()

const issues = []

if (conceptDiagramKeys.size < 40) {
  issues.push(`ConceptDerivationDiagram 场景数量不足（当前 ${conceptDiagramKeys.size} 个，需不少于 40 个）`)
}

// 1. Validate 5 knowledge threads first-principles fields
if (!Array.isArray(threadsData.threads) || threadsData.threads.length !== 5) {
  issues.push('data/knowledge-threads.json 必须包含完整的 5 条知识主线')
} else {
  for (const thread of threadsData.threads) {
    if (!thread.first_principle_axiom || thread.first_principle_axiom.trim().length < 20) {
      issues.push(`主线 ${thread.id} 缺少充实的 first_principle_axiom`)
    }
    if (!thread.why_invented || thread.why_invented.trim().length < 20) {
      issues.push(`主线 ${thread.id} 缺少充实的 why_invented`)
    }
    if (!Array.isArray(thread.derivation_chain) || thread.derivation_chain.length < 4) {
      issues.push(`主线 ${thread.id} 的 derivation_chain 少于 4 步`)
    }
    if (!thread.unifying_insight || thread.unifying_insight.trim().length < 15) {
      issues.push(`主线 ${thread.id} 缺少充实的 unifying_insight`)
    }
  }
}

// 2. Validate knowledge-nodes DAG symmetry, acyclicity, and lectureIds sync
const nodeMap = new Map(knowledgeNodes.map(n => [n.id, n]))
for (const node of knowledgeNodes) {
  for (const p of node.prerequisites) {
    const parent = nodeMap.get(p)
    if (!parent) {
      issues.push(`知识节点 ${node.id} 引用了不存在的前置节点 ${p}`)
    } else if (!parent.leadsTo.includes(node.id)) {
      issues.push(`知识图谱不对称：${p}.leadsTo 缺少 ${node.id}`)
    }
  }
  for (const l of node.leadsTo) {
    const child = nodeMap.get(l)
    if (!child) {
      issues.push(`知识节点 ${node.id} 引用了不存在的后续节点 ${l}`)
    } else if (!child.prerequisites.includes(node.id)) {
      issues.push(`知识图谱不对称：${l}.prerequisites 缺少 ${node.id}`)
    }
  }
}

const color = new Map(knowledgeNodes.map(n => [n.id, 0]))
function hasCycle(u) {
  color.set(u, 1)
  const node = nodeMap.get(u)
  for (const v of node.leadsTo) {
    if (color.get(v) === 1) return true
    if (color.get(v) === 0 && hasCycle(v)) return true
  }
  color.set(u, 2)
  return false
}
for (const node of knowledgeNodes) {
  if (color.get(node.id) === 0 && hasCycle(node.id)) {
    issues.push(`知识图谱存在有向环（涉及节点 ${node.id}）`)
    break
  }
}

// 3. Validate all 48 lectures: concepts enrichment, diagramKey, anti-bloat, index sync, forbidden notation, conceptIds coverage
const forbiddenChecks = [
  { label: '高中函数记号 f(x)/g(x)', regex: /[fg]\(x\)/ },
  { label: '高中术语“零点”', regex: /零点/ },
  { label: '高中集合记号 \\mathbb', regex: /\\mathbb\{/ },
  { label: '形式逻辑箭头 \\implies/\\Leftrightarrow/\\iff/\\Longleftrightarrow', regex: /\\(?:implies|Leftrightarrow|Longleftrightarrow|iff)\b/ },
  { label: '高阶量词 ∀/∃', regex: /[∀∃]|\\forall|\\exists/ },
  { label: '中文语境残留英文 Lecture N', regex: /\bLecture\s*\d+/ },
]

let totalConcepts = 0
let totalFormulas = 0
let totalConceptDiagrams = 0
const conceptToLectures = new Map(knowledgeNodes.map(n => [n.id, []]))
const lectureRows = []

for (let id = 1; id <= 48; id++) {
  const relPath = `src/data/lectures/lecture-${String(id).padStart(2, '0')}.ts`
  const rawSource = fs.readFileSync(path.join(root, relPath), 'utf8')
  const lecture = loadTsModule(relPath).default
  const reg = lectureRegistry.find(item => item.id === id)
  const lecIssues = []

  if (!reg) {
    lecIssues.push('lectureRegistry 缺少该讲')
  } else {
    if (reg.title !== lecture.meta.title) lecIssues.push('title 与 index.ts 不一致')
    if (reg.moduleId !== lecture.meta.moduleId) lecIssues.push('moduleId 与 index.ts 不一致')
    if (JSON.stringify(reg.conceptIds) !== JSON.stringify(lecture.meta.conceptIds)) lecIssues.push('conceptIds 与 index.ts 不一致')
    if (JSON.stringify(reg.prerequisiteLectureIds) !== JSON.stringify(lecture.meta.prerequisiteLectureIds)) lecIssues.push('prerequisiteLectureIds 与 index.ts 不一致')
    if (JSON.stringify(reg.followupLectureIds) !== JSON.stringify(lecture.meta.followupLectureIds)) lecIssues.push('followupLectureIds 与 index.ts 不一致')
  }

  if (!Array.isArray(lecture.meta.conceptIds) || lecture.meta.conceptIds.length === 0) {
    lecIssues.push('meta.conceptIds 为空')
  } else {
    for (const cid of lecture.meta.conceptIds) {
      if (!conceptToLectures.has(cid)) {
        lecIssues.push(`引用了不存在的概念节点 ${cid}`)
      } else {
        conceptToLectures.get(cid).push(id)
      }
    }
  }

  let lecDiagrams = 0
  for (let i = 0; i < lecture.concepts.length; i++) {
    const c = lecture.concepts[i]
    totalConcepts++
    if (c.diagramKey) {
      if (!conceptDiagramKeys.has(c.diagramKey)) {
        lecIssues.push(`concepts[${i}] 引用了未注册的推证图 ${c.diagramKey}`)
      } else {
        totalConceptDiagrams++
        lecDiagrams++
      }
    }
    if (!c.whyNeeded || c.whyNeeded.trim().length < 15) {
      lecIssues.push(`concepts[${i}] 缺少充实的 whyNeeded`)
    }
    if (!c.firstPrincipleDerivation || c.firstPrincipleDerivation.trim().length < 25) {
      lecIssues.push(`concepts[${i}] 缺少充实的 firstPrincipleDerivation`)
    }
    if (c.formula) {
      totalFormulas++
      if (!c.formulaGuide || c.formulaGuide.trim().length < 15) {
        lecIssues.push(`concepts[${i}] 含公式但缺少充实的 formulaGuide`)
      }
    }
    if (Array.isArray(c.associationReminders)) {
      if (c.associationReminders.length > 2) {
        lecIssues.push(`concepts[${i}] associationReminders 超过 2 条 (${c.associationReminders.length})`)
      }
      for (const r of c.associationReminders) {
        if (r.length > 110) {
          lecIssues.push(`concepts[${i}] 单条关联提示过长 (${r.length} > 110)`)
        }
      }
    }
  }

  for (const check of forbiddenChecks) {
    if (check.regex.test(rawSource)) {
      lecIssues.push(`发现禁止记号：${check.label}`)
    }
  }

  if (lecIssues.length > 0) {
    issues.push(...lecIssues.map(msg => `第${id}讲：${msg}`))
  }
  lectureRows.push({
    id,
    title: lecture.meta.title,
    concepts: lecture.concepts.length,
    diagrams: lecDiagrams,
    formulas: lecture.concepts.filter(c => Boolean(c.formula)).length,
    status: lecIssues.length === 0 ? '通过' : lecIssues.join('；'),
  })
}

if (totalConceptDiagrams < 115) {
  issues.push(`概念推证图绑定数不足（当前 ${totalConceptDiagrams}，需不少于 115）`)
}

for (const node of knowledgeNodes) {
  const actual = [...conceptToLectures.get(node.id)].sort((a, b) => a - b)
  const declared = [...node.lectureIds].sort((a, b) => a - b)
  if (JSON.stringify(actual) !== JSON.stringify(declared)) {
    issues.push(`知识节点 ${node.id}.lectureIds (${declared.join(',')}) 与讲次绑定 (${actual.join(',')}) 不一致`)
  }
}

// 4. Validate UI integration
const kgPageSource = fs.readFileSync(path.join(root, 'src', 'pages', 'KnowledgeGraphPage.tsx'), 'utf8')
if (!kgPageSource.includes('/lectures/')) {
  issues.push('KnowledgeGraphPage.tsx 缺少跳转到对应课程(/lectures/)的入口')
}
const conceptSectionSource = fs.readFileSync(path.join(root, 'src', 'components', 'lecture', 'ConceptSection.tsx'), 'utf8')
for (const field of ['whyNeeded', 'firstPrincipleDerivation', 'formulaGuide', 'ConceptDerivationDiagram']) {
  if (!conceptSectionSource.includes(field)) {
    issues.push(`ConceptSection.tsx 未渲染 ${field}`)
  }
}

const passed = issues.length === 0
const report = [
  '# 第一性原理与通俗性专项审计报告',
  '',
  '生成方式：`npm run audit:first-principles`',
  '',
  `- 状态：**${passed ? '通过' : '未通过'}**`,
  `- 知识主线：${threadsData.threads?.length ?? 0} 条`,
  `- 知识图谱节点：${knowledgeNodes.length} 个`,
  `- 概念推证图场景库：${conceptDiagramKeys.size} 个`,
  `- 课程讲次：48 讲（全部概念 ${totalConcepts} 个，概念推证图 ${totalConceptDiagrams} 张，含公式概念 ${totalFormulas} 个）`,
  `- 发现问题数：${issues.length}`,
  '',
  ...(issues.length > 0 ? ['## 问题清单', '', ...issues.map(i => `- ${i}`), ''] : []),
  '## 分讲核查清单',
  '',
  '| 讲次 | 课程标题 | 概念数 | 推证图数 | 公式数 | 状态 |',
  '| ---: | --- | ---: | ---: | ---: | --- |',
  ...lectureRows.map(r => `| ${r.id} | ${r.title} | ${r.concepts} | ${r.diagrams} | ${r.formulas} | ${r.status} |`),
  '',
].join('\n')

const reportPath = path.join(root, 'reports', 'first_principles_audit.md')
fs.writeFileSync(reportPath, report, 'utf8')
console.log(`第一性原理专项审计：${passed ? '通过' : '未通过'}；场景库 ${conceptDiagramKeys.size}，概念 ${totalConcepts}，推证图 ${totalConceptDiagrams}，公式 ${totalFormulas}，问题 ${issues.length} 个。`)
if (!passed) {
  for (const item of issues) console.error(`- ${item}`)
  process.exitCode = 1
}
