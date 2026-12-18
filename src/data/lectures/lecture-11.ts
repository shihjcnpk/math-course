import type { Lecture } from '@/types'

const lecture11: Lecture = {
  meta: {
    id: 11,
    title: '二次根式：意义、性质、乘除、加减、化简',
    moduleId: 2,
    orderInModule: 10,
    overview: '√a（a≥0）是二次根式。从概念和性质出发，学习乘除、加减、混合运算，并把结果化为最简二次根式。',
    objectives: [
      '理解二次根式的概念和√a有意义的条件（a≥0）',
      '掌握二次根式的性质：(√a)²=a，√(ab)=√a·√b，√(a/b)=√a/√b',
      '能进行二次根式的乘除运算和化简',
      '能识别和合并同类二次根式，进行加减运算',
      '掌握最简二次根式的两个判定条件，能使除法结果中的二次根式为最简形式',
      '能综合进行二次根式混合运算和化简求值',
    ],
    durationMinutes: 60,
    oneLineMainIdea: '√a是一个全新的运算对象——它有自己的运算法则，和整式、分式的运算同中有异。',
    conceptIds: ['quadratic-radicals', 'quadratic-radical-operations'],
    prerequisiteLectureIds: [10],
    followupLectureIds: [29],
    isFullContent: true,
  },

  knowledgeNetwork:   {
    fromWhere: [
      "平方根（第10讲）：二次根式√a就是a的算术平方根",
      "算术平方根的非负性（第10讲）：√a≥0且a≥0",
      "√(a²)=|a|（第10讲）：这是二次根式化简的核心法则",
      "整式运算与因式分解（第6讲-8）：二次根式化简中\"把能开尽的因数开出来\"本质上是因数分解+提取平方因子",
    ],
    currentCore: [
      "二次根式定义：√a（a≥0）叫二次根式",
      "二次根式性质：(√a)²=a(a≥0)；√(ab)=√a·√b(a,b≥0)；√(a/b)=√a/√b(a≥0,b>0)",
      "最简二次根式：被开方数不含分母、不含能开得尽方的因数",
      "同类二次根式：化为最简后被开方数相同的二次根式",
      "除法结果化简：利用$\\sqrt{a/b}=\\sqrt a/\\sqrt b$及分式基本性质，使结果中的二次根式满足“被开方数不含分母、被开方数不含能开得尽方的因数或因式”",
    ],
    toWhere: [
      "勾股定理（第29讲）：c=√(a²+b²)",
      "坐标系中的距离（第32讲）：d=√[(x₂−x₁)²+(y₂−y₁)²]",
      "几何长度计算：勾股定理、坐标距离和面积问题的结果常需要化简二次根式",
    ],
    relationDiagram: "           平方根\n             │\n             ▼\n     二次根式 √a (a≥0)\n             │\n    ┌────────┼────────┐\n    ▼        ▼        ▼\n  概念     运算      化简\n    │        │        │\n  a≥0   乘除/加减  最简根式\n    │        │        │\n  √a≥0   √a·√b  √(a²b)=a√b\n          =√(ab)      │\n    │        │   化为最简\n    └────────┼────────┘\n             ▼\n     二次根式综合运算\n             │\n    ┌────────┼────────┐\n    ▼        ▼        ▼\n  勾股    坐标距离  二次方程",
  },

  concepts: [
    {
      title: "二次根式的概念：根号下的世界",
      diagramKey: "alg-sqrt-square-area",
      whyNeeded: "在勾股定理和几何计算中，边长里频繁出现 $\\sqrt{a}$ 这种带字母的根号式子，需要专门研究什么时候有意义、怎么算。",
      firstPrincipleDerivation: "把算术平方根的记号 $\\sqrt{a}$ 推广到含有字母的式子。因为任何实数的平方都不可能是负数，所以根号里面的被开方数必须满足 $a \\ge 0$；同时作为算术平方根，结果本身也必须 $\\sqrt{a} \\ge 0$。",
      everydayAnalogy: "如果说整式是\"普通公民\"（由加减乘除乘方组合而成），那二次根式√a就是\"有特殊身份的居民\"——它身上带着一个根号\"√\"标签，这个标签告诉所有人：我来自开平方运算。",
      formalDefinition: "式子√a（a≥0）叫做二次根式。其中\"√\"叫二次根号，a叫被开方数。注意：(1)被开方数a必须≥0——这是二次根式有意义的条件；(2) 二次根式√a本身表示a的算术平方根，所以√a≥0（双重非负性）；(3) 当a≥0时(√a)²=a——这是二次根式最基本的恒等式。",
      formula: "\\sqrt{a} \\geq 0, \\quad a \\geq 0, \\quad (\\sqrt{a})^2 = a \\;(a \\geq 0)",
      formulaGuide: "记牢二次根式的“双重非负性”：①门内非负 $a \\ge 0$（求自变量范围的依据）。",
      associationReminders: [
        "双重非负性：被开方数a≥0且根式值√a≥0——\"进去的是非负数，出来也是非负数\"。这是二次根式最核心的特征。√a永远不可能等于负数。",
        "与平方根的联系：二次根式√a就是a的算术平方根（第10讲）。所有的平方根概念在这里变成了可以进行代数运算的对象。",
      ],
    },
    {
      title: "二次根式的性质：乘积和商的根号法则",
      diagramKey: "alg-radical-simplify",
      whyNeeded: "遇到 $\\sqrt{12}$ 或 $\\sqrt{2}\\times\\sqrt{8}$ 时，直接用小数估算算不准，需要把乘法、除法和根号顺序安全交换。",
      firstPrincipleDerivation: "验证 $( \\sqrt{a} \\cdot \\sqrt{b} )^2 = (\\sqrt{a})^2(\\sqrt{b})^2 = ab$，并且两项都非负，根据算术平方根的唯一性，就推出 $\\sqrt{a}\\cdot\\sqrt{b} = \\sqrt{ab}$。",
      everydayAnalogy: "想象你有两个正方形的面积分别是a和b，那么两个正方形拼成的大矩形的对角线长度和单独算有关系吗？数学告诉你：√a·√b=√(ab)——两个根号的乘积等于乘积的根号。",
      formalDefinition: "二次根式的核心性质：(1) 积的算术平方根：√(ab)=√a·√b（a≥0, b≥0）；(2) 商的算术平方根：√(a/b)=√a/√b（a≥0, b>0）。这两条性质可以正用（√(ab)拆成√a·√b用于化简）也可以逆用（√a·√b合并成√(ab)用于乘法运算）。注意使用条件——a≥0, b≥0（后面的b>0是为了分母不为0）。",
      formula: "\\sqrt{ab} = \\sqrt{a} \\cdot \\sqrt{b} \\;(a,b \\geq 0); \\quad \\sqrt{\\frac{a}{b}} = \\frac{\\sqrt{a}}{\\sqrt{b}} \\;(a \\geq 0, b > 0)",
      formulaGuide: "注意隐形条件禁区：乘法 $\\sqrt{ab}=\\sqrt{a}\\cdot\\sqrt{b}$ 要求 $a \\ge 0$ 且 $b \\ge 0$（不能拆成 $\\sqrt{-2}\\cdot\\sqrt{-3}$）。",
      associationReminders: [
        "正向使用（拆分简化）：√12=√(4×3)=√4·√3=2√3——把12中能开方的因数4开出来。这是化简二次根式的核心操作。",
        "注意条件：a,b必须≥0！√[(−2)×(−3)]≠√(−2)·√(−3)——因为√(−2)和√(−3)在实数范围无意义。",
      ],
    },
    {
      title: "最简二次根式与同类二次根式：化简的终点",
      diagramKey: "alg-radical-simplify",
      whyNeeded: "就像分数 $\\frac{4}{6}$ 必须约分成 $\\frac{2}{3}$ 才算做完，二次根式化简也必须有一个统一的“最简终点”，才能合并同类根式。",
      firstPrincipleDerivation: "通过性质 $\\sqrt{a^2b}=a\\sqrt{b}$（$a\\ge 0$）把根号内能凑成平方的因数请出根号外，再把根号里的分母化掉；当所有根式都瘦身到最简后，被开方数完全相同的项就能像“合并同类项”一样合并系数。",
      everydayAnalogy: "分数要约成最简分数，二次根式也要化到“最简”。最简二次根式有两个条件：（1）被开方数不含分母；（2）被开方数中不含能开得尽方的因数或因式。",
      formalDefinition: "最简二次根式满足两个条件：（1）被开方数不含分母；（2）被开方数中不含能开得尽方的因数或因式。同类二次根式是指化为最简二次根式后，被开方数相同的几个二次根式，它们可以按合并同类项的方式合并。",
      formulaGuide: "最简二次根式的两条硬标准：①根号里面不能再含有分母；②根号里面不能再藏着能开得尽方的因数或因式（如 $\\sqrt{8}$ 必须化为 $2\\sqrt{2}$）。",
      associationReminders: [
        "同类合并规则：同类二次根式合并时系数相加减，根号部分不变。m√a+n√a=(m+n)√a——和合并同类项一模一样的逻辑。",
        "化简步骤：先看被开方数能否分解因数→找到最大的平方因数→拆成√(平方因数×(剩余部分))→把平方因数开出来。如√72=√(36×2)=6√2。",
      ],
    },
    {
      title: "除法结果化简：把二次根式化为最简形式",
      whyNeeded: "如果计算结果写着 $\\sqrt{\\frac{1}{2}}$ 或 $\\frac{1}{\\sqrt{2}}$，分母或根号里带着分数很不方便估算和加减合并。",
      firstPrincipleDerivation: "借用分数“分子分母同乘一个非零数，大小不变”的原理，给分子和分母同时乘上 $\\sqrt{b}$，分母里的 $\\sqrt{b}\\cdot\\sqrt{b}$ 就自动变成整数或整式 $b$，根号里的分母就消失了。",
      everydayAnalogy: "分数要约成最简分数，二次根式的计算结果也要整理到统一的最简形式。遇到$\\sqrt3/\\sqrt5$时，可以利用分式基本性质同时乘$\\sqrt5$，得到$\\sqrt{15}/5$。",
      formalDefinition: "最简二次根式满足两个条件：（1）被开方数不含分母；（2）被开方数中不含能开得尽方的因数或因式。化简$\\sqrt{a/b}$时，可先写成$\\sqrt a/\\sqrt b$，再把分子分母同乘$\\sqrt b$，得到$\\sqrt{ab}/b$（$a\\ge0,b>0$）。",
      formula: "\\sqrt{\\frac ab}=\\frac{\\sqrt a}{\\sqrt b}=\\frac{\\sqrt{ab}}b\\quad(a\\ge0,b>0)",
      formulaGuide: "公式中限制 $a \\ge 0, b > 0$（$b$ 在分母上绝对不能为 $0$）。",
      associationReminders: [
        "先判断被开方数中是否含分母，再检查是否还含完全平方因数。两个条件都满足才是最简二次根式。",
        "本课按2026新版教材处理单项二次根式分母，不把含根式和差的分母变形作为必学题型。",
      ],
    },
  ],

  coreMethods: [
    {
      name: '二次根式化简：把能开方的因数"开出来"',
      derivation: "二次根式化简的根据是性质√(ab)=√a·√b（a,b≥0）。",
      steps: [
        '第一步【分解被开方数】：把被开方数分解因数，找到其中最大的平方数因数。如72=36×2（36是最大平方因数）。',
        '第二步【拆分根号】：√a=√(最大平方因数×(剩余部分))。如√72=√(36×2)=√36·√2。',
        '第三步【开方】：把平方因数开出来。√36=6→6√2。',
        '第四步【处理字母部分】：x²→开方得|x|（注意：必须加绝对值！），x³=x²·x→开方得|x|√x，x⁴=(x²)²→开方得x²。',
        '第五步【检验】：平方回去——(6√2)²=36×2=72，验证与原被开方数一致。',
      ],
      visualExplanation: '$$\\begin{aligned} \\sqrt{72} &= \\sqrt{36 \\times 2} = \\sqrt{36} \\cdot \\sqrt{2} = 6\\sqrt{2} \\\\ \\sqrt{x^3} &= \\sqrt{x^2 \\cdot x} = \\sqrt{x^2} \\cdot \\sqrt{x} = |x|\\sqrt{x} \\end{aligned}$$',
    },
    {
      name: '二次根式乘除：化归为有理数的乘除',
      derivation: "二次根式乘法：√a·√b=√(ab)。除法：√a÷√b=√(a/b)。计算后要按最简二次根式的两个条件继续化简；系数和根号部分分别处理。",
      steps: [
        '第一步【处理系数】：先算系数部分的乘除——和根号部分独立。m√a×n√b=mn√(ab)。',
        '第二步【处理根号部分】：√a·√b→被开方数相乘：√(ab)。√a÷√b→被开方数相除：√(a/b)。',
        '第三步【化简结果】：如果乘积的被开方数还能开方，继续化简。如√8×√2=√16=4。',
        '第四步【除法结果处理】：如果被开方数含分母，利用分式基本性质化为$√(ab)/b$，再继续化简。',
      ],
      visualExplanation: '$$\\begin{aligned} 2\\sqrt{6} \\times 3\\sqrt{2} &= 2 \\times 3 \\times \\sqrt{6 \\times 2} = 6\\sqrt{12} = 6 \\times 2\\sqrt{3} = 12\\sqrt{3} \\\\ \\sqrt{27} \\div \\sqrt{3} &= \\sqrt{27 \\div 3} = \\sqrt{9} = 3 \\end{aligned}$$',
    },
    {
      name: '二次根式加减：先化简再合并同类',
      derivation: "二次根式加减的核心是\"先把每个根式化为最简二次根式，再找出同类二次根式（被开方数相同）合并——系数相加减，根号部分不变\"。",
      steps: [
        '第一步【逐一化简】：把每个二次根式化为最简二次根式。如√18=3√2，√8=2√2，√12=2√3。',
        '第二步【分组识别】：按被开方数分组——被开方数相同的归为一组（同类二次根式）。',
        '第三步【合并同类】：各组内系数相加/减，根号部分不变。3√2+2√2=5√2。',
        '第四步【写出结果】：把各组按降幂或习惯顺序排列。注意不同组的不能合并——中间用加减号连接。',
      ],
      visualExplanation: '$$\\begin{aligned} \\sqrt{18} + \\sqrt{8} - \\sqrt{12} &= 3\\sqrt{2} + 2\\sqrt{2} - 2\\sqrt{3} \\\\ &= (3+2)\\sqrt{2} - 2\\sqrt{3} \\\\ &= 5\\sqrt{2} - 2\\sqrt{3} \\end{aligned}$$',
    },
    {
      name: '根式除法结果化为最简二次根式',
      derivation: "由$\\sqrt{a/b}=\\sqrt a/\\sqrt b$，再使用分式基本性质把分子分母同乘$\\sqrt b$，可得$\\sqrt{a/b}=\\sqrt{ab}/b$。",
      steps: [
        '第一步：把$\\sqrt{a/b}$写成$\\sqrt a/\\sqrt b$。',
        '第二步：分子分母同乘$\\sqrt b$，得到$\\sqrt{ab}/b$。',
        '第三步：继续开出被开方数中的完全平方因数。',
        '第四步：检查被开方数不含分母，也不含能开得尽方的因数或因式。',
      ],
      visualExplanation: '$$\\sqrt{\\frac35}=\\frac{\\sqrt3}{\\sqrt5}=\\frac{\\sqrt3\\cdot\\sqrt5}{\\sqrt5\\cdot\\sqrt5}=\\frac{\\sqrt{15}}5$$',
    },
  ],

  typicalQuestions: [
    {
      name: '二次根式有意义条件与化简基础',
      essence: '确定被开方数≥0的x的范围；将二次根式化为最简二次根式——找出并开出被开方数中最大的平方因数。',
      solutionSteps: [
        '有意义条件：令被开方数≥0，解不等式得x范围',
        '化简：分解被开方数→找最大平方因数→拆分根号→开出平方因数→√(a²b)=a√b（a≥0时）',
        '含字母的化简：特别注意√(a²)=|a|的绝对值问题——看题目条件决定是否去掉绝对值',
      ],
      example: {
        problem: '当x取何值时$\\sqrt{2x-4}$有意义？并化简$\\sqrt{48}$。',
        stepByStepAnalysis: [
          '√(2x−4)有意义→被开方数2x−4≥0→2x≥4→x≥2。',
          '化简√48：48=16×3，16=4²是最大平方因数。√48=√(16×3)=√16·√3=4√3。',
          '检验：(4√3)²=16×3=48，与被开方数一致。',
        ],
        answer: '$x \\geq 2$；$\\sqrt{48} = 4\\sqrt{3}$',
        commonMistake: '化简√48时把48分解为4×12→√4·√12=2√12——没有开彻底！12里面还有4=2²。要分解到最大平方因数：(48=16×3→4√3)。',
      },
      variations: [
        {
          problem: '化简：$\\sqrt{a^2b}$（其中$a>0, b\\geq 0$）',
          hint: 'a>0时√(a²)=a（不是|a|）。√(a²b)=√(a²)·√b=a√b。如果条件只说a为实数，则√(a²b)=|a|√b。',
          answer: '$a\\sqrt{b}$',
        },
        {
          problem: '若$\\sqrt{x^2}=-x$成立，则x的取值范围是____。',
          hint: '√(x²)=|x|=−x→|x|=−x→x≤0。',
          answer: '$x \\leq 0$',
        },
      ],
      summary: '二次根式化简的核心操作是"拆出平方因数"——√(a²b)=|a|√b。被开方数中的完全平方因数都可以开出根号外。',
    },
    {
      name: '二次根式的乘除运算',
      essence: '利用性质√a·√b=√(ab)和√a÷√b=√(a/b)进行计算，系数和根号部分分别处理，结果化为最简。',
      solutionSteps: [
        '系数部分相乘/除，根号部分利用性质乘除',
        '对被开方数运算结果进行因式分解',
        '开出能开方的因数——化简到最简',
        '检查最终结果：被开方数是否有分母？是否还能开方？',
      ],
      example: {
        problem: '计算：$\\sqrt{6} \\times \\sqrt{15} \\div \\sqrt{10}$',
        stepByStepAnalysis: [
          '从左到右：√6×√15=√(6×15)=√90。',
          '√90÷√10=√(90÷10)=√9。',
          '√9=3。',
          '或者先全部合并：√(6×15÷10)=√9=3。',
        ],
        answer: '$3$',
        commonMistake: '有的学生先算√15÷√10=√1.5=√(3/2)再和√6相乘——虽然也能算对但步骤繁琐易错。建议能先合并被开方数就先合并。',
      },
      variations: [
        {
          problem: '计算：$3\\sqrt{2} \\times 2\\sqrt{6}$',
          hint: '系数：3×2=6。根号部分：√2×√6=√12=2√3。最终：6×2√3=12√3。',
          answer: '$12\\sqrt{3}$',
        },
        {
          problem: '计算：$2\\sqrt{12} \\div \\sqrt{3} \\times \\sqrt{2}$',
          hint: '2√12÷√3=2√(12/3)=2√4=2×2=4。然后再4×√2=4√2。',
          answer: '$4\\sqrt{2}$',
        },
      ],
      summary: '二次根式乘除的关键：先系数、后根号、再化简。能用√(ab)和√(a/b)合并的就合并后再化简，通常比先化简再乘除更高效。',
    },
    {
      name: '二次根式的加减运算',
      essence: '先把每个二次根式化为最简，找出同类二次根式（被开方数相同），系数相加减，根号部分不变。',
      solutionSteps: [
        '每个二次根式先化为最简→拆出平方因数',
        '按被开方数分组，识别同类二次根式',
        '同类合并：系数相加减，根号不变',
        '不同类之间保持加减号连接——不能合并',
      ],
      example: {
        problem: '计算：$\\sqrt{27} + \\sqrt{12} - \\sqrt{\\frac{1}{3}}$',
        stepByStepAnalysis: [
          '√27=√(9×3)=3√3。√12=√(4×3)=2√3。',
          '利用分式基本性质，$√(1/3)=√1/√3=1/√3=√3/3$。',
          '原式=3√3+2√3−(1/3)√3=(3+2−1/3)√3=(5−1/3)√3=14/3·√3。',
          '注意：1/3要转化为带分数或假分数——14/3√3是最简形式。',
        ],
        answer: '$\\dfrac{14}{3}\\sqrt{3}$',
        commonMistake: '把$√(1/3)$错误地写成$3/√3$，或没有继续化到被开方数不含分母的最简形式。',
      },
      variations: [
        {
          problem: '计算：$\\sqrt{8} + \\sqrt{18} - \\sqrt{2}$',
          hint: '√8=2√2，√18=3√2。原式=2√2+3√2−√2=(2+3−1)√2=4√2。',
          answer: '$4\\sqrt{2}$',
        },
        {
          problem: '计算：$a\\sqrt{\\frac{1}{a}} + \\sqrt{4a}$（$a>0$）',
          hint: 'a√(1/a)=a×(1/√a)=a·√a/a=√a。√(4a)=2√a。相加=√a+2√a=3√a。',
          answer: '$3\\sqrt{a}$',
        },
      ],
      summary: '二次根式加减=化简+分组+合并。核心是"找同类"——被开方数最简化后相同的根式才能合并，和合并同类项完全相同。',
    },
    {
      name: '根式除法与最简二次根式',
      essence: '利用二次根式除法法则和分式基本性质，把结果化到被开方数不含分母、不含完全平方因数的形式。',
      solutionSteps: [
        '把根式商写成$\\sqrt a/\\sqrt b$并确认$b>0$',
        '分子分母同乘$\\sqrt b$',
        '开出$ab$中的完全平方因数',
        '用最简二次根式的两个条件检查结果',
      ],
      example: {
        problem: '化简：$\\sqrt{\\frac{3}{5}}+\\sqrt{\\frac{4}{45}}$。',
        stepByStepAnalysis: [
          '$\\sqrt{3/5}=\\sqrt{15}/5$。',
          '$\\sqrt{4/45}=2/\\sqrt{45}=2/(3\\sqrt5)=2\\sqrt5/15$。',
          '两个结果的被开方数不同，不能合并，所以原式$=\\sqrt{15}/5+2\\sqrt5/15$。',
        ],
        answer: '$\\dfrac{\\sqrt{15}}5+\\dfrac{2\\sqrt5}{15}$',
        commonMistake: '把两个不同类的最简二次根式强行合并。只有被开方数相同的二次根式才能合并。',
      },
      variations: [
        {
          problem: '化简：$\\sqrt{\\frac{7}{12}}$。',
          hint: '$\\sqrt{7/12}=\\sqrt7/(2\\sqrt3)$，分子分母同乘$\\sqrt3$。',
          answer: '$\\dfrac{\\sqrt{21}}6$',
        },
        {
          problem: '计算：$\\sqrt{\\frac12}+\\sqrt{\\frac18}$。',
          hint: '$\\sqrt{1/2}=\\sqrt2/2$，$\\sqrt{1/8}=\\sqrt2/4$，再合并同类二次根式。',
          answer: '$\\dfrac{3\\sqrt2}{4}$',
        },
      ],
      summary: '结果是否最简看两点：被开方数不含分母，也不含能开得尽方的因数或因式。',
    },
  ],

  commonMistakes: [
    {
      wrongExample: '$\\sqrt{2} + \\sqrt{3} = \\sqrt{5}$',
      wrongReason: '错误类比——以为二次根式加减可以把被开方数直接相加。这是最经典也是最顽固的错误。根源是把根号当成"括号"来用了，以为√a+√b=√(a+b)，但这在数学上完全不成立。',
      correctApproach: '√2和√3不是同类二次根式（被开方数不同），不能合并。√2+√3就是最简形式，没有更简单的表达式。验证：(√2+√3)²=2+3+2√6=5+2√6>5，而(√5)²=5——所以√2+√3≠√5。',
      relatedReminder: '只有同类二次根式（化为最简后被开方数相同）才能合并——如√2+3√2=4√2。这和合并同类项的逻辑完全一致：x+3x=4x，但x+y不能合并。',
    },
    {
      wrongExample: '$\\sqrt{(x-2)^2} = x-2$（没有加绝对值）',
      wrongReason: '没有考虑x−2的正负。√(a²)=|a|而不是a——因为根号表示取非负值，而a本身可能为负。当x<2时x−2为负，√[(x−2)²]应该等于−(x−2)=2−x，而不是x−2。',
      correctApproach: '√[(x−2)²]=|x−2|。当x≥2时=x−2；当x<2时=2−x。只有题目明确给出x≥2时，才能直接写x−2。这是一个"必须有条件才能去绝对值"的场景。',
      relatedReminder: '记忆公式：√(a²)=|a|。这是绝对值（第3讲）和二次根式结合的核心公式，在考场中极易出错。',
    },
    {
      wrongExample: '$\\frac{1}{\\sqrt{2}} = \\frac{\\sqrt{2}}{\\sqrt{2}}$（只乘了分母，忘了分子要同乘√2后等于√2/2）',
      wrongReason: '化简根式商时只改变分母，忘记分式的分子、分母必须同步乘同一个非零式子。',
      correctApproach: '1/√2=1·√2/(√2·√2)=√2/2。注意分子从1变成了√2——分子也要乘那个乘数！',
      relatedReminder: '这是分式基本性质（第9讲）的应用。每次变形后检查分式的值是否保持不变。',
    },
    {
      wrongExample: '$\\sqrt{72} = \\sqrt{8 \\times 9} = \\sqrt{8} \\times \\sqrt{9} = 3 \\sqrt{8}$（没开彻底）',
      wrongReason: '虽然拆出来了平方因数9=3，但√8里还有平方因数4=2²没开出来——化简不彻底。√72应该拆出最大的平方因数36。',
      correctApproach: '√72=√(36×2)=6√2。关键是要找"最大"的平方因数——36>9，所以优先拆36。找到最大的平方因数能一步到位减少返工。',
      relatedReminder: '化简二次根式时，找最大平方因数的方法：把被开方数分解质因数，将成对的质数取出来。72=2³×3²→有一个2²可以取出=2，有一个3²可以取出=3——共取出2×3=6→6√(2)=6√(2×?)。72/(6²)=72/36=2。',
    },
  ],

  exercises: {
    basic: [
      {
        id: 'l11-basic-01',
        question: '当x____时，$\\sqrt{x-3}$有意义。',
        answer: '$x \\geq 3$',
        hint: '被开方数x−3≥0→x≥3。',
        difficulty: 'basic',
        flaggedConceptIds: ['quadratic-radicals'],
      },
      {
        id: 'l11-basic-02',
        question: '化简：$\\sqrt{16}$',
        answer: '$4$',
        hint: '√16表示16的算术平方根。不是±4！',
        difficulty: 'basic',
        flaggedConceptIds: ['quadratic-radicals'],
      },
      {
        id: 'l11-basic-03',
        question: '化简：$\\sqrt{20}$',
        answer: '$2\\sqrt{5}$',
        hint: '20=4×5，√4=2，所以√20=2√5。',
        difficulty: 'basic',
        flaggedConceptIds: ['quadratic-radicals'],
      },
      {
        id: 'l11-basic-04',
        question: '计算：$\\sqrt{2} \\times \\sqrt{8}$',
        answer: '$4$',
        hint: '√2×√8=√(2×8)=√16=4。',
        difficulty: 'basic',
        flaggedConceptIds: ['quadratic-radical-operations'],
      },
      {
        id: 'l11-basic-05',
        question: '计算：$\\sqrt{18} \\div \\sqrt{2}$',
        answer: '$3$',
        hint: '√18÷√2=√(18÷2)=√9=3。',
        difficulty: 'basic',
        flaggedConceptIds: ['quadratic-radical-operations'],
      },
      {
        id: 'l11-basic-06',
        question: '计算：$3\\sqrt{2} + 5\\sqrt{2}$',
        answer: '$8\\sqrt{2}$',
        hint: '同类二次根式——系数相加：3+5=8，根号部分不变。',
        difficulty: 'basic',
        flaggedConceptIds: ['quadratic-radical-operations'],
      },
      {
        id: 'l11-basic-07',
        question: '化简：$\\sqrt{a^2}$（a为任意实数）',
        answer: '$|a|$',
        hint: '√(a²)=|a|不是a！当a≥0时=a，当a<0时=−a。',
        difficulty: 'basic',
        flaggedConceptIds: ['quadratic-radicals'],
      },
      {
        id: 'l11-basic-08',
        question: '化简$\\sqrt{\\frac13}$，使结果中的二次根式为最简二次根式。',
        answer: '$\\dfrac{\\sqrt{3}}{3}$',
        hint: '$\\sqrt{1/3}=1/\\sqrt3$，分子分母同乘$\\sqrt3$得$\\sqrt3/3$。',
        difficulty: 'basic',
        flaggedConceptIds: ['quadratic-radical-operations'],
      },
    ],
    intermediate: [
      {
        id: 'l11-int-01',
        question: '计算：$\\sqrt{48} + \\sqrt{27} - \\sqrt{12}$',
        answer: '$5\\sqrt{3}$',
        hint: '√48=4√3，√27=3√3，√12=2√3。4√3+3√3−2√3=5√3。',
        difficulty: 'intermediate',
        flaggedConceptIds: ['quadratic-radical-operations'],
      },
      {
        id: 'l11-int-02',
        question: '计算：$\\frac{\\sqrt{8}+\\sqrt{18}}{\\sqrt{2}}$',
        answer: '$5$',
        hint: '先化简分子：√8=2√2，√18=3√2，分子=5√2。除以√2→5√2/√2=5。',
        difficulty: 'intermediate',
        flaggedConceptIds: ['quadratic-radical-operations'],
      },
      {
        id: 'l11-int-03',
        question: '化简：$\\sqrt{\\frac{5}{12}}$。',
        answer: '$\\dfrac{\\sqrt{15}}6$',
        hint: '$\\sqrt{5/12}=\\sqrt5/(2\\sqrt3)=\\sqrt{15}/6$。',
        difficulty: 'intermediate',
        flaggedConceptIds: ['quadratic-radical-operations'],
      },
      {
        id: 'l11-int-04',
        question: '化简：$\\sqrt{(\\sqrt{3}-2)^2}$',
        answer: '$2-\\sqrt{3}$',
        hint: '√(a²)=|a|。|√3−2|：√3≈1.732<2→√3−2<0→|√3−2|=2−√3。',
        difficulty: 'intermediate',
        flaggedConceptIds: ['quadratic-radicals'],
      },
      {
        id: 'l11-int-05',
        question: '计算：$(\\sqrt{5}+2)(\\sqrt{5}-2)$',
        answer: '$1$',
        hint: '平方差公式：(√5+2)(√5−2)=(√5)²−2²=5−4=1。',
        difficulty: 'intermediate',
        flaggedConceptIds: ['quadratic-radical-operations'],
      },
    ],
    challenge: [
      {
        id: 'l11-ch-01',
        question: '已知$a=\\sqrt3+\\sqrt2$，$b=\\sqrt3-\\sqrt2$，求$a^2+b^2$。',
        answer: '$10$',
        hint: '$a^2+b^2=(\\sqrt3+\\sqrt2)^2+(\\sqrt3-\\sqrt2)^2$，含$\\sqrt6$的两项相消。',
        difficulty: 'challenge',
        flaggedConceptIds: ['quadratic-radical-operations'],
        knowledgeChain: ['完全平方公式→二次根式混合运算→同类项合并'],
      },
      {
        id: 'l11-ch-02',
        question: '计算：$(\\sqrt5+\\sqrt3)^2+(\\sqrt5-\\sqrt3)^2$。',
        answer: '$16$',
        hint: '分别用完全平方公式展开，$2\\sqrt{15}$与$-2\\sqrt{15}$相消，结果为$2(5+3)=16$。',
        difficulty: 'challenge',
        flaggedConceptIds: ['quadratic-radical-operations'],
        knowledgeChain: ['完全平方公式→二次根式乘法→合并同类项'],
      },
    ],
    knowledgeTransfer: [
      {
        id: 'l11-kt-01',
        question: '如图，一个直角三角形的两条直角边分别为a=√2和b=√6，求斜边c的长度并化简为最简二次根式。',
        answer: '由勾股定理：c²=a²+b²=(√2)²+(√6)²=2+6=8。c=√8=2√2。',
        hint: '这是勾股定理（第29讲的前置）和二次根式的结合应用。直角边长度是二次根式时，斜边计算完全依赖二次根式运算。',
        difficulty: 'transfer',
        flaggedConceptIds: ['quadratic-radical-operations'],
        knowledgeChain: ['勾股定理→二次根式的平方→二次根式化简→几何与代数结合'],
      },
      {
        id: 'l11-kt-02',
        question: '在平面直角坐标系中，点A(√2, √3)，求点A到原点O的距离。化简你的答案。',
        answer: 'OA=√[(√2)²+(√3)²]=√(2+3)=√5。',
        hint: '这是距离公式的特殊情况——两点距离公式d=√[(x₂−x₁)²+(y₂−y₁)²]中取O(0,0)。',
        difficulty: 'transfer',
        flaggedConceptIds: ['quadratic-radical-operations'],
        knowledgeChain: ['坐标系→距离公式→二次根式平方→二次根式化简→解析几何入门（第31讲-32）'],
      },
    ],
  },

  oralTask: {
    problem: '请用自己的话解释：为什么$\\sqrt2+\\sqrt3$不能合并，而$3\\sqrt2+5\\sqrt2$可以合并？怎样判断一个二次根式是否已经化到最简？',
    script: [
      '（同类根式合并）同学，这个问题特别重要——二次根式加减的本质是"找同类"。就像整式加减时，x和y不能合并，但3x和5x可以合并成8x——因为它们是"同类项"。二次根式也一样：√2和√3是不同的"根式种类"（被开方数不同），不能合并；但3√2和5√2是"同类"的（被开方数都是2），所以系数相加3+5=8，保持不变√2。',
      '（验证不能合并）你要不信，可以两边平方验证：假设√2+√3=√5，平方左边得2+3+2√6=5+2√6>5，平方右边=5——矛盾！所以√2+√3≠√5。这就是为什么不能把被开方数直接相加。',
      '（最简检查）先看被开方数中有没有分母，再看有没有能开得尽方的因数或因式；两个都没有，才是最简二次根式。',
      '（收尾）总结：乘除按性质运算，加减先化简再找同类，最后用最简二次根式的两个条件检查结果。',
    ],
  },

  errorCard: {
    fields: {
      errorNumber: 'L11-ERR-01',
      errorType: '二次根式加减时把被开方数直接相加——√2+√3=√5',
      errorReason: '错误类比——以为根号的加减运算可以像乘除一样把被开方数合并。乘除√a × √b=√(ab)是对的，但加减√a+√b≠√(a+b)。根源是没有理解两根号加法不能把被开方数相加，混淆了"乘除可以合并被开方数"和"加减只能合并同类二次根式"。',
      correctMethod: '1. 先对每个根式进行化简→化为最简二次根式。\n2. 识别同类（被开方数相同）的二次根式→只有同类才能合并（系数相加减）。\n3. 被开方数不同的→不能合并，保持原样用加减号连接。\n4. 验证方法：两边平方看是否相等。假设√2+√3=√5，平方后左边=5+2√6>5，右边=5——矛盾。\n5. 口诀："乘除合被开，加减找同类。"',
      similarPractice: '判断并计算：(1) √2+3√2=4√2（正确！同类合并）；(2) √2+√3不能合并（不是同类）；(3) √8+√2=2√2+√2=3√2（先化简再找同类）。',
      mastered: false,
    },
  },

  animationIds: [],
}

export default lecture11
