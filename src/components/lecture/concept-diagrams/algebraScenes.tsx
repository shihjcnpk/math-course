import { Arrow, Box, C_AMBER, C_BLUE, C_MUTED, C_PURPLE, C_ROSE, C_SLATE, Txt, type ConceptScene } from './DiagramPrimitives'

export const algebraScenes: Record<string, ConceptScene> = {
  'alg-letter-box': {
    title: '字母 = 能装任意数的盒子',
    caption: '先用字母写通用规律，再代入具体数求值。',
    content: (
      <g>
        <rect x={50} y={50} width={200} height={110} fill="#dbeafe" stroke={C_BLUE} strokeWidth="2.5" />
        <Txt x={150} y={175} text="长 a" fill={C_BLUE} />
        <Txt x={30} y={105} text="宽 b" fill={C_BLUE} />
        <Txt x={150} y={105} text="S = ab" size={20} />
        <Arrow x1={270} y1={105} x2={340} y2={105} color={C_PURPLE} label="代入 a=5, b=3" ly={85} />
        <Box x={350} y={75} w={200} h={60} title="S = 5×3 = 15" sub="同一规律，任意数可用" fill="#ffe4e6" stroke={C_ROSE} />
      </g>
    ),
  },
  'alg-poly-anatomy': {
    title: '单项式与多项式的结构',
    caption: '单项式看系数和次数；多项式带符号切成项，最高次定次数。',
    content: (
      <g>
        <Txt x={150} y={40} text="−3 x² y" size={26} />
        <Arrow x1={110} y1={60} x2={95} y2={100} color={C_ROSE} />
        <Txt x={90} y={115} text="系数 −3" fill={C_ROSE} />
        <Arrow x1={175} y1={60} x2={195} y2={100} color={C_BLUE} />
        <Txt x={205} y={115} text="次数 2+1=3" fill={C_BLUE} />
        <Txt x={430} y={40} text="x² + 2x − 3" size={24} />
        <rect x={355} y={62} width={40} height={30} fill="none" stroke={C_PURPLE} strokeWidth="2" />
        <rect x={405} y={62} width={50} height={30} fill="none" stroke={C_PURPLE} strokeWidth="2" />
        <rect x={465} y={62} width={50} height={30} fill="none" stroke={C_PURPLE} strokeWidth="2" />
        <Txt x={435} y={115} text="三项：x²，2x，−3" fill={C_PURPLE} />
        <Txt x={435} y={140} text="二次三项式" fill={C_MUTED} size={12} />
        <Txt x={300} y={195} text="整式 = 单项式 + 多项式（分母中不含字母）" fill={C_SLATE} size={13} />
      </g>
    ),
  },
  'alg-like-terms-area': {
    title: '同宽长方形拼合：ma + mb = m(a + b)',
    caption: '宽相同才能拼成一块——合并同类项、提公因式是同一件事。',
    content: (
      <g>
        <rect x={60} y={50} width={120} height={90} fill="#dbeafe" stroke={C_BLUE} strokeWidth="2.5" />
        <rect x={190} y={50} width={80} height={90} fill="#fef3c7" stroke={C_AMBER} strokeWidth="2.5" />
        <Txt x={120} y={95} text="ma" />
        <Txt x={230} y={95} text="mb" />
        <Txt x={40} y={95} text="m" fill={C_ROSE} />
        <Txt x={120} y={155} text="a" fill={C_BLUE} />
        <Txt x={230} y={155} text="b" fill={C_AMBER} />
        <Arrow x1={285} y1={95} x2={335} y2={95} color={C_PURPLE} label="拼合" />
        <rect x={350} y={50} width={120} height={90} fill="#dbeafe" stroke={C_BLUE} strokeWidth="2.5" />
        <rect x={470} y={50} width={80} height={90} fill="#fef3c7" stroke={C_AMBER} strokeWidth="2.5" />
        <Txt x={450} y={95} text="m(a+b)" size={16} />
        <Txt x={450} y={160} text="a + b" fill={C_PURPLE} />
        <Txt x={300} y={205} text="3x² + 5x² = (3+5)x²；3x² 与 3x 宽不同，不能拼" fill={C_MUTED} size={12.5} />
      </g>
    ),
  },
  'alg-distributive-area': {
    title: '(a+b)(c+d) = 四块面积之和',
    caption: '每一项乘到每一项，共 2×2 = 4 块，不重不漏。',
    content: (
      <g>
        <rect x={170} y={30} width={150} height={100} fill="#dbeafe" stroke={C_BLUE} strokeWidth="2.5" />
        <rect x={320} y={30} width={100} height={100} fill="#fef3c7" stroke={C_AMBER} strokeWidth="2.5" />
        <rect x={170} y={130} width={150} height={70} fill="#ffe4e6" stroke={C_ROSE} strokeWidth="2.5" />
        <rect x={320} y={130} width={100} height={70} fill="#ede9fe" stroke={C_PURPLE} strokeWidth="2.5" />
        <Txt x={245} y={80} text="ac" />
        <Txt x={370} y={80} text="ad" />
        <Txt x={245} y={165} text="bc" />
        <Txt x={370} y={165} text="bd" />
        <Txt x={245} y={18} text="c" fill={C_BLUE} />
        <Txt x={370} y={18} text="d" fill={C_AMBER} />
        <Txt x={152} y={80} text="a" fill={C_BLUE} />
        <Txt x={152} y={165} text="b" fill={C_ROSE} />
        <Txt x={510} y={115} text="= ac+ad+bc+bd" size={14} fill={C_SLATE} />
      </g>
    ),
  },
  'alg-power-grouping': {
    title: '数一数有几个 a 相乘',
    caption: '同底相乘是串联（指数相加）；幂的乘方是成组复制（指数相乘）。',
    content: (
      <g>
        <Txt x={150} y={30} text="a³ · a² " size={18} />
        {[0, 1, 2].map((i) => <rect key={`a${i}`} x={40 + i * 40} y={55} width={32} height={32} fill="#dbeafe" stroke={C_BLUE} strokeWidth="2" />)}
        {[0, 1].map((i) => <rect key={`b${i}`} x={170 + i * 40} y={55} width={32} height={32} fill="#fef3c7" stroke={C_AMBER} strokeWidth="2" />)}
        <Txt x={150} y={115} text="3 + 2 = 5 个 → a⁵" fill={C_ROSE} />
        <Txt x={440} y={30} text="(a³)²" size={18} />
        {[0, 1].map((g) => [0, 1, 2].map((i) => <rect key={`g${g}${i}`} x={340 + g * 115 + i * 34} y={55} width={28} height={32} fill="#ede9fe" stroke={C_PURPLE} strokeWidth="2" />))}
        <Txt x={440} y={115} text="2 组 × 3 个 = 6 个 → a⁶" fill={C_ROSE} />
        <Txt x={300} y={180} text="(ab)ⁿ：n 对 (ab) 重排 → aⁿ bⁿ" fill={C_MUTED} size={13} />
      </g>
    ),
  },
  'alg-sq-diff-cut': {
    title: '平方差：挖去小正方形再剪拼',
    caption: 'a² − b² 的 L 形剪下一条拼到侧面，变成 (a+b)×(a−b) 的长方形。',
    content: (
      <g>
        <polygon points="40,30 200,30 200,130 140,130 140,190 40,190" fill="#dbeafe" stroke={C_BLUE} strokeWidth="2.5" />
        <rect x={140} y={130} width={60} height={60} fill="#fff" stroke={C_ROSE} strokeWidth="2.5" strokeDasharray="6 4" />
        <Txt x={170} y={160} text="b²" fill={C_ROSE} />
        <Txt x={120} y={18} text="a" fill={C_BLUE} />
        <Txt x={90} y={110} text="a² − b²" size={16} />
        <line x1={140} y1={130} x2={40} y2={130} stroke={C_PURPLE} strokeWidth="2" strokeDasharray="5 4" />
        <Arrow x1={220} y1={110} x2={290} y2={110} color={C_PURPLE} label="剪拼" />
        <rect x={310} y={70} width={160} height={100} fill="#dbeafe" stroke={C_BLUE} strokeWidth="2.5" />
        <rect x={470} y={70} width={60} height={100} fill="#bfdbfe" stroke={C_BLUE} strokeWidth="2.5" />
        <Txt x={420} y={58} text="a + b" fill={C_BLUE} />
        <Txt x={292} y={120} text="a−b" fill={C_ROSE} />
        <Txt x={420} y={205} text="(a+b)(a−b) = a² − b²" fill={C_SLATE} />
      </g>
    ),
  },
  'alg-perfect-sq-grid': {
    title: '完全平方：大正方形切四块',
    caption: '(a+b)² 不是 a²+b²，中间还有两块 ab。',
    content: (
      <g>
        <rect x={120} y={20} width={120} height={120} fill="#dbeafe" stroke={C_BLUE} strokeWidth="2.5" />
        <rect x={240} y={20} width={70} height={120} fill="#fef3c7" stroke={C_AMBER} strokeWidth="2.5" />
        <rect x={120} y={140} width={120} height={70} fill="#fef3c7" stroke={C_AMBER} strokeWidth="2.5" />
        <rect x={240} y={140} width={70} height={70} fill="#ffe4e6" stroke={C_ROSE} strokeWidth="2.5" />
        <Txt x={180} y={80} text="a²" size={18} />
        <Txt x={275} y={80} text="ab" fill={C_AMBER} />
        <Txt x={180} y={175} text="ab" fill={C_AMBER} />
        <Txt x={275} y={175} text="b²" fill={C_ROSE} />
        <Txt x={180} y={10} text="a" />
        <Txt x={275} y={10} text="b" />
        <Txt x={460} y={95} text="(a+b)²" size={18} />
        <Txt x={460} y={130} text="= a² + 2ab + b²" size={16} fill={C_ROSE} />
        <Txt x={460} y={170} text="(a−b)² = a² − 2ab + b²" fill={C_MUTED} size={12.5} />
      </g>
    ),
  },
  'alg-fraction-scale': {
    title: '分式基本性质与指数阶梯',
    caption: '分子分母同乘非零式 = 乘 1，值不变；每次 ÷a 指数减 1，推出 a⁰=1、a⁻ⁿ=1/aⁿ。',
    content: (
      <g>
        <Txt x={140} y={40} text="A / B = (A·C) / (B·C)" size={17} />
        <Txt x={140} y={70} text="C ≠ 0（乘的是 C/C = 1）" fill={C_ROSE} size={13} />
        <rect x={60} y={100} width={160} height={30} fill="#dbeafe" stroke={C_BLUE} strokeWidth="2" />
        <rect x={60} y={140} width={160} height={30} fill="#dbeafe" stroke={C_BLUE} strokeWidth="2" />
        <line x1={140} y1={140} x2={140} y2={170} stroke={C_PURPLE} strokeWidth="2" strokeDasharray="4 3" />
        <Txt x={140} y={195} text="1/2 = 2/4：切得更细，量不变" fill={C_MUTED} size={12} />
        {[
          ['a²', 0],
          ['a¹', 1],
          ['a⁰ = 1', 2],
          ['a⁻¹ = 1/a', 3],
        ].map(([t, i]) => (
          <g key={String(t)}>
            <Box x={300 + Number(i) * 70} y={150 - Number(i) * 35} w={68} h={30} title={String(t)} fill="#ffe4e6" stroke={C_ROSE} />
          </g>
        ))}
        <Txt x={440} y={200} text="每下一级 ÷ a（a ≠ 0）" fill={C_ROSE} size={12.5} />
      </g>
    ),
  },
  'alg-sqrt-square-area': {
    title: '平方根：由正方形面积反推边长',
    caption: '面积 25 → 边长 5；面积 a → 边长 √a。代数上 x²=a 有 ±√a 两个根，边长只取非负那个。',
    content: (
      <g>
        <rect x={30} y={40} width={120} height={120} fill="#dbeafe" stroke={C_BLUE} strokeWidth="2.5" />
        <Txt x={90} y={100} text="S = 25" size={16} />
        <Txt x={90} y={178} text="边长 = 5" fill={C_ROSE} />
        <Arrow x1={160} y1={100} x2={205} y2={100} color={C_PURPLE} label="反推" />
        <rect x={215} y={55} width={90} height={90} fill="#ede9fe" stroke={C_PURPLE} strokeWidth="2.5" />
        <Txt x={260} y={100} text="S = a" size={15} />
        <Txt x={260} y={163} text="边长 = √a（≥ 0）" fill={C_ROSE} />
        <line x1={340} y1={110} x2={580} y2={110} stroke={C_SLATE} strokeWidth="2.5" />
        <line x1={460} y1={102} x2={460} y2={118} stroke={C_SLATE} strokeWidth="2" />
        <Txt x={460} y={130} text="0" fill={C_ROSE} size={12} />
        <circle cx={400} cy={110} r={5} fill={C_ROSE} />
        <circle cx={520} cy={110} r={5} fill={C_BLUE} />
        <Txt x={400} y={88} text="−√a" fill={C_ROSE} />
        <Txt x={520} y={88} text="+√a" fill={C_BLUE} />
        <Txt x={460} y={160} text="x² = a 的两个平方根" size={13} />
        <Txt x={460} y={185} text="a < 0 时无实数平方根" fill={C_MUTED} size={12} />
      </g>
    ),
  },
  'alg-cbrt-cube-vol': {
    title: '立方根：由正方体体积反推棱长',
    caption: '体积 8 → 棱长 2。立方保留符号，所以每个实数都有唯一立方根。',
    content: (
      <g>
        <polygon points="60,80 160,80 160,180 60,180" fill="#dbeafe" stroke={C_BLUE} strokeWidth="2.5" />
        <polygon points="60,80 100,45 200,45 160,80" fill="#bfdbfe" stroke={C_BLUE} strokeWidth="2.5" />
        <polygon points="160,80 200,45 200,145 160,180" fill="#93c5fd" stroke={C_BLUE} strokeWidth="2.5" />
        <Txt x={110} y={130} text="V = 8" size={16} />
        <Txt x={110} y={200} text="棱长 = ∛8 = 2" fill={C_ROSE} />
        <Box x={280} y={50} w={130} h={48} title="2³ = 8" sub="∛8 = 2" />
        <Box x={430} y={50} w={130} h={48} title="(−2)³ = −8" sub="∛(−8) = −2" fill="#ffe4e6" stroke={C_ROSE} />
        <Txt x={420} y={140} text="正→正，负→负，0→0：唯一且保号" />
        <Txt x={420} y={170} text="对比：平方会把负号抹平" fill={C_MUTED} size={12.5} />
      </g>
    ),
  },
  'alg-sqrt2-compass': {
    title: '√2 真实存在：拼图 + 圆规截到数轴',
    caption: '两个单位正方形沿对角线剪开拼成面积 2 的正方形，边长就是 √2；用圆规把对角线搬到数轴上。',
    content: (
      <g>
        <rect x={30} y={70} width={60} height={60} fill="#dbeafe" stroke={C_BLUE} strokeWidth="2" />
        <rect x={90} y={70} width={60} height={60} fill="#dbeafe" stroke={C_BLUE} strokeWidth="2" />
        <line x1={30} y1={130} x2={90} y2={70} stroke={C_PURPLE} strokeWidth="2" strokeDasharray="4 3" />
        <line x1={90} y1={130} x2={150} y2={70} stroke={C_PURPLE} strokeWidth="2" strokeDasharray="4 3" />
        <Txt x={90} y={150} text="面积 1 + 1" size={12} />
        <Arrow x1={160} y1={100} x2={195} y2={100} color={C_PURPLE} />
        <polygon points="255,55 300,100 255,145 210,100" fill="#ede9fe" stroke={C_PURPLE} strokeWidth="2.5" />
        <Txt x={255} y={100} text="S=2" size={13} />
        <Txt x={255} y={168} text="边长 √2" fill={C_ROSE} />
        <line x1={330} y1={180} x2={585} y2={180} stroke={C_SLATE} strokeWidth="2.5" />
        {[0, 1, 2].map((v) => (
          <g key={v}>
            <line x1={360 + v * 100} y1={173} x2={360 + v * 100} y2={187} stroke={C_SLATE} strokeWidth="2" />
            <Txt x={360 + v * 100} y={200} text={String(v)} size={12} />
          </g>
        ))}
        <rect x={360} y={80} width={100} height={100} fill="#dbeafe" fillOpacity="0.6" stroke={C_BLUE} strokeWidth="2" />
        <line x1={360} y1={180} x2={460} y2={80} stroke={C_ROSE} strokeWidth="2.5" />
        <path d="M 460 80 A 141.4 141.4 0 0 1 501.4 180" fill="none" stroke={C_ROSE} strokeWidth="2" strokeDasharray="5 4" />
        <circle cx={501.4} cy={180} r={5} fill={C_ROSE} />
        <Txt x={515} y={160} text="√2≈1.414" fill={C_ROSE} size={12} />
      </g>
    ),
  },
  'alg-radical-simplify': {
    title: '√12 = 2√3：面积 12 = 4 块面积 3',
    caption: '边长 √3 的小正方形 2×2 拼成边长 2√3 的大正方形，面积 4×3=12。',
    content: (
      <g>
        {[0, 1].map((r) => [0, 1].map((c) => (
          <rect key={`${r}${c}`} x={90 + c * 70} y={30 + r * 70} width={70} height={70} fill="#dbeafe" stroke={C_BLUE} strokeWidth="2.5" />
        )))}
        {[0, 1].map((r) => [0, 1].map((c) => <Txt key={`t${r}${c}`} x={125 + c * 70} y={65 + r * 70} text="3" />))}
        <Txt x={160} y={190} text="边长 = √3 + √3 = 2√3" fill={C_ROSE} />
        <Txt x={420} y={70} text="√(ab) = √a · √b" size={17} />
        <Txt x={420} y={100} text="（a ≥ 0，b ≥ 0）" fill={C_MUTED} size={12.5} />
        <Txt x={420} y={140} text="√12 = √(4×3) = 2√3" size={16} fill={C_ROSE} />
        <Txt x={420} y={175} text="最简：根号内无分母、无平方因数" fill={C_SLATE} size={12.5} />
      </g>
    ),
  },
  'eq-balance-onion': {
    title: '天平原理 + 从外向内剥壳',
    caption: '两边做同样的操作天平不倒；解方程按“分母→括号→移项→合并→系数”逐层拆。',
    content: (
      <g>
        <line x1={50} y1={80} x2={250} y2={80} stroke={C_SLATE} strokeWidth="3" />
        <polygon points="150,80 135,130 165,130" fill={C_SLATE} />
        <rect x={60} y={50} width={60} height={30} fill="#dbeafe" stroke={C_BLUE} strokeWidth="2" />
        <rect x={180} y={50} width={60} height={30} fill="#dbeafe" stroke={C_BLUE} strokeWidth="2" />
        <Txt x={90} y={65} text="a" />
        <Txt x={210} y={65} text="b" />
        <Txt x={150} y={155} text="a = b ⇒ a±c = b±c" size={13} />
        <Txt x={150} y={180} text="ac = bc；a/c = b/c（c≠0）" size={13} fill={C_ROSE} />
        {['去分母', '去括号', '移项', '合并', '系数化1'].map((t, i) => (
          <rect key={t} x={310 + i * 18} y={20 + i * 16} width={260 - i * 36} height={190 - i * 32} rx={10} fill="none" stroke={[C_ROSE, C_AMBER, C_PURPLE, C_BLUE, C_SLATE][i]} strokeWidth="2.2" />
        ))}
        {['去分母', '去括号', '移项', '合并', '系数化1'].map((t, i) => (
          <Txt key={`l${t}`} x={440} y={34 + i * 16} text={t} size={11.5} fill={[C_ROSE, C_AMBER, C_PURPLE, C_BLUE, C_SLATE][i]} />
        ))}
        <Txt x={440} y={150} text="x" size={22} fill={C_ROSE} />
      </g>
    ),
  },
  'eq-word-segments': {
    title: '应用题：先画守恒线段',
    caption: '相遇：两人路程和 = 总路程；追及：快者路程 − 慢者路程 = 起始差距。',
    content: (
      <g>
        <Txt x={60} y={30} text="相遇" fill={C_BLUE} anchor="start" />
        <line x1={60} y1={60} x2={540} y2={60} stroke={C_SLATE} strokeWidth="2.5" />
        <Arrow x1={60} y1={80} x2={320} y2={80} color={C_BLUE} label="s₁ = v₁t" ly={98} />
        <Arrow x1={540} y1={80} x2={320} y2={80} color={C_ROSE} label="s₂ = v₂t" ly={98} />
        <Txt x={300} y={45} text="总路程 s = s₁ + s₂" />
        <Txt x={60} y={135} text="追及" fill={C_PURPLE} anchor="start" />
        <Arrow x1={60} y1={170} x2={500} y2={170} color={C_BLUE} label="快者 s快" ly={155} />
        <Arrow x1={200} y1={195} x2={500} y2={195} color={C_ROSE} label="慢者 s慢" ly={212} />
        <Txt x={130} y={205} text="s₀" fill={C_PURPLE} />
      </g>
    ),
  },
  'eq-elimination': {
    title: '消元：两个未知数变一个',
    caption: '代入或相加减，消掉一个未知数，回到会解的一元一次方程。',
    content: (
      <g>
        <Box x={30} y={60} w={160} h={70} title="x + y = 10" sub="2x − y = 5" />
        <Arrow x1={195} y1={95} x2={260} y2={95} color={C_PURPLE} label="两式相加" />
        <Box x={265} y={70} w={130} h={50} title="3x = 15" sub="y 被消掉" fill="#ede9fe" stroke={C_PURPLE} />
        <Arrow x1={400} y1={95} x2={440} y2={95} color={C_ROSE} />
        <Box x={445} y={60} w={130} h={70} title="x = 5" sub="回代 y = 5" fill="#ffe4e6" stroke={C_ROSE} />
        <Txt x={300} y={180} text="二元方程组 → 消元 → 一元一次方程 → 回代 → 检验" fill={C_MUTED} size={13} />
      </g>
    ),
  },
  'eq-ineq-mirror': {
    title: '乘负数为什么变号：数轴关于原点翻转',
    caption: '−1 < 2；两边乘 −1 后整条数轴翻面，变成 1 和 −2，原来的左右互换。',
    content: (
      <g>
        {[60, 170].map((y) => (
          <g key={y}>
            <line x1={60} y1={y} x2={560} y2={y} stroke={C_SLATE} strokeWidth="2.5" />
            {[-3, -2, -1, 0, 1, 2, 3].map((v) => (
              <g key={v}>
                <line x1={310 + v * 70} y1={y - 6} x2={310 + v * 70} y2={y + 6} stroke={C_SLATE} strokeWidth="2" />
                <Txt x={310 + v * 70} y={y + 18} text={String(v)} size={11} />
              </g>
            ))}
          </g>
        ))}
        <circle cx={240} cy={60} r={6} fill={C_BLUE} />
        <circle cx={450} cy={60} r={6} fill={C_ROSE} />
        <Txt x={180} y={35} text="−1 < 2" fill={C_SLATE} />
        <line x1={240} y1={68} x2={380} y2={162} stroke={C_BLUE} strokeWidth="2" strokeDasharray="5 4" />
        <line x1={450} y1={68} x2={170} y2={162} stroke={C_ROSE} strokeWidth="2" strokeDasharray="5 4" />
        <circle cx={380} cy={170} r={6} fill={C_BLUE} />
        <circle cx={170} cy={170} r={6} fill={C_ROSE} />
        <Txt x={500} y={140} text="1 > −2" fill={C_ROSE} />
        <Txt x={500} y={115} text="×(−1)" fill={C_PURPLE} />
      </g>
    ),
  },
  'eq-ineq-overlap': {
    title: '不等式组 = 数轴上的公共部分',
    caption: '空心圈不含端点，实心点含端点；两段射线重叠处就是解集。',
    content: (
      <g>
        <line x1={60} y1={150} x2={560} y2={150} stroke={C_SLATE} strokeWidth="2.5" />
        {[0, 1, 2, 3, 4, 5, 6].map((v) => (
          <g key={v}>
            <line x1={100 + v * 70} y1={144} x2={100 + v * 70} y2={156} stroke={C_SLATE} strokeWidth="2" />
            <Txt x={100 + v * 70} y={172} text={String(v)} size={11.5} />
          </g>
        ))}
        <line x1={240} y1={110} x2={560} y2={110} stroke={C_BLUE} strokeWidth="4" />
        <circle cx={240} cy={110} r={7} fill="#fff" stroke={C_BLUE} strokeWidth="3" />
        <Txt x={440} y={92} text="x > 2" fill={C_BLUE} />
        <line x1={60} y1={80} x2={450} y2={80} stroke={C_ROSE} strokeWidth="4" />
        <circle cx={450} cy={80} r={7} fill={C_ROSE} />
        <Txt x={150} y={62} text="x ≤ 5" fill={C_ROSE} />
        <rect x={240} y={125} width={210} height={20} fill="#ede9fe" />
        <Txt x={345} y={205} text="解集：2 < x ≤ 5" fill={C_PURPLE} />
      </g>
    ),
  },
  'eq-extrinsic-root': {
    title: '增根从哪来：同乘了可能为 0 的式子',
    caption: '去分母时乘 (x−1)，若解恰使 x−1=0，相当于两边乘 0，产生假解，必须回代检验。',
    content: (
      <g>
        <Box x={30} y={60} w={160} h={60} title="分式方程" sub="分母含 x−1" />
        <Arrow x1={195} y1={90} x2={250} y2={90} color={C_PURPLE} label="×(x−1)" />
        <Box x={255} y={60} w={140} h={60} title="整式方程" sub="解得 x = a" fill="#ede9fe" stroke={C_PURPLE} />
        <Arrow x1={400} y1={75} x2={440} y2={50} color={C_BLUE} />
        <Arrow x1={400} y1={105} x2={440} y2={135} color={C_ROSE} />
        <Box x={445} y={25} w={130} h={44} title="a−1 ≠ 0" sub="真根，保留" />
        <Box x={445} y={115} w={130} h={44} title="a−1 = 0" sub="增根，舍去" fill="#ffe4e6" stroke={C_ROSE} />
        <Txt x={300} y={195} text="根源：等式性质 2 要求乘的数不为 0" fill={C_MUTED} size={12.5} />
      </g>
    ),
  },
  'eq-line-trinity': {
    title: '一条直线三种读法',
    caption: '交 x 轴的点 = 方程的解；在 x 轴上方的一段 = 不等式解集；倾斜方向 = 增减性。',
    content: (
      <g>
        <line x1={60} y1={150} x2={560} y2={150} stroke={C_SLATE} strokeWidth="2" />
        <line x1={300} y1={20} x2={300} y2={215} stroke={C_SLATE} strokeWidth="2" />
        <Txt x={550} y={135} text="x" />
        <Txt x={312} y={25} text="y" />
        <line x1={120} y1={215} x2={520} y2={30} stroke={C_BLUE} strokeWidth="3" />
        <circle cx={260.5} cy={150} r={6} fill={C_ROSE} />
        <Txt x={235} y={170} text="方程 kx+b=0 的解" fill={C_ROSE} size={12.5} />
        <line x1={261} y1={145} x2={560} y2={145} stroke={C_PURPLE} strokeWidth="5" opacity="0.5" />
        <Txt x={460} y={165} text="y>0 的 x 范围" fill={C_PURPLE} size={12.5} />
        <Txt x={480} y={45} text="k>0：上升" fill={C_BLUE} size={12.5} />
      </g>
    ),
  },
}
