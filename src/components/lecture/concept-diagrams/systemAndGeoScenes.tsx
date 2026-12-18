import {
  Arrow,
  Box,
  C_AMBER,
  C_BLUE,
  C_GREEN,
  C_MUTED,
  C_PURPLE,
  C_ROSE,
  C_SLATE,
  Pt,
  RightAngleMark,
  Txt,
  type ConceptScene,
} from './DiagramPrimitives'

export const systemAndGeoScenes: Record<string, ConceptScene> = {
  'system-five-threads': {
    title: '七八年级数学五条知识主线总图',
    caption: '所有公式与题型都长自五条主线，并通过坐标系与因果逻辑汇合。',
    content: (
      <g>
        {[
          { x: 18, y: 18, title: '1. 数与式', sub: '实数 · 分配律', fill: '#eff6ff', stroke: C_BLUE },
          { x: 132, y: 18, title: '2. 方程不等式', sub: '天平 · 消元', fill: '#fef3c7', stroke: C_AMBER },
          { x: 246, y: 18, title: '3. 几何推理', sub: '全等 · 公理链', fill: '#ffe4e6', stroke: C_ROSE },
          { x: 360, y: 18, title: '4. 坐标函数', sub: 'y=kx+b · 图像', fill: '#ede9fe', stroke: C_PURPLE },
          { x: 474, y: 18, title: '5. 数据统计', sub: '中心 · 波动', fill: '#ecfdf5', stroke: C_GREEN },
        ].map((p) => (
          <g key={p.title}>
            <Box x={p.x} y={p.y} w={108} h={52} title={p.title} sub={p.sub} fill={p.fill} stroke={p.stroke} />
            <Arrow x1={p.x + 54} y1={72} x2={300} y2={132} color={p.stroke} />
          </g>
        ))}
        <Box
          x={140}
          y={136}
          w={320}
          h={56}
          title="底层统一：坐标系数形桥梁 + 因果推理链"
          sub="数借形直观，形借数精确；旧知识推出新结论"
          fill="#f8fafc"
          stroke={C_SLATE}
        />
        <Txt x={300} y={214} text="48 讲不是零散套路，而是 5 条主线的逐级生长" fill={C_MUTED} size={12.5} />
      </g>
    ),
  },

  'system-algebra-leap': {
    title: '代数推理链：从算术数到一般规律',
    caption: '用字母替数字后，同一条分配律统一整式、分式、根式与方程。',
    content: (
      <g>
        <Box x={20} y={40} w={120} h={64} title="具体算术" sub="3+5=5+3" fill="#f1f5f9" stroke={C_SLATE} />
        <Arrow x1={142} y1={72} x2={176} y2={72} color={C_BLUE} />
        <Box x={178} y={40} w={125} h={64} title="字母通式" sub="a+b=b+a" fill="#eff6ff" stroke={C_BLUE} />
        <Arrow x1={305} y1={72} x2={338} y2={72} color={C_PURPLE} />
        <Box x={340} y={32} w={132} h={80} title="分配律统领" sub="整式·分式·根式" fill="#ede9fe" stroke={C_PURPLE} />
        <Arrow x1={474} y1={72} x2={504} y2={72} color={C_ROSE} />
        <Box x={506} y={40} w={80} h={64} title="列方程" sub="逆向求解" fill="#ffe4e6" stroke={C_ROSE} />
        <rect x={45} y={138} width={510} height={64} rx={10} fill="#f8fafc" stroke={C_BLUE} strokeWidth="1.8" strokeDasharray="5 4" />
        <Txt x={300} y={158} text="核心发动机：m(a + b) = ma + mb（正用展开，逆用提公因式）" fill={C_BLUE} size={13} />
        <Txt x={300} y={184} text="算术算“特定一次”，代数算“同类无穷次”" fill={C_MUTED} size={12.5} />
      </g>
    ),
  },

  'system-geometry-chain': {
    title: '几何推理链：从基本事实到定理树',
    caption: '几何不是背图形，而是由运动不变性与基本事实逐层推证。',
    content: (
      <g>
        <Box x={20} y={24} w={175} h={72} title="两条基本事实" sub="两点线段最短 · 同位角相等" fill="#eff6ff" stroke={C_BLUE} />
        <Box x={20} y={120} w={175} h={72} title="刚体运动不变性" sub="平移·翻折·旋转 = 全等" fill="#ede9fe" stroke={C_PURPLE} />
        <Arrow x1={198} y1={60} x2={245} y2={95} color={C_BLUE} />
        <Arrow x1={198} y1={156} x2={245} y2={115} color={C_PURPLE} />
        <Box x={248} y={64} w={146} h={84} title="两大核心工具" sub="三角形内角和 180° + 全等判定" fill="#ffe4e6" stroke={C_ROSE} />
        <Arrow x1={396} y1={106} x2={432} y2={62} color={C_SLATE} />
        <Arrow x1={396} y1={106} x2={432} y2={152} color={C_SLATE} />
        <Box x={434} y={26} w={146} h={66} title="等腰 · 中垂线" sub="勾股定理 a²+b²=c²" fill="#ecfdf5" stroke={C_GREEN} />
        <Box x={434} y={120} w={146} h={66} title="四边形演进树" sub="平行四边形 → 矩菱正" fill="#fef3c7" stroke={C_AMBER} />
        <Txt x={300} y={214} text="由因推果，每一步都要有定义、事实或定理依据" fill={C_MUTED} size={12.5} />
      </g>
    ),
  },

  'system-coord-bridge': {
    title: '数形结合桥：坐标让代数与几何互通',
    caption: '有序数对 (x, y) 变成点，方程 y=kx+b 变成直线，交点即方程组解。',
    content: (
      <g>
        <Box x={22} y={32} w={180} h={46} title="点坐标 P(x, y)" sub="一对有序实数" fill="#eff6ff" stroke={C_BLUE} />
        <Box x={22} y={92} w={180} h={46} title="一次函数 y = kx + b" sub="变量间的线性规律" fill="#ede9fe" stroke={C_PURPLE} />
        <Box x={22} y={152} w={180} h={46} title="二元方程组解" sub="同时满足两式" fill="#ffe4e6" stroke={C_ROSE} />
        <Arrow x1={206} y1={55} x2={275} y2={55} color={C_BLUE} label="翻译" ly={42} />
        <Arrow x1={206} y1={115} x2={275} y2={115} color={C_PURPLE} label="描点连线" ly={102} />
        <Arrow x1={206} y1={175} x2={275} y2={175} color={C_ROSE} label="几何交点" ly={162} />
        <line x1={300} y1={175} x2={560} y2={175} stroke={C_SLATE} strokeWidth="2" />
        <line x1={360} y1={22} x2={360} y2={208} stroke={C_SLATE} strokeWidth="2" />
        <Txt x={552} y={162} text="x" size={12} />
        <Txt x={372} y={28} text="y" size={12} />
        <line x1={320} y1={195} x2={535} y2={42} stroke={C_BLUE} strokeWidth="2.8" />
        <line x1={325} y1={48} x2={540} y2={155} stroke={C_PURPLE} strokeWidth="2.5" strokeDasharray="5 4" />
        <circle cx={434} cy={113} r={5.5} fill={C_ROSE} />
        <Txt x={485} y={96} text="交点 P(x₀, y₀)" fill={C_ROSE} size={12.5} />
      </g>
    ),
  },

  'geo-views-net': {
    title: '立体图形的三视图与展开图',
    caption: '从前/左/上看把三维压成二维平面；展开图沿棱剪开，相对面隔一格。',
    content: (
      <g>
        <polygon points="50,75 130,75 130,155 50,155" fill="#dbeafe" stroke={C_BLUE} strokeWidth="2.2" />
        <polygon points="50,75 82,48 162,48 130,75" fill="#bfdbfe" stroke={C_BLUE} strokeWidth="2.2" />
        <polygon points="130,75 162,48 162,128 130,155" fill="#93c5fd" stroke={C_BLUE} strokeWidth="2.2" />
        <Txt x={105} y={178} text="立体正方体" size={12.5} />
        <Txt x={225} y={40} text="三视图（正/左/俯）" fill={C_PURPLE} size={12.5} />
        <rect x={188} y={62} width={34} height={34} fill="#ede9fe" stroke={C_PURPLE} strokeWidth="2" />
        <rect x={232} y={62} width={34} height={34} fill="#ede9fe" stroke={C_PURPLE} strokeWidth="2" />
        <rect x={210} y={108} width={34} height={34} fill="#ede9fe" stroke={C_PURPLE} strokeWidth="2" />
        <Txt x={205} y={79} text="正" size={11} />
        <Txt x={249} y={79} text="左" size={11} />
        <Txt x={227} y={125} text="俯" size={11} />
        <Arrow x1={282} y1={106} x2={330} y2={106} color={C_ROSE} label="沿棱剪开" ly={90} />
        <rect x={395} y={24} width={44} height={44} fill="#ffe4e6" stroke={C_ROSE} strokeWidth="2" />
        <rect x={351} y={68} width={44} height={44} fill="#dbeafe" stroke={C_BLUE} strokeWidth="2" />
        <rect x={395} y={68} width={44} height={44} fill="#f1f5f9" stroke={C_SLATE} strokeWidth="2" />
        <rect x={439} y={68} width={44} height={44} fill="#dbeafe" stroke={C_BLUE} strokeWidth="2" />
        <rect x={483} y={68} width={44} height={44} fill="#f1f5f9" stroke={C_SLATE} strokeWidth="2" />
        <rect x={395} y={112} width={44} height={44} fill="#ffe4e6" stroke={C_ROSE} strokeWidth="2" />
        <Txt x={417} y={46} text="上" size={12} fill={C_ROSE} />
        <Txt x={417} y={134} text="下" size={12} fill={C_ROSE} />
        <Txt x={373} y={90} text="左" size={12} fill={C_BLUE} />
        <Txt x={461} y={90} text="右" size={12} fill={C_BLUE} />
        <Txt x={445} y={182} text="展开图：同排隔一格必是相对面" fill={C_SLATE} size={12.5} />
      </g>
    ),
  },

  'geo-segment-angle-basics': {
    title: '线段最短、中点与角平分线',
    caption: '两点间线段最短；中点平分线段，角平分线平分角，互余相加 90°、互补 180°。',
    content: (
      <g>
        <path d="M 45 95 Q 150 28 255 95" fill="none" stroke={C_MUTED} strokeWidth="2" strokeDasharray="5 4" />
        <line x1={45} y1={95} x2={255} y2={95} stroke={C_BLUE} strokeWidth="3" />
        <Pt x={45} y={95} label="A" dy={18} color={C_BLUE} />
        <Pt x={150} y={95} label="M(中点)" dy={18} color={C_ROSE} />
        <Pt x={255} y={95} label="B" dy={18} color={C_BLUE} />
        <Txt x={150} y={44} text="绕曲线更长" fill={C_MUTED} size={11.5} />
        <Txt x={150} y={145} text="AM = MB = ½AB（线段最短）" fill={C_SLATE} size={12.5} />
        <line x1={335} y1={145} x2={545} y2={145} stroke={C_BLUE} strokeWidth="2.8" />
        <line x1={335} y1={145} x2={495} y2={35} stroke={C_BLUE} strokeWidth="2.8" />
        <line x1={335} y1={145} x2={535} y2={82} stroke={C_ROSE} strokeWidth="2.5" strokeDasharray="6 4" />
        <Pt x={335} y={145} label="O" dx={-12} dy={4} color={C_SLATE} />
        <Txt x={505} y={32} text="A" fill={C_BLUE} size={12} />
        <Txt x={552} y={82} text="C(平分线)" fill={C_ROSE} size={12} />
        <Txt x={555} y={145} text="B" fill={C_BLUE} size={12} />
        <Txt x={425} y={102} text="∠1" fill={C_ROSE} size={12} />
        <Txt x={440} y={128} text="∠2" fill={C_ROSE} size={12} />
        <Txt x={440} y={185} text="∠1 = ∠2 = ½∠AOB；余角和 90° / 补角和 180°" fill={C_MUTED} size={12} />
      </g>
    ),
  },

  'geo-fzu-parallel': {
    title: '三线八角与 F / Z / U 判定模型',
    caption: '垂线段最短；两直线平行 ⇔ 同位角(F)相等 ⇔ 内错角(Z)相等 ⇔ 同旁内角(U)互补。',
    content: (
      <g>
        <line x1={30} y1={65} x2={250} y2={65} stroke={C_BLUE} strokeWidth="2.8" />
        <line x1={30} y1={145} x2={250} y2={145} stroke={C_BLUE} strokeWidth="2.8" />
        <line x1={90} y1={25} x2={195} y2={185} stroke={C_SLATE} strokeWidth="2.5" />
        <circle cx={116} cy={65} r={4} fill={C_ROSE} />
        <circle cx={169} cy={145} r={4} fill={C_ROSE} />
        <Txt x={135} y={48} text="∠1" fill={C_ROSE} size={12.5} />
        <Txt x={188} y={128} text="∠2" fill={C_ROSE} size={12.5} />
        <Txt x={152} y={82} text="∠3" fill={C_PURPLE} size={12.5} />
        <Txt x={188} y={162} text="∠4" fill={C_GREEN} size={12.5} />
        <line x1={70} y1={65} x2={70} y2={145} stroke={C_AMBER} strokeWidth="2" strokeDasharray="4 3" />
        <RightAngleMark x={70} y={145} dx={1} dy={-1} size={10} color={C_AMBER} />
        <Txt x={52} y={105} text="90°" fill={C_AMBER} size={11} />
        <Box x={280} y={24} w={295} h={48} title="F 型同位角：∠1 = ∠2" sub="位置同上同右，两线平行 ⇔ 相等" fill="#ffe4e6" stroke={C_ROSE} />
        <Box x={280} y={86} w={295} h={48} title="Z 型内错角：∠3 = ∠2" sub="夹在两线间且在截线两侧 ⇔ 相等" fill="#ede9fe" stroke={C_PURPLE} />
        <Box x={280} y={148} w={295} h={48} title="U 型同旁内角：∠3 + ∠4 = 180°" sub="不对：看清是 F/Z(等) 还是 U(互补)" fill="#ecfdf5" stroke={C_GREEN} />
      </g>
    ),
  },

  'geo-tri-180-polygon': {
    title: '三角形内角和 180° 与多边形 (n−2)·180°',
    caption: '过顶点作对边平行线，内错角把三个角拼成平角 180°；外角等于两不相邻内角和。',
    content: (
      <g>
        <line x1={55} y1={45} x2={255} y2={45} stroke={C_PURPLE} strokeWidth="2.5" strokeDasharray="6 4" />
        <polygon points="145,45 65,165 235,165" fill="#eff6ff" stroke={C_BLUE} strokeWidth="2.5" />
        <line x1={235} y1={165} x2={285} y2={165} stroke={C_SLATE} strokeWidth="2" />
        <Pt x={145} y={45} label="A" dy={-14} color={C_BLUE} />
        <Pt x={65} y={165} label="B" dy={16} color={C_BLUE} />
        <Pt x={235} y={165} label="C" dy={16} color={C_BLUE} />
        <Txt x={115} y={58} text="∠B'" fill={C_ROSE} size={11.5} />
        <Txt x={178} y={58} text="∠C'" fill={C_GREEN} size={11.5} />
        <Txt x={95} y={150} text="∠B" fill={C_ROSE} size={11.5} />
        <Txt x={208} y={150} text="∠C" fill={C_GREEN} size={11.5} />
        <Txt x={265} y={150} text="外角=A+B" fill={C_AMBER} size={11} />
        <Txt x={155} y={204} text="平行线挪角成平角：A+B+C = 180°" fill={C_PURPLE} size={12.5} />
        <polygon points="435,28 535,62 515,158 375,158 355,62" fill="#fef3c7" fillOpacity="0.6" stroke={C_AMBER} strokeWidth="2.5" />
        <line x1={435} y1={28} x2={375} y2={158} stroke={C_ROSE} strokeWidth="2" strokeDasharray="5 4" />
        <line x1={435} y1={28} x2={515} y2={158} stroke={C_ROSE} strokeWidth="2" strokeDasharray="5 4" />
        <Txt x={392} y={88} text="①" fill={C_ROSE} />
        <Txt x={445} y={118} text="②" fill={C_ROSE} />
        <Txt x={495} y={88} text="③" fill={C_ROSE} />
        <Txt x={445} y={184} text="n 边形拆成 (n−2) 个三角形" fill={C_SLATE} size={12.5} />
        <Txt x={445} y={206} text="内角和 = (n − 2) × 180°" fill={C_ROSE} size={13} />
      </g>
    ),
  },

  'geo-sss-vs-ssa': {
    title: '为什么 SSS 唯一确定，SSA 却会画重',
    caption: '三边固定只交出唯一顶点；已知“边边角(SSA)”以对边为半径画弧会交出 C₁、C₂ 两点。',
    content: (
      <g>
        <line x1={45} y1={155} x2={225} y2={155} stroke={C_BLUE} strokeWidth="3" />
        <path d="M 102 45 A 120 120 0 0 1 182 95" fill="none" stroke={C_PURPLE} strokeWidth="1.8" strokeDasharray="4 3" />
        <path d="M 155 42 A 110 110 0 0 0 118 98" fill="none" stroke={C_PURPLE} strokeWidth="1.8" strokeDasharray="4 3" />
        <polygon points="45,155 225,155 148,55" fill="#dbeafe" fillOpacity="0.45" stroke={C_BLUE} strokeWidth="2.5" />
        <Pt x={148} y={55} label="C 唯一" dy={-14} color={C_PURPLE} />
        <Txt x={135} y={182} text="SSS / SAS / ASA：形状唯一锁定" fill={C_BLUE} size={12.5} />
        <line x1={320} y1={165} x2={568} y2={165} stroke={C_SLATE} strokeWidth="2.2" />
        <line x1={320} y1={165} x2={410} y2={68} stroke={C_BLUE} strokeWidth="3" />
        <path d="M 382 140 A 96 96 0 0 1 516 172" fill="none" stroke={C_ROSE} strokeWidth="2.2" strokeDasharray="5 4" />
        <line x1={410} y1={68} x2={402} y2={165} stroke={C_ROSE} strokeWidth="2.5" />
        <line x1={410} y1={68} x2={505} y2={165} stroke={C_ROSE} strokeWidth="2.5" />
        <Pt x={320} y={165} label="A" dy={16} color={C_SLATE} />
        <Pt x={410} y={68} label="B" dy={-14} color={C_BLUE} />
        <Pt x={402} y={165} label="C₁" dy={16} color={C_ROSE} />
        <Pt x={505} y={165} label="C₂" dy={16} color={C_ROSE} />
        <Txt x={450} y={198} text="SSA 陷阱：同一边长画弧交射线于 C₁、C₂" fill={C_ROSE} size={12.5} />
      </g>
    ),
  },

  'geo-bisector-perp-isosceles': {
    title: '对称三兄弟：角平分线 · 中垂线 · 等腰三线合一',
    caption: '对称折痕产生等距离：角平分线到两边等距，中垂线到两端等距，等腰底边三线合一。',
    content: (
      <g>
        <line x1={25} y1={145} x2={168} y2={145} stroke={C_BLUE} strokeWidth="2.2" />
        <line x1={25} y1={145} x2={145} y2={42} stroke={C_BLUE} strokeWidth="2.2" />
        <line x1={25} y1={145} x2={162} y2={82} stroke={C_PURPLE} strokeWidth="2" strokeDasharray="5 4" />
        <circle cx={116} cy={103} r={4} fill={C_ROSE} />
        <line x1={116} y1={103} x2={116} y2={145} stroke={C_ROSE} strokeWidth="2" />
        <line x1={116} y1={103} x2={89} y2={88} stroke={C_ROSE} strokeWidth="2" />
        <Txt x={98} y={180} text="PD = PE（到两边等距）" fill={C_BLUE} size={11.5} />
        <line x1={222} y1={145} x2={362} y2={145} stroke={C_BLUE} strokeWidth="2.5" />
        <line x1={292} y1={35} x2={292} y2={162} stroke={C_PURPLE} strokeWidth="2" strokeDasharray="5 4" />
        <line x1={292} y1={62} x2={222} y2={145} stroke={C_ROSE} strokeWidth="2" />
        <line x1={292} y1={62} x2={362} y2={145} stroke={C_ROSE} strokeWidth="2" />
        <RightAngleMark x={292} y={145} dx={1} dy={-1} size={9} color={C_PURPLE} />
        <Pt x={292} y={62} label="P" dy={-14} color={C_ROSE} />
        <Txt x={292} y={180} text="PA = PB（到两端等距）" fill={C_PURPLE} size={11.5} />
        <polygon points="495,38 425,152 565,152" fill="#ecfdf5" stroke={C_GREEN} strokeWidth="2.5" />
        <line x1={495} y1={38} x2={495} y2={152} stroke={C_ROSE} strokeWidth="2.2" strokeDasharray="5 4" />
        <RightAngleMark x={495} y={152} dx={1} dy={-1} size={9} color={C_ROSE} />
        <Txt x={450} y={96} text="=" fill={C_GREEN} size={13} />
        <Txt x={540} y={96} text="=" fill={C_GREEN} size={13} />
        <Txt x={495} y={180} text="AB=AC ⇒ 三线合一" fill={C_GREEN} size={11.5} />
        <Txt x={300} y={210} text="共同本质：轴对称翻折，左右完全重合（HL 全等）" fill={C_MUTED} size={12} />
      </g>
    ),
  },

  'geo-heron-pythagoras': {
    title: '化折为直（将军饮马）与面积拼图（勾股定理）',
    caption: '对称把折线拉直求最短；赵爽弦图用同一正方形的两种面积切法推出 a²+b²=c²。',
    content: (
      <g>
        <line x1={25} y1={122} x2={260} y2={122} stroke={C_BLUE} strokeWidth="2.5" />
        <Txt x={238} y={108} text="河岸 l" fill={C_BLUE} size={11.5} />
        <line x1={70} y1={52} x2={70} y2={192} stroke={C_PURPLE} strokeWidth="1.6" strokeDasharray="4 3" />
        <line x1={70} y1={52} x2={132} y2={122} stroke={C_SLATE} strokeWidth="2" strokeDasharray="5 4" />
        <line x1={70} y1={192} x2={220} y2={58} stroke={C_ROSE} strokeWidth="2.8" />
        <Pt x={70} y={52} label="A" dx={-14} dy={0} color={C_BLUE} />
        <Pt x={70} y={192} label="A'" dx={-16} dy={0} color={C_PURPLE} />
        <Pt x={220} y={58} label="B" dx={12} dy={0} color={C_BLUE} />
        <Pt x={148} y={122} label="P(最优)" dx={16} dy={16} color={C_ROSE} />
        <Txt x={142} y={212} text="PA + PB = A'B 最短" fill={C_ROSE} size={12} />
        <rect x={340} y={24} width={160} height={160} fill="#fef3c7" stroke={C_AMBER} strokeWidth="2.5" />
        <polygon points="392,24 500,76 448,184 340,132" fill="#dbeafe" stroke={C_BLUE} strokeWidth="2.5" />
        <Txt x={420} y={104} text="c²" size={18} fill={C_BLUE} />
        <Txt x={364} y={62} text="ab/2" size={11} fill={C_AMBER} />
        <Txt x={476} y={48} text="ab/2" size={11} fill={C_AMBER} />
        <Txt x={476} y={156} text="ab/2" size={11} fill={C_AMBER} />
        <Txt x={364} y={162} text="ab/2" size={11} fill={C_AMBER} />
        <Txt x={420} y={208} text="(a+b)² = 2ab + c² ⇒ a² + b² = c²" fill={C_SLATE} size={12.5} />
      </g>
    ),
  },

  'geo-quad-tree-midline': {
    title: '四边形家族演进树与三角形中位线',
    caption: '给平行四边形加“角 90°”得矩形、加“邻边等”得菱形、兼得为正方形；倍长中位线化出平行四边形。',
    content: (
      <g>
        <Box x={78} y={16} w={132} h={40} title="平行四边形" sub="两组对边平行" fill="#eff6ff" stroke={C_BLUE} />
        <Arrow x1={120} y1={58} x2={76} y2={88} color={C_PURPLE} label="∠=90°" lx={72} ly={72} />
        <Arrow x1={168} y1={58} x2={214} y2={88} color={C_ROSE} label="邻边等" lx={218} ly={72} />
        <Box x={18} y={90} w={110} h={40} title="矩形" sub="对角线相等" fill="#ede9fe" stroke={C_PURPLE} />
        <Box x={160} y={90} w={110} h={40} title="菱形" sub="对角线垂直" fill="#ffe4e6" stroke={C_ROSE} />
        <Arrow x1={76} y1={132} x2={122} y2={160} color={C_PURPLE} />
        <Arrow x1={214} y1={132} x2={168} y2={160} color={C_ROSE} />
        <Box x={84} y={162} w={120} h={42} title="正方形" sub="兼具矩形+菱形" fill="#fef3c7" stroke={C_AMBER} />
        <polygon points="405,36 330,156 500,156" fill="#ecfdf5" stroke={C_GREEN} strokeWidth="2.5" />
        <line x1={367.5} y1={96} x2={452.5} y2={96} stroke={C_ROSE} strokeWidth="2.8" />
        <line x1={452.5} y1={96} x2={537.5} y2={96} stroke={C_PURPLE} strokeWidth="2" strokeDasharray="5 4" />
        <line x1={537.5} y1={96} x2={500} y2={156} stroke={C_PURPLE} strokeWidth="2" strokeDasharray="5 4" />
        <Pt x={405} y={36} label="A" dy={-14} color={C_GREEN} />
        <Pt x={330} y={156} label="B" dy={16} color={C_GREEN} />
        <Pt x={500} y={156} label="C" dy={16} color={C_GREEN} />
        <Pt x={367.5} y={96} label="D" dx={-14} dy={0} color={C_ROSE} />
        <Pt x={452.5} y={96} label="E" dx={4} dy={-14} color={C_ROSE} />
        <Txt x={445} y={194} text="中位线 DE ∥ BC 且 DE = ½BC" fill={C_ROSE} size={12.5} />
      </g>
    ),
  },

  'fn-coord-area-mapping': {
    title: '坐标系定位、平移与割补法求面积',
    caption: '到 x 轴看 |y|、到 y 轴看 |x|；平移口诀“右加左减 x，上加下减 y”；斜三角形用外接矩形减空白。',
    content: (
      <g>
        <line x1={35} y1={155} x2={275} y2={155} stroke={C_SLATE} strokeWidth="2" />
        <line x1={125} y1={24} x2={125} y2={192} stroke={C_SLATE} strokeWidth="2" />
        <Txt x={270} y={142} text="x" size={12} />
        <Txt x={136} y={28} text="y" size={12} />
        <line x1={125} y1={65} x2={225} y2={65} stroke={C_BLUE} strokeWidth="2" strokeDasharray="4 3" />
        <line x1={225} y1={65} x2={225} y2={155} stroke={C_ROSE} strokeWidth="2" strokeDasharray="4 3" />
        <Pt x={225} y={65} label="P(x, y)" dy={-14} color={C_PURPLE} />
        <Txt x={175} y={52} text="|x| 距 y 轴" fill={C_BLUE} size={11} />
        <Txt x={252} y={110} text="|y|" fill={C_ROSE} size={11} />
        <Txt x={155} y={210} text="平移 (x,y) → (x+a, y+b)" fill={C_PURPLE} size={12} />
        <rect x={345} y={38} width={200} height={135} fill="#fef3c7" fillOpacity="0.45" stroke={C_AMBER} strokeWidth="2" strokeDasharray="5 4" />
        <polygon points="345,173 545,98 425,38" fill="#dbeafe" stroke={C_BLUE} strokeWidth="2.5" />
        <Pt x={345} y={173} label="A" dx={-12} dy={8} color={C_BLUE} />
        <Pt x={545} y={98} label="B" dx={12} dy={0} color={C_BLUE} />
        <Pt x={425} y={38} label="C" dy={-14} color={C_BLUE} />
        <Txt x={445} y={112} text="S△ABC" fill={C_BLUE} size={14} />
        <Txt x={445} y={196} text="割补法：外接矩形面积 − 3个角直角△" fill={C_ROSE} size={12} />
      </g>
    ),
  },

  'fn-slope-intersection': {
    title: '一次函数：k 是每步阶梯，b 是起点，交点即阈值',
    caption: 'x 每加 1，y 固定变 k，步步等高差必连成直线；两线交点把方案分成左右两段。',
    content: (
      <g>
        <line x1={35} y1={172} x2={270} y2={172} stroke={C_SLATE} strokeWidth="2" />
        <line x1={75} y1={24} x2={75} y2={195} stroke={C_SLATE} strokeWidth="2" />
        <line x1={55} y1={148} x2={258} y2={42} stroke={C_BLUE} strokeWidth="3" />
        <line x1={115} y1={116} x2={165} y2={116} stroke={C_PURPLE} strokeWidth="2" />
        <line x1={165} y1={116} x2={165} y2={90} stroke={C_ROSE} strokeWidth="2.5" />
        <line x1={165} y1={90} x2={215} y2={90} stroke={C_PURPLE} strokeWidth="2" />
        <line x1={215} y1={90} x2={215} y2={64} stroke={C_ROSE} strokeWidth="2.5" />
        <circle cx={75} cy={137} r={5} fill={C_AMBER} />
        <Txt x={54} y={125} text="b" fill={C_AMBER} size={12.5} />
        <Txt x={140} y={130} text="+1" fill={C_PURPLE} size={11} />
        <Txt x={180} y={103} text="k" fill={C_ROSE} size={11.5} />
        <Txt x={150} y={210} text="Δx=1 → Δy=k 恒定 → 必成直线" fill={C_BLUE} size={12} />
        <line x1={325} y1={172} x2={570} y2={172} stroke={C_SLATE} strokeWidth="2" />
        <line x1={345} y1={24} x2={345} y2={195} stroke={C_SLATE} strokeWidth="2" />
        <line x1={345} y1={155} x2={555} y2={52} stroke={C_BLUE} strokeWidth="2.5" />
        <line x1={345} y1={120} x2={555} y2={108} stroke={C_GREEN} strokeWidth="2.5" />
        <line x1={432} y1={114} x2={432} y2={172} stroke={C_ROSE} strokeWidth="2" strokeDasharray="4 3" />
        <circle cx={432} cy={114} r={5.5} fill={C_ROSE} />
        <Txt x={432} y={188} text="临界点 x₀" fill={C_ROSE} size={12} />
        <Txt x={390} y={44} text="x<x₀ 方案1省" fill={C_BLUE} size={11.5} />
        <Txt x={515} y={44} text="x>x₀ 方案2省" fill={C_GREEN} size={11.5} />
      </g>
    ),
  },

  'stat-box-variance': {
    title: '统计双视角：中心位置 + 分散波动',
    caption: '直方图面积表示频数；箱线图用四分位数看 5 数分布；方差测量各数到均值平方距离的平均值。',
    content: (
      <g>
        <rect x={26} y={110} width={38} height={60} fill="#dbeafe" stroke={C_BLUE} strokeWidth="2" />
        <rect x={64} y={55} width={38} height={115} fill="#93c5fd" stroke={C_BLUE} strokeWidth="2" />
        <rect x={102} y={85} width={38} height={85} fill="#dbeafe" stroke={C_BLUE} strokeWidth="2" />
        <Txt x={83} y={36} text="面积 = 频数" fill={C_BLUE} size={12} />
        <Txt x={83} y={190} text="高 = 频数÷组距" fill={C_MUTED} size={11} />
        <line x1={210} y1={115} x2={375} y2={115} stroke={C_SLATE} strokeWidth="2.2" />
        <line x1={210} y1={98} x2={210} y2={132} stroke={C_SLATE} strokeWidth="2.2" />
        <line x1={375} y1={98} x2={375} y2={132} stroke={C_SLATE} strokeWidth="2.2" />
        <rect x={245} y={82} width={92} height={66} fill="#ede9fe" stroke={C_PURPLE} strokeWidth="2.5" />
        <line x1={288} y1={82} x2={288} y2={148} stroke={C_ROSE} strokeWidth="3" />
        <Txt x={245} y={66} text="Q₁" fill={C_PURPLE} size={11.5} />
        <Txt x={288} y={66} text="中位" fill={C_ROSE} size={11.5} />
        <Txt x={337} y={66} text="Q₃" fill={C_PURPLE} size={11.5} />
        <Txt x={292} y={190} text="箱线图 IQR = Q₃ − Q₁" fill={C_PURPLE} size={11.5} />
        <line x1={420} y1={115} x2={578} y2={115} stroke={C_ROSE} strokeWidth="2.5" strokeDasharray="5 4" />
        <Txt x={546} y={98} text="均值 x̄" fill={C_ROSE} size={11.5} />
        <line x1={445} y1={115} x2={445} y2={58} stroke={C_GREEN} strokeWidth="2.5" />
        <circle cx={445} cy={58} r={4.5} fill={C_GREEN} />
        <line x1={485} y1={115} x2={485} y2={155} stroke={C_GREEN} strokeWidth="2.5" />
        <circle cx={485} cy={155} r={4.5} fill={C_GREEN} />
        <line x1={525} y1={115} x2={525} y2={76} stroke={C_GREEN} strokeWidth="2.5" />
        <circle cx={525} cy={76} r={4.5} fill={C_GREEN} />
        <Txt x={500} y={190} text="方差 s² = 离差平方平均" fill={C_GREEN} size={11.5} />
      </g>
    ),
  },

  'diag-breakpoint-chain': {
    title: '错题断点逆向追溯链',
    caption: '表层失分往往卡在前置概念或运算习惯，顺着知识链回溯一次补齐根源。',
    content: (
      <g>
        <Box x={24} y={62} w={132} h={72} title="表层错题症状" sub="如应用题列错式" fill="#ffe4e6" stroke={C_ROSE} />
        <Arrow x1={158} y1={98} x2={196} y2={98} color={C_ROSE} label="回溯" ly={82} />
        <Box x={198} y={62} w={132} h={72} title="中游迁移断点" sub="如去括号/消元错" fill="#fef3c7" stroke={C_AMBER} />
        <Arrow x1={332} y1={98} x2={370} y2={98} color={C_PURPLE} label="找根源" ly={82} />
        <Box x={372} y={54} w={204} h={88} title="底层根源讲次" sub="回到概念定义+例题变式闭环" fill="#ecfdf5" stroke={C_GREEN} />
        <Txt x={300} y={182} text="1. 找知识断点 → 2. 回溯前置讲次 → 3. 同类两题过关再前进" fill={C_SLATE} size={12.5} />
      </g>
    ),
  },
}
