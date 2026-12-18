import { Arrow, Box, C_BLUE, C_MUTED, C_PURPLE, C_ROSE, C_SLATE, C_GREEN, NumberLine, Pt, Txt, type ConceptScene } from './DiagramPrimitives'

const nx = (v: number, min = -5, max = 5, x0 = 40, x1 = 560) => x0 + ((v - min) / (max - min)) * (x1 - x0)

export const numberScenes: Record<string, ConceptScene> = {
  'num-signed-direction': {
    title: '0 是基准，正负是相反方向',
    caption: '先定 0 和正方向，反方向的量自然记为负。',
    content: (
      <g>
        <NumberLine y={130} min={-5} max={5} />
        <Arrow x1={nx(0)} y1={95} x2={nx(4)} y2={95} color={C_BLUE} label="+4（向右/收入/上升）" />
        <Arrow x1={nx(0)} y1={165} x2={nx(-4)} y2={165} color={C_ROSE} label="−4（向左/支出/下降）" ly={185} />
        <Txt x={nx(0)} y={55} text="基准 0" fill={C_ROSE} />
      </g>
    ),
  },
  'num-rational-tree': {
    title: '实数版图：有理数 + 无理数 填满数轴',
    caption: '能写成 p/q 的是有理数；√2、π 写不成分数，补上数轴空隙。',
    content: (
      <g>
        <Box x={230} y={10} w={140} h={36} title="实数" fill="#f1f5f9" stroke={C_SLATE} />
        <Box x={60} y={70} w={200} h={46} title="有理数 p/q（q≠0）" sub="整数、有限/循环小数" />
        <Box x={340} y={70} w={200} h={46} title="无理数" sub="无限不循环：√2、π" fill="#ffe4e6" stroke={C_ROSE} />
        <Arrow x1={270} y1={46} x2={170} y2={70} />
        <Arrow x1={330} y1={46} x2={440} y2={70} />
        <NumberLine y={170} min={-2} max={4} x0={60} x1={540} />
        <Pt x={60 + (1.414 + 2) * 80} y={170} label="√2" color={C_ROSE} />
        <Pt x={60 + (3.1416 + 2) * 80} y={170} label="π" color={C_ROSE} />
        <Pt x={60 + 2.5 * 80} y={170} label="½" color={C_BLUE} />
      </g>
    ),
  },
  'num-opposite-mirror': {
    title: '相反数：关于原点镜面对称',
    caption: 'a 与 −a 到原点距离相同、方向相反，相加回到 0。',
    content: (
      <g>
        <NumberLine y={140} min={-5} max={5} />
        <line x1={nx(0)} y1={40} x2={nx(0)} y2={175} stroke={C_PURPLE} strokeWidth="2" strokeDasharray="6 4" />
        <Txt x={nx(0)} y={30} text="镜面（原点）" fill={C_PURPLE} />
        <Pt x={nx(3)} y={140} label="a = 3" color={C_BLUE} dy={-18} />
        <Pt x={nx(-3)} y={140} label="−a = −3" color={C_ROSE} dy={-18} />
        <Arrow x1={nx(0)} y1={95} x2={nx(3)} y2={95} color={C_BLUE} label="距离 3" />
        <Arrow x1={nx(0)} y1={95} x2={nx(-3)} y2={95} color={C_ROSE} label="距离 3" />
        <Txt x={300} y={205} text="a + (−a) = 0      −(−a) = a" fill={C_SLATE} />
      </g>
    ),
  },
  'num-abs-distance': {
    title: '绝对值就是距离',
    caption: '|a| 是 a 到原点的距离；|a−b| 是两点间距离，永不为负。',
    content: (
      <g>
        <NumberLine y={120} min={-5} max={5} />
        <Pt x={nx(-4)} y={120} label="a = −4" color={C_ROSE} dy={-18} />
        <Pt x={nx(2)} y={120} label="b = 2" color={C_BLUE} dy={-18} />
        <Arrow x1={nx(0)} y1={75} x2={nx(-4)} y2={75} color={C_ROSE} label="|−4| = 4" />
        <line x1={nx(-4)} y1={165} x2={nx(2)} y2={165} stroke={C_PURPLE} strokeWidth="3" />
        <Txt x={nx(-1)} y={185} text="|a − b| = |−4 − 2| = 6" fill={C_PURPLE} />
      </g>
    ),
  },
  'num-add-vectors': {
    title: '加法 = 在数轴上连续走',
    caption: '同向：距离相加；反向：抵消后停在走得远的一侧。',
    content: (
      <g>
        <NumberLine y={80} min={-6} max={6} />
        <Arrow x1={nx(0, -6, 6)} y1={55} x2={nx(-3, -6, 6)} y2={55} color={C_ROSE} label="−3" />
        <Arrow x1={nx(-3, -6, 6)} y1={55} x2={nx(-5, -6, 6)} y2={55} color={C_ROSE} label="−2" />
        <Txt x={500} y={40} text="(−3)+(−2) = −5" fill={C_ROSE} />
        <NumberLine y={175} min={-6} max={6} />
        <Arrow x1={nx(0, -6, 6)} y1={150} x2={nx(-5, -6, 6)} y2={150} color={C_ROSE} label="−5" />
        <Arrow x1={nx(-5, -6, 6)} y1={135} x2={nx(-2, -6, 6)} y2={135} color={C_BLUE} label="+3" ly={122} />
        <Txt x={500} y={135} text="(−5)+3 = −2" fill={C_BLUE} />
      </g>
    ),
  },
  'num-sign-flip': {
    title: '乘 −1 = 方向掉头',
    caption: '掉头一次变负，掉头两次回到原方向：负负得正。',
    content: (
      <g>
        <NumberLine y={115} min={-5} max={5} />
        <Arrow x1={nx(0)} y1={80} x2={nx(3)} y2={80} color={C_BLUE} label="3" />
        <path d={`M ${nx(3)} 70 Q ${nx(0)} 10 ${nx(-3)} 70`} fill="none" stroke={C_ROSE} strokeWidth="2.5" strokeDasharray="6 4" />
        <Txt x={nx(0)} y={30} text="×(−1)：3 → −3" fill={C_ROSE} />
        <path d={`M ${nx(-3)} 150 Q ${nx(0)} 215 ${nx(3)} 150`} fill="none" stroke={C_GREEN} strokeWidth="2.5" strokeDasharray="6 4" />
        <Txt x={nx(0)} y={205} text="再×(−1)：−3 → 3" fill={C_GREEN} />
      </g>
    ),
  },
  'num-power-brackets': {
    title: '括号决定底数',
    caption: '(−2)² 让负号参与连乘；−2² 只平方 2 再加负号。',
    content: (
      <g>
        <Box x={40} y={40} w={240} h={70} title="(−2)² = (−2)×(−2)" sub="底数是 −2" />
        <Txt x={160} y={140} text="= +4" fill={C_BLUE} size={22} />
        <Box x={320} y={40} w={240} h={70} title="−2² = −(2×2)" sub="底数只是 2" fill="#ffe4e6" stroke={C_ROSE} />
        <Txt x={440} y={140} text="= −4" fill={C_ROSE} size={22} />
        <Txt x={300} y={195} text="奇次幂保号：(−2)³ = −8；偶次幂变正：(−2)² = 4" fill={C_MUTED} size={12.5} />
      </g>
    ),
  },
  'num-sci-shift': {
    title: '科学记数法：小数点左移 n 位 ↔ ×10ⁿ',
    caption: '把小数点移到第一个非零数字后，移了几位指数就是几。',
    content: (
      <g>
        <Txt x={300} y={50} text="150 000 000" size={24} fill={C_SLATE} />
        <path d="M 395 75 Q 300 115 205 75" fill="none" stroke={C_PURPLE} strokeWidth="2.5" strokeDasharray="6 4" />
        <Txt x={300} y={110} text="小数点左移 8 位" fill={C_PURPLE} />
        <Txt x={300} y={160} text="= 1.5 × 10⁸" size={24} fill={C_ROSE} />
        <Txt x={300} y={205} text="要求 1 ≤ |a| < 10" fill={C_MUTED} size={12.5} />
      </g>
    ),
  },
}
