
const DOMAINS = {
  d1: { name: '数与运算', color: 'var(--d1)', soft: 'var(--d1-soft)', desc: '整数、小数、分数的意义、位值与四则运算一致性' },
  d2: { name: '数量关系与量', color: 'var(--d2)', soft: 'var(--d2-soft)', desc: '常见计量单位、典型应用题建模、方程与比和比例' },
  d3: { name: '图形与几何', color: 'var(--d3)', soft: 'var(--d3-soft)', desc: '平面与立体图形认识、周长面积体积测量、运动与位置' },
  d4: { name: '统计、概率与思维', color: 'var(--d4)', soft: 'var(--d4-soft)', desc: '数据统计图表、平均数、可能性与数学思想方法' }
};

const VOLS = [
  ['g01-s1','一上'], ['g01-s2','一下'], ['g02-s1','二上'], ['g02-s2','二下'],
  ['g03-s1','三上'], ['g03-s2','三下'], ['g04-s1','四上'], ['g04-s2','四下'],
  ['g05-s1','五上'], ['g05-s2','五下'], ['g06-s1','六上'], ['g06-s2','六下'],
  ['all-gen','跨册通识']
];

const LAB_META = {
  tenframe:   { grade: '1年级', dom: 'd1', title: '🔴 凑十法十格阵实验台', desc: '调节两个加数，一键把右边的圆片移到左边十格阵凑满 10，一眼看懂 20 以内进位加。', mission: '把左加数调到 8、右加数调到 5，点击「凑成 10」，看看 5 被拆成了哪两个数？', sample: 'm1-06-03-add-sub-within-20' },
  placevalue: { grade: '1~4年级', dom: 'd1', title: '🧮 十进制数位计数器', desc: '点击千/百/十/个/十分位拨珠，体验「满十进一」，看清同一个数字在不同数位的真实大小。', mission: '连续点击「个位 +1」直到第 10 颗珠子，观察十位是怎么自动进 1 的。', sample: 'm1-01-05-decimal-position' },
  remainder:  { grade: '2~3年级', dom: 'd1', title: '🍬 有余数除法分糖果台', desc: '调节糖果总数和每袋颗数，直观装袋并验证「余数为什么必须比除数小」。', mission: '把每袋颗数固定为 5，把糖果总数从 17 慢慢拖到 20，看看余数到达 5 时发生了什么？', sample: 'm1-06-09-division-with-remainder' },
  fraction:   { grade: '3~5年级', dom: 'd1', title: '🍕 等值分数切片实验台', desc: '拖动分子、分母与切细倍数，用圆饼和分数条直观理解等值分数与通分约分。', mission: '保持 3/4 不变，依次点击 ×2、×3、×4，观察橙色竖线有没有移动？', sample: 'm1-01-09-fraction-meaning-and-property' },
  fdp:        { grade: '5~6年级', dom: 'd1', title: '🔄 分数·小数·百分数互化三联台', desc: '用百格图、数轴与三联互化卡片同步联动，直观打通分数、小数与百分数的等价关系（含循环小数近似）。', mission: '依次点击 1/4、3/8、1/3 快捷按钮，观察百格图、数轴锚点与「小数点右移两位加 %」如何同步联动！', sample: 'm1-03-03-fraction-decimal-percent-convert' },
  angle:      { grade: '3~4年级', dom: 'd3', title: '📐 量角器与角的分类台', desc: '拖动射线角度 0°~360°，实时读出量角器度数并自动判定锐角/直角/钝角/平角/周角。', mission: '从 85° 滑到 95° 再到 180°，观察角在 90° 和 180° 两个分界点上的形态变化。', sample: 'm2-01-03-lines-and-angles' },
  area:       { grade: '5年级', dom: 'd3', title: '✂️ 平面图形割补面积台', desc: '滑动割补进度条，把平行四边形剪拼成长方形，把两个三角形拼成平行四边形。', mission: '把「割补进度」从 0% 拖到 100%，再切到三角形模式，看看为什么要「÷ 2」。', sample: 'm2-01-08-polygon-area' },
  circle:     { grade: '6年级', dom: 'd3', title: '⭕ 化圆为方面积推导台', desc: '把圆切成 4 / 8 / 16 / 32 份扇形并展开拼合，亲眼看它越来越像长方形（πr × r）。', mission: '在展开状态下依次切换 4 份 → 8 份 → 32 份，观察波浪边如何一步步变直！', sample: 'm2-01-11-circle-circumference-and-area' },
  solid:      { grade: '5年级', dom: 'd3', title: '🧊 立体体积逐层堆叠台', desc: '调节长、宽、高，逐层堆叠 1 立方厘米小正方体，直观理解 V = 长×宽×高。', mission: '固定长 4、宽 3，把层数从 1 层拖到 4 层，数数总块数每次增加几个？', sample: 'm2-02-03-cuboid' },
  balance:    { grade: '5年级', dom: 'd2', title: '⚖️ 天平解方程实验台', desc: '往天平两边同减、同除，亲手体会等式性质如何一步步把未知数 x 单独留在一边。', mission: '依次点击「两边同减 3」和「两边同除以 2」，观察天平为什么始终保持水平。', sample: 'm1-08-01-letters-and-equation' },
  chicken:    { grade: '4~6年级', dom: 'd2', title: '🐔 鸡兔同笼一键抬脚台', desc: '自由调节头数与兔子数，按下「全部抬起 2 只脚」瞬间看清地上剩下的脚全属于兔子。', mission: '先按「全部抬起 2 只脚」，再把兔子数从 4 只调到 6 只，看地上多出几只脚？', sample: 'm1-07-07-chicken-rabbit' },
  motion:     { grade: '4~6年级', dom: 'd2', title: '🚗 相遇与追及行程动画台', desc: '切换「相向相遇 / 同向追及」，拖动时间进度条看两车路程和与路程差的实时变化。', mission: '拖动时间进度条到 50% 和 100%，再切到「同向追及」对比速度和与速度差。', sample: 'm1-07-10-meeting-and-chasing' },
  average:    { grade: '4年级', dom: 'd4', title: '📊 平均数移多补少实验台', desc: '自由拖动 4 根柱子高度，一键「移多补少」看水平线拉平，体会极端值如何拉偏平均数。', mission: '把第 1 组拖到 12（极端大数），再点「移多补少」，看看平均红线被拉高了多少！', sample: 'm3-03-01-average-meaning' },
  tree:       { grade: '5年级', dom: 'd2', title: '🌳 植树问题「段数与棵数」动态台', desc: '切换两端都栽、只栽一端、两端不栽与封闭圆形，一眼看清段数与棵数 +1 / −1 的本质。', mission: '把路长设为 60 米、间距 10 米（6 段），依次切换 4 种栽法，看看棵数怎么从 7 变到 5 再变回 6！', sample: 'm1-07-09-tree-planting' },
  clock:      { grade: '1~3年级', dom: 'd2', title: '🕒 时钟指针与 24 时计时法台', desc: '拖动一天中的时间，联动钟面时针/分针夹角与 12 时/24 时计时法转换规则。', mission: '点击「下午 3:45」，观察钟面时针已走过 3 与 4 之间大半格，且 24 时计时法为什么要 +12！', sample: 'm1-10-02-time-units-and-24h' },
  sieve:      { grade: '5年级', dom: 'd1', title: '🔢 质数筛法与公因数/公倍数台', desc: '用维恩图拆解两数的质因数求最大公因数与最小公倍数，并在 1~50 数表上高亮质数与 2/3/5 倍数。', mission: '把 A 设为 12、B 设为 18，看看公共交集里的质因数乘积是不是正好等于最大公因数 6！', sample: 'm1-05-01-factors-multiples-and-gcd-lcm' },
  sumdiff:    { grade: '3~4年级', dom: 'd2', title: '📏 和差、和倍与差倍线段图台', desc: '用等分线段图动态演示和差补齐与和倍/差倍找「1 份量」，彻底掌握小学应用题核心画图法。', mission: '在和差模式下把和设为 30、差设为 6，观察把小数「补上 6」后为什么正好是 2 个大数！', sample: 'm1-07-03-sum-difference-multiple-problems' },
  gridpos:    { grade: '4~5年级', dom: 'd3', title: '🧭 数对坐标与轴对称平移台', desc: '拖动列与行强化「先列后行」规则，一键演示网格平移与关于中轴对称的坐标变化。', mission: '把点 A 移到第 3 列第 4 行 (3, 4)，再点「向右移 2 格」，看看列变了还是行变了？', sample: 'm2-04-01-position-and-route' },
  venn:       { grade: '3~6年级', dom: 'd4', title: '🫧 集合重叠（容斥）与抽屉原理台', desc: '拖动重叠人数验证 A + B − 重叠 = 总人数，并切到抽屉原理直观演练「最不利平均分球」。', mission: '把语文 12 人、数学 10 人、重叠从 0 拖到 5，看看总人数为什么每次减少 1 人！', sample: 'm4-03-02-permutation-and-set-overlap' },
  norm:       { grade: '3~4年级', dom: 'd2', title: '🧱 归一与归总方块守恒台', desc: '切换「归一（先求 1 份）」与「归总（先求总量）」，用等大积木块直观理解不变量。', mission: '切到「归总」模式，把每盒颗数从 6 调到 9，观察总块数 36 没变时盒数如何从 6 盒变成 4 盒！', sample: 'm1-07-04-normalization-problems' },
  age:        { grade: '3~5年级', dom: 'd2', title: '🎂 年龄差不变时间轴实验台', desc: '拖动时间滑块穿越过去与未来，亲眼看两人年龄条齐步移动、年龄差永远锁定而倍数逐年缩小。', mission: '把时间从「今年」一路拖到「+24 年后」，观察年龄差有没有变？妈妈是孩子的几倍怎么变了？', sample: 'm1-07-05-age-problem' },
  surplus:    { grade: '4~5年级', dom: 'd2', title: '🎁 盈亏分物对比实验台', desc: '对比两种分糖方案的「多出（盈）」与「不够（亏）」，直观推导 人数 = (盈 + 亏) ÷ 两次分配差。', mission: '把方案一设为每人 4 颗、方案二设为每人 6 颗，看看多出来的总糖果差为什么刚好等于每人多分的 2 颗 × 人数！', sample: 'm1-07-08-surplus-deficit' },
  train:      { grade: '5~6年级', dom: 'd2', title: '🚂 火车过桥与错车动态演示台', desc: '拖动时间进度条，盯住车头从上桥到车尾完全离桥，高亮多走的一个车身长，并支持双车错车演示。', mission: '把进度条从 0% 慢慢拖到 100%，看看车头冲出桥尾那一刻，车身还剩多少留在桥上！', sample: 'm1-07-14-train-bridge' },
  boat:       { grade: '5~6年级', dom: 'd2', title: '⛵ 流水行舟速度叠加实验台', desc: '调节静水船速与水流速度，切换顺水推背与逆水顶风，同步验证「顺逆速度差 = 2 倍水速」。', mission: '保持静水船速 20、水速 4，来回切换顺水与逆水，看看顺速 24 与逆速 16 之间隔着几个水速！', sample: 'm1-07-15-boat-in-current' },
  clockchase: { grade: '5~6年级', dom: 'd2', title: '⏱️ 时钟环形跑道追及实验台', desc: '圆盘钟面与拉直 360° 跑道双视图同步联动，一键定位「重合 / 成直角 / 成直线」精准带分数时刻。', mission: '选 3 时整出发，依次点击「首次重合」「首次成直线」，观察下方 360° 跑道上分针怎么追上并反超时针！', sample: 'm1-07-16-clock-chase' },
  pipe:       { grade: '6年级', dom: 'd2', title: '🚰 工程蓄水池与效率进度台', desc: '支持「双队合作」「中途离场/提速」「进水排水同开」三模式，用动态水位与进度条看清正负净效率。', mission: '切到「进水排水同开」，把进水设为 4 小时、排水设为 6 小时，观察每小时净进水为什么是 1/12！', sample: 'm1-07-11-engineering' },
  cow:        { grade: '6年级', dom: 'd2', title: '🐄 牛吃草动态草场分队实验台', desc: '把牛群自动分成「专吃每日新草队」与「专吃原有老草队」，动态推演几天吃完或何时永远吃不完。', mission: '保持原有草 72 份、每日长草 15 份，把牛数从 21 头降到 15 头，看看为什么会触发「永远吃不完」！', sample: 'm1-07-17-cow-grazing' },
  conc:       { grade: '6年级', dom: 'd2', title: '🧪 盐水烧杯稀释/加盐/混合台', desc: '可视化透明烧杯液位与溶质颗粒层，支持加水稀释、加盐增浓与两杯混合，实时锁定「谁没变」。', mission: '在「加水稀释」模式下把加水量从 0 拖到 100 克，观察蓝色盐层厚度有没有变？浓度降到了多少？', sample: 'm1-07-13-concentration' },
  profit:     { grade: '6年级', dom: 'd2', title: '💰 进价·标价·折扣·利润阶梯台', desc: '滑动进价、加价率与折扣，阶梯柱状图实时对比售价与成本，直观破解「先涨 20% 再打八折为何亏本」。', mission: '把进价设为 100 元、加价 +20%（标价 120 元），再打 8 折，看看最后是赚了还是亏了 4 元！', sample: 'm1-07-12-profit-interest' },
  cycle:      { grade: '3~5年级', dom: 'd4', title: '🚩 彩旗与星期循环周期定位台', desc: '设定周期长度与目标序号 N，彩色循环带高亮余数落点，直观验证「余几看第几个，整除看最后一个」。', mission: '把周期设为 4，把目标第 N 面旗从 15 拖到 16，观察余数从 3 变 0 时落点为什么是第 4 面！', sample: 'm4-02-01-pattern-arith-sequence-cycle' }
};

const LAB_BRIDGE = {
  "m1-01-02-num-1-to-20": "十几就是「1 个十和几个一」；把右边圆片凑满左边 10 格，一眼看清 11~20 的十进制结构。",
  "m1-06-02-add-sub-within-5": "把两堆圆片摆进十格阵，看得见摸得着地数清「合起来是多少（加）」和「拿走后剩多少（减）」。",
  "m1-06-03-add-sub-within-20": "20 以内进位加的核心就是「凑十法」；点击把右边圆片搬进左边补满 10 格，瞬间看懂拆数凑十。",
  "m1-06-04-add-sub-within-100": "100 以内进位加的个位计算（如 28 + 5）本质仍是「凑满 10 向前进 1」；先在十格阵练熟凑十直觉。",
  "m1-01-03-num-composition-100": "几十几就是「几个十和几个一」；在计数器上拨动十位与个位珠子，亲眼看个位满 10 颗如何变十位 1 颗。",
  "m1-01-04-num-10000-rw": "万以内数的读法和写法全靠「数位对齐」；拨动千/百/十/个位珠子，看清中间哪一位空着就要写 0 占位。",
  "m1-01-05-decimal-position": "十进制计数法的精髓就是「满十进一」；连续点击计数器加 1，实时观察相邻数位 10 倍进率联动。",
  "m1-01-07-decimal-intro-and-meaning": "小数其实是十进制数位表往右边延伸出的「十分位」；拨动十分位珠子满 10 颗，亲眼看它进成 1 个「一」。",
  "m1-01-08-big-number": "亿以内大数只是把「个、十、百、千」四位一分级；在数位计数器里理解透位值，大数分级读写就水到渠成。",
  "m1-02-01-number-read-write": "无论整数还是小数，读写的关键都在「每个数字站在哪个数位上」；拨珠对照读数，彻底告别漏写占位 0。",
  "m1-06-08-add-sub-10000-written": "万以内笔算加减为什么必须「相同数位对齐、满十进一」？用计数器拨珠把竖式背后的进退位变成动画。",
  "m1-06-16-decimal-add-sub": "小数加减法要求「小数点对齐」，其实就是让个位对个位、十分位对十分位；在计数器上对齐拨珠一看就懂。",
  "m1-06-06-division-intro-and-quotient": "除法就是「每袋装同样多，能装几袋」的公平分物；调节糖果总数和每袋颗数，一眼看清刚好分完的商。",
  "m1-06-09-division-with-remainder": "把糖果一袋一袋装满，剩下的不够再装 1 袋就是余数——亲手调总数就能验证「余数为什么必须小于除数」。",
  "m1-06-12-division-multi-digit": "多位数笔算除法每试商一步，都要检查「余数是不是比除数小」；用分糖果台直观理解商和余数的联动关系。",
  "m1-01-06-fraction-intro-and-division": "把 1 块披萨平均切成几份、拿走几份，就是分数；切片台把「分子 ÷ 分母」的分物过程直接画出来。",
  "m1-01-09-fraction-meaning-and-property": "分子分母同时乘同一个数，切片变细但涂色面积丝毫不变——拖动切细倍数，用橙色标尺验证分数基本性质。",
  "m1-04-01-compare-numbers": "比分数大小最怕被「分母变大」迷惑；用等值分数切片台把分数切细通分，对照橙色标尺一眼比出谁更大。",
  "m1-06-18-fraction-add-sub": "异分母分数加减为什么必须先通分？用切片台把不同大小的披萨块切成「一样大的小块」，才能直接相加减。",
  "m1-06-19-fraction-mult-and-div": "分数乘除本质是在「切分出来的份数上再切分」；用切片台看清每一小份占整体的几分之几，算理更透彻。",
  "m1-01-10-percentage-meaning": "百分数就是「把整体固定切成 100 格，看涂了几格」；用百格图与三联台直观感受百分比的占比大小。",
  "m1-03-03-fraction-decimal-percent-convert": "分数、小数与百分数其实是数轴上同一个点的 3 种写法；通过百格图、三联卡片和数轴同步联动，一键打通互化。",
  "m2-01-03-lines-and-angles": "角的大小只跟两条射线张开的叉口有关、跟边长短无关；拖动量角器射线，实时读数并区分锐/直/钝/平/周角。",
  "m2-01-07-triangle": "三角形按最大角分成锐角、直角、钝角三角形；拖动量角器越过 90° 分界线，立刻摸清这三类三角形的判定界限。",
  "m2-01-05-area-and-rect-area": "长方形面积（长 × 宽）是一切多边形面积公式的「老祖宗」；滑动割补进度条看其他图形如何全部变回长方形。",
  "m2-01-06-parallel-perpendicular-quadrilateral": "平行四边形的高是两条平行对边之间的垂直距离；拖动割补台沿着高剪开平移，亲眼看清「高」为什么这么关键。",
  "m2-01-08-polygon-area": "直接用剪拼动画把平行四边形变成长方形、把两个完全一样的三角形拼成平行四边形，公式再也不用死记硬背。",
  "m2-01-09-composite-irregular-area": "求组合图形面积的核心大法就是「割（拆开算）」与「补（拼齐算）」；在割补台里反复体会等积变形思想。",
  "m2-01-10-circle-features-and-sector": "把圆按半径切成 4、8、16、32 块完全一样的扇形，直观认识半径、弧与扇形如何共同组成一个完整的圆。",
  "m2-01-11-circle-circumference-and-area": "化圆为方是推导圆面积 S = πr² 的灵魂；把圆切得越细再展开拼合，波浪边越直，长 = πr、宽 = r 一目了然。",
  "m2-02-01-solid-shapes-intro": "立体图形和平面图形最大的区别在于「有长、宽、高三个方向」；调节三维积木堆叠，建立真正的立体空间感。",
  "m2-02-03-cuboid": "长方体体积为什么等于 长 × 宽 × 高？先铺一层（长 × 宽个小正方体），再一层一层往上叠（× 高），数块就懂。",
  "m2-02-04-volume-and-irregular-volume": "体积就是「图形里能装下多少个 1 立方厘米的小正方体」；通过逐层堆叠直观建立 1 立方单位的量感。",
  "m2-02-05-cylinder-cone-and-surface": "圆柱和长方体都属于直柱体，体积都遵循「底面积 × 高（一层面积 × 层数）」；先用堆叠台吃透逐层累加思想。",
  "m2-02-06-cylinder-and-cone-volume": "无论长方体还是圆柱，只要上下一样粗，体积都是「一层铺多少 × 一共几层」；在堆叠台直观体会底面积 × 高。",
  "m1-08-01-letters-and-equation": "方程的本质就是一架「左右永远平衡的天平」；亲手在两边同减、同除，体会等式性质如何一步步解出未知数 x。",
  "m1-08-02-equation-word-problem": "列方程解应用题的关键是找准「左右相等的天平关系」；先用天平实验台演练两边同减同除、把 x 单独留在一边的步骤，解方程不再移错符号。",
  "m1-09-01-ratio-and-proportion": "解比例（外项积 = 内项积）本质上就是解方程；用天平同乘同除保持平衡的直觉，能帮你稳稳掌握比例求解。",
  "m1-09-02-scale-allocation-lever": "杠杆平衡（左重 × 左臂 = 右重 × 右臂）与天平平衡一脉相承；在天平实验台体会两边等量代换的平衡思维。",
  "m3-02-01-bar-and-line-chart": "条形统计图的高低柱子一眼就能看出数据差距；拖动柱高并点「拉平水面」，直观体会统计图与平均数的联动。",
  "m3-03-01-average-meaning": "平均数不是冷冰冰的除法，而是「移多补少、把高低不平的柱子削峰填谷拉成同一条水平线」。",
  "m1-10-01-measure-units-and-denominate": "时间是小学唯一不按十进制、而是按「60 进制」换算的计量单位；转动钟面感受 1 时 = 60 分的特殊进率。",
  "m1-10-02-time-units-and-24h": "拖动一天 24 小时的时刻滑块，同步观察钟面指针走动以及下午/晚上换算成 24 时计时法为什么要「加 12」。",
  "m1-01-01-number-classify": "非零自然数按因数个数分成 1、质数与合数；切到「1~50 质数筛」，一眼看清 1 为什么既不是质数也不是合数。",
  "m1-05-01-factors-multiples-and-gcd-lcm": "用维恩图把两数的质因数放进左右两圈：中间公共交集连乘是最大公因数，所有质因数连乘就是最小公倍数。",
  "m1-05-02-divisibility-and-prime": "在 1~50 数表上一键点亮 2、3、5 的倍数与质数，斜线与竖列规律瞬间显现，比死背判定口诀快得多。",
  "m1-07-01-quantity-relations-basic": "「比多比少」和「几倍关系」画成等长线段块就一目了然；切到和倍/差倍模式，先练稳「找 1 份量」的画图基本功。",
  "m1-07-02-quantity-relations": "单价×数量=总价、速度×时间=路程本质都是「每份数 × 份数 = 总数」；用等分线段块建立份数乘法直觉。",
  "m1-07-03-sum-difference-multiple-problems": "和差补齐、和倍找 (k+1) 份、差倍找 (k−1) 份——拖动滑块亲眼看线段怎么对齐，公式自然记住。",
  "m2-01-04-perimeter": "网格里每一小格都是标准长度单位；在方格纸上平移或轴对称移动图形后，沿着格子边数一圈就能直观验证周长不变。",
  "m2-02-02-observe-object": "观察物体与定位都依赖「从左往右看列、从下往上看行」的二维网格视角；用数对网格练稳行列空间坐标感。",
  "m2-03-01-axis-symmetry-translation-rotation": "一键触发向右平移、向上平移与关于中轴对称，亲眼观察点 A 与像点 A′ 在网格上「列怎么变、行怎么变」。",
  "m2-03-02-scale-enlarge-and-tessellation": "图形放大缩小与密铺都在方格纸上按「横几格、竖几格」精确描点；先用网格数对练熟格点定位方法。",
  "m2-04-01-position-and-route": "数对最容易把「先列后行」写反；拖动列与行滑块，跟着蓝/绿两条虚线投影强化「先横看列、再竖看行」。",
  "m1-07-10-meeting-and-chasing": "拖动行驶时间进度条，实时对比「相向相遇（速度和）」与「同向追及（速度差）」两车距离的变化规律。",
  "m1-10-03-mass-temperature-speed": "速度是把路程和时间合起来的单位（千米/时）；拖动快车速度滑块，直观感受速度越大、同样时间跑出的路程越长。",
  "m1-07-09-tree-planting": "植树问题最容易在 +1 和 −1 上栽跟头；一键切换 4 种栽法，亲手数清每一段间隔与每一棵树的一一对应。",
  "m4-02-02-pattern-figure-and-reasoning": "数线段、数间隔和植树问题共享同一条底层规律（点数与段数差 1）；用植树实验台直观体会「从简单画图找规律」。",
  "m3-04-02-certainty-and-possibility": "「抽屉原理」的最不利分球正是「一定发生（确定事件）」的经典例证——切到抽屉模式体验为什么总有一个抽屉至少能达到保底个数。",
  "m4-03-01-addition-multiplication-principle": "分类计数若出现交叉重复就不能直接套加法原理；用维恩图容斥模式直观感受「先加再扣重叠」才能不重不漏。",
  "m4-03-02-permutation-and-set-overlap": "拖动维恩图重叠人数，亲眼看中间重合的人被左右各数了一遍，所以总人数必须用 A + B − 重叠去重。",
  "m4-04-01-pigeonhole-and-worst-case": "切到「抽屉原理」模式，按最不利原则把球尽量平均放进抽屉，直观证明至少有一个抽屉必超过保底数量。",
  "m1-07-07-chicken-rabbit": "鸡兔同笼最妙的解法就是「假设法」；按下「全部抬起 2 只脚」，瞬间看清地上剩下的脚全都属于兔子！",
  "m1-07-04-normalization-problems": "归一先求「1 份量」、归总先求「不变的总量」；用积木块切换两种模式，一眼看清题目里谁是守恒不变量。",
  "m1-07-05-age-problem": "拖动时间滑块穿越过去与未来，亲眼看妈妈和孩子的年龄条齐步移动、年龄差永远锁定而倍数逐年缩小。",
  "m1-07-08-surplus-deficit": "把「有余（盈）」和「不够（亏）」画成上下两条对比带，瞬间看懂总糖果差除以每人分配差为什么就是人数。",
  "m1-07-14-train-bridge": "拖动火车过桥进度条，盯住红点车头从上桥到车尾完全离桥，亲眼看清为什么要「桥长 + 车长」。",
  "m1-07-15-boat-in-current": "来回切换顺水与逆水，观察水流箭头如何推背或顶风，同步验证「顺速 − 逆速 = 2 倍水速」的和差关系。",
  "m1-07-16-clock-chase": "圆盘钟面与下方拉直的 360° 环形跑道同步联动，直观把时钟问题转化成分针每分追时针 5.5° 的追及赛。",
  "m1-07-11-engineering": "把工作总量看作 1，切换双队合作、中途离场与进水排水同开，用动态进度条与水位看懂正负效率相加减。",
  "m1-07-17-cow-grazing": "把牛群自动拆成「专吃每日新草队」与「专吃原有老草队」，一眼看清牛吃草如何秒变普通除法题。",
  "m1-07-13-concentration": "烧杯液位与蓝色溶质层实时联动：加水时盐层不动、加盐时水量不动，帮孩子牢牢抓住浓度题的「不变量」。",
  "m1-07-12-profit-interest": "用进价 → 标价 → 折后售价三柱阶梯对比，直观破解「先涨 20% 再打八折到底赚还是亏」的头号折扣陷阱。",
  "m4-02-01-pattern-arith-sequence-cycle": "调节周期长度和目标序号，彩色循环带高亮余数落点，直观验证「余几看第几个，整除看最后一个」。"
};

const WORDPROB_GROUPS = [
  {
    name: '一、份数与差值建模组',
    color: 'var(--d1)', soft: 'var(--d1-soft)',
    desc: '核心思维：画线段图、找「1 份量」与不变量（年龄差不变、总份数不变、假设法求解）。',
    items: [
      { id: 'm1-07-03-sum-difference-multiple-problems', lab: 'sumdiff', tag: '线段图母题' },
      { id: 'm1-07-04-normalization-problems', lab: 'norm', tag: '单位 1 与总量守恒' },
      { id: 'm1-07-05-age-problem', lab: 'age', tag: '年龄差永远不变' },
      { id: 'm1-07-08-surplus-deficit', lab: 'surplus', tag: '双方案总差 ÷ 分配差' },
      { id: 'm1-07-07-chicken-rabbit', lab: 'chicken', tag: '假设法 / 一键抬脚' }
    ]
  },
  {
    name: '二、行程与动态追及组',
    color: 'var(--d2)', soft: 'var(--d2-soft)',
    desc: '核心思维：抓住「路程、速度、时间」三要素，在直线、桥梁、水流、钟面环形跑道间自由迁移。',
    items: [
      { id: 'm1-07-10-meeting-and-chasing', lab: 'motion', tag: '速度和与速度差' },
      { id: 'm1-07-14-train-bridge', lab: 'train', tag: '路程 = 桥长 + 车长' },
      { id: 'm1-07-15-boat-in-current', lab: 'boat', tag: '顺加逆减 · 和差关系' },
      { id: 'm1-07-16-clock-chase', lab: 'clockchase', tag: '360° 环形跑道 5.5°/分' },
      { id: 'm1-07-09-tree-planting', lab: 'tree', tag: '间隔段数与棵数 ±1' }
    ]
  },
  {
    name: '三、率与动态消长组',
    color: 'var(--d3)', soft: 'var(--d3-soft)',
    desc: '核心思维：把整体看作「1」或设「1 份」，追踪正负效率抵消（进水排水/牛吃草）与不变量（溶质/进价）。',
    items: [
      { id: 'm1-07-11-engineering', lab: 'pipe', tag: '含进水排水与效率变化' },
      { id: 'm1-07-17-cow-grazing', lab: 'cow', tag: '牛分两队 · 动态追及' },
      { id: 'm1-07-13-concentration', lab: 'conc', tag: '加水盐不变 · 加盐水不变' },
      { id: 'm1-07-12-profit-interest', lab: 'profit', tag: '进价为基准 · 折扣陷阱' }
    ]
  },
  {
    name: '四、规律与逻辑计数组',
    color: 'var(--d4)', soft: 'var(--d4-soft)',
    desc: '核心思维：用除法余数锁定周期、用维恩图去重计数、用最不利原则算出「至少有多少」。',
    items: [
      { id: 'm4-02-01-pattern-arith-sequence-cycle', lab: 'cycle', tag: '余几看第几 · 整除看末尾' },
      { id: 'm4-03-02-permutation-and-set-overlap', lab: 'venn', labSub: 'venn', tag: 'A + B − 重叠 = 总数' },
      { id: 'm4-04-01-pigeonhole-and-worst-case', lab: 'venn', labSub: 'pigeon', tag: '最不利平均分球' }
    ]
  }
];

const SEARCH_SYNONYMS = {
  '追击': '追及', '涂色': '组合图形', '阴影': '组合图形', '凑10': '凑十',
  '百分比': '百分数', '鸡兔': '鸡兔同笼', '植树': '植树问题', '盈亏': '盈亏问题',
  '圆锥': '圆柱', '通分': '分数', '约分': '分数', '退位': '进位', '竖式': '笔算',
  '平均': '平均数', '方程': '简易方程', '比率': '比和比例', '时间': '24时',
  '过桥': '火车过桥', '错车': '火车过桥', '流水': '流水行舟', '顺水': '流水行舟', '逆水': '流水行舟', '牛吃草': '牛吃草', '进水': '工程问题', '排水': '工程问题', '浓度': '浓度问题', '利润': '利润与利息', '打折': '利润与利息', '时钟': '时钟追及', '抽屉': '抽屉原理', '周期': '周期'
};

const PMAP = Object.fromEntries(POINTS.map((p, i) => [p.id, { ...p, _idx: i }]));
const DOWNSTREAM = {};
POINTS.forEach(p => { p.pr.forEach(pid => { if (!DOWNSTREAM[pid]) DOWNSTREAM[pid] = []; DOWNSTREAM[pid].push(p.id); }); });

// Identify Top 8 Hub Nodes (highest degree) for default Information Scent labels on atlas
const HUB_IDS = new Set(
  [...POINTS]
    .sort((a, b) => ((b.pr.length + (DOWNSTREAM[b.id]||[]).length) - (a.pr.length + (DOWNSTREAM[a.id]||[]).length)))
    .slice(0, 8).map(p => p.id)
);

function getUpstreamChain(id) {
  const vis = new Set(), stack = [...(PMAP[id]?.pr || [])];
  while (stack.length) {
    const cur = stack.pop();
    if (!cur || vis.has(cur) || !PMAP[cur]) continue;
    vis.add(cur);
    PMAP[cur].pr.forEach(x => stack.push(x));
  }
  return vis;
}

const STATE = {
  view: 'home', homeTab: 'atlas', domainFilter: 'all', onlyReview: false, focusGoalVol: false,
  selectedId: 'm1-01-09-fraction-meaning-and-property',
  activeVol: 'g05-s2', goalVol: 'g05-s2', detailId: 'm1-01-09-fraction-meaning-and-property',
  history: [], // breadcrumb history stack
  progress: {},
  // 30 Labs state
  tfA: 8, tfB: 5, tfMerged: false,
  pv: [1, 2, 4, 8, 5],
  remTot: 17, remDiv: 5,
  fracD: 4, fracN: 3, fracK: 2,
  angDeg: 125,
  areaShape: 'para', areaT: 40, areaB: 6, areaH: 4,
  cirN: 16, cirOpen: true,
  solA: 4, solB: 3, solH: 3, solLayer: 3,
  balStep: 0,
  chHeads: 10, chRabbits: 4, chLifted: false,
  motMode: 'meet', motV1: 60, motV2: 40, motT: 50,
  avgVals: [8, 3, 9, 4], avgFlat: false,
  // 6 newly added Primary Labs state
  trKind: 'both', trLen: 60, trGap: 10,
  ckMin: 945, // 15:45
  svMode: 'gcd', svA: 12, svB: 18, svFilter: 'prime',
  sdMode: 'sd', sdSum: 30, sdDiff: 6, sdBase: 8, sdK: 3,
  gpCol: 3, gpRow: 4, gpAct: 'none',
  vnMode: 'venn', vnA: 12, vnB: 10, vnO: 4, vnBalls: 10, vnBoxes: 3,
  fdpN: 3, fdpD: 8,
  // 11 Word-Problem Special Labs state
  nmMode: 'unit', nmUnit: 6, nmCnt1: 3, nmCnt2: 5, nmTotal: 36, nmPer: 6,
  agChild: 8, agMom: 32, agDt: 0,
  spN: 6, spA: 4, spB: 6, spSurplus: 5,
  tnMode: 'bridge', tnBridge: 400, tnTrain: 200, tnPct: 45,
  btBoat: 20, btWater: 4, btDir: 'down',
  ccHour: 3, ccMin: 16.3636,
  ppMode: 'pipe', ppA: 4, ppB: 6, ppT: 50,
  cwOrig: 72, cwGrow: 15, cwCows: 21,
  cnMode: 'water', cnSalt: 20, cnWater: 80, cnAdd: 100,
  pfCost: 100, pfMarkup: 20, pfDisc: 80,
  cyPeriod: 4, cyN: 15
};

try {
  const s = JSON.parse(localStorage.getItem('math_atlas_complete_prog') || 'null');
  if (s && typeof s === 'object') STATE.progress = s;
  const gv = localStorage.getItem('math_atlas_goal_vol');
  if (gv && VOLS.some(([c]) => c === gv)) STATE.goalVol = gv;
} catch (e) {}
function saveProgress() { try { localStorage.setItem('math_atlas_complete_prog', JSON.stringify(STATE.progress)); } catch (e) {} }

let toastTimer = null, lastUndo = null;
function showToast(msg, undoFn = null) {
  const el = document.getElementById('toast'), msgEl = document.getElementById('toast-msg'), uBtn = document.getElementById('toast-undo');
  msgEl.textContent = msg;
  lastUndo = undoFn;
  uBtn.hidden = !undoFn;
  el.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { el.classList.remove('show'); lastUndo = null; }, undoFn ? 4200 : 2400);
}

function updateStats() {
  let m = 0, r = 0;
  Object.values(STATE.progress).forEach(v => { if (v === 'mastered') m++; else if (v === 'review') r++; });
  document.getElementById('stat-mastered').textContent = m;
  document.getElementById('stat-review').textContent = r;
  // Goal-Gradient Semester Progress Bar
  const list = STATE.goalVol === 'all-gen' ? POINTS.filter(p => p.vs.length === 0) : POINTS.filter(p => p.vs.includes(STATE.goalVol));
  const done = list.filter(p => STATE.progress[p.id] === 'mastered').length;
  const pct = list.length ? Math.round(done / list.length * 100) : 0;
  const rem = list.length - done;
  document.getElementById('goal-bar-fill').style.width = pct + '%';
  document.getElementById('goal-msg').textContent = rem === 0 && list.length > 0
    ? `🎉 本册已全部点亮 (${done}/${list.length})`
    : `已完成 ${done}/${list.length} · 还差 ${rem} 篇点亮本册`;
  updateGoalFilterPill(list.length);
}

function isInGoalVol(p) {
  return STATE.goalVol === 'all-gen' ? p.vs.length === 0 : p.vs.includes(STATE.goalVol);
}

function updateGoalFilterPill(cnt) {
  const btn = document.getElementById('filter-goal-btn'); if (!btn) return;
  const volLabel = (VOLS.find(([c]) => c === STATE.goalVol) || ['', '本学期'])[1];
  const n = typeof cnt === 'number' ? cnt : POINTS.filter(isInGoalVol).length;
  btn.classList.toggle('active', STATE.focusGoalVol);
  btn.textContent = STATE.focusGoalVol ? `🎯 本学期：${volLabel} (${n}) ×` : `🎯 聚焦本学期 (${volLabel})`;
}

function setNodeState(id, st, isUndo = false) {
  const prev = STATE.progress[id] || '';
  if (prev === st) return;
  if (!st) delete STATE.progress[id]; else STATE.progress[id] = st;
  saveProgress(); updateStats();
  if (STATE.view === 'home') {
    renderAtlasSVG(); renderSwimlane(); renderInspector();
    if (STATE.homeTab === 'grade') renderVolGrid();
    if (STATE.homeTab === 'domain') renderDomainList();
  } else if (STATE.detailId === id) { renderDetailSide(); renderMobileStateBar(); }
  const label = st === 'mastered' ? '已掌握 ✓' : st === 'review' ? '需复习 🔖' : '未学';
  showToast(PMAP[id].t + ' → ' + label, isUndo ? null : () => setNodeState(id, prev, true));
}

/* ---- ATLAS LAYOUT + 2D COLLISION AVOIDANCE ---- */
const LAYOUT = {};
(function computeLayout() {
  const domainX = { d1: [95, 365], d2: [395, 575], d3: [605, 765], d4: [795, 895] };
  const buckets = {};
  POINTS.forEach(p => { const k = p.d + '-' + p.gr; if (!buckets[k]) buckets[k] = []; buckets[k].push(p); });
  Object.entries(buckets).forEach(([key, list]) => {
    const [dom, gStr] = key.split('-'), grade = parseInt(gStr, 10);
    const [x0, x1] = domainX[dom], yBase = 560 - (grade - 1) * 92;
    list.forEach((p, idx) => {
      const cols = Math.min(list.length, dom === 'd1' ? 4 : 3);
      const row = Math.floor(idx / cols), col = idx % cols, rows = Math.ceil(list.length / cols);
      const x = cols === 1 ? (x0 + x1) / 2 : x0 + (col + 0.5) * ((x1 - x0) / cols);
      const y = yBase + (row - (rows - 1) / 2) * 28;
      LAYOUT[p.id] = { x: Math.round(x), y: Math.round(y) };
    });
  });
})();

function showAtlasTip(p, evt) {
  const tip = document.getElementById('atlas-tooltip'), sc = document.getElementById('atlas-scroll');
  if (!tip || !sc) return;
  const r = sc.getBoundingClientRect();
  tip.textContent = `${p.gr}年级 · ${p.t}${p.lab?' 🧪':''}${p.md.length?' 🖼️':''}`;
  const left = Math.min(Math.max(8, evt.clientX - r.left + sc.scrollLeft + 12), sc.scrollWidth - 220);
  const top = Math.max(8, evt.clientY - r.top - 36);
  tip.style.left = left + 'px'; tip.style.top = top + 'px';
  tip.classList.add('show');
}
function hideAtlasTip() { const tip = document.getElementById('atlas-tooltip'); if (tip) tip.classList.remove('show'); }

function renderAtlasSVG() {
  const svg = document.getElementById('atlas-svg'), sel = STATE.selectedId;
  const upSet = getUpstreamChain(sel), downSet = new Set(DOWNSTREAM[sel] || []);
  const ns = 'http://www.w3.org/2000/svg'; svg.innerHTML = '';
  const add = (t, a, par = svg) => { const e = document.createElementNS(ns, t); for (const [k,v] of Object.entries(a)) e.setAttribute(k, v); par.appendChild(e); return e; };
  for (let g = 1; g <= 6; g++) {
    const y = 560 - (g - 1) * 92;
    add('line', { x1: 66, y1: y - 46, x2: 908, y2: y - 46, stroke: 'var(--line)', 'stroke-dasharray': '4 4' });
    add('text', { x: 14, y: y + 4, fill: 'var(--text-faint)', 'font-size': 12, 'font-weight': 700 }).textContent = g + '年级';
  }
  [['d1',230,'数与运算'],['d2',485,'数量关系与量'],['d3',685,'图形与几何'],['d4',845,'统计与思维']].forEach(([d,x,l]) => {
    add('text', { x, y: 26, 'text-anchor': 'middle', fill: DOMAINS[d].color, 'font-size': 13, 'font-weight': 800 }).textContent = l;
  });
  const edgeG = add('g', {});
  POINTS.forEach(p => {
    const p2 = LAYOUT[p.id];
    p.pr.forEach(pid => {
      const p1 = LAYOUT[pid]; if (!p1 || !p2) return;
      const isUp = (p.id === sel || upSet.has(p.id)) && (upSet.has(pid) || pid === sel);
      const isDn = (pid === sel && downSet.has(p.id));
      const stroke = isUp ? 'var(--warn)' : isDn ? 'var(--ok)' : 'var(--line-strong)';
      add('path', { d: `M${p1.x},${p1.y} Q${(p1.x+p2.x)/2},${(p1.y+p2.y)/2-12} ${p2.x},${p2.y}`, fill: 'none', stroke, 'stroke-width': isUp||isDn?2.4:1, opacity: isUp||isDn?0.92:0.2 }, edgeG);
    });
  });
  const nodeG = add('g', {}), labelG = add('g', {});
  const sorted = [...POINTS].sort((a,b) => (a.id===sel?3:(upSet.has(a.id)||downSet.has(a.id)?2:1)) - (b.id===sel?3:(upSet.has(b.id)||downSet.has(b.id)?2:1)));
  const placedBoxes = [];
  const collides = (bx, by, bw, bh) => placedBoxes.some(b => bx < b.x + b.w + 4 && bx + bw + 4 > b.x && by < b.y + b.h + 3 && by + bh + 3 > b.y);

  sorted.forEach(p => {
    const pt = LAYOUT[p.id], mD = STATE.domainFilter==='all'||p.d===STATE.domainFilter, st = STATE.progress[p.id]||'';
    const mR = !STATE.onlyReview || st==='review';
    const inGoal = isInGoalVol(p), goalOn = STATE.focusGoalVol;
    const isSel = p.id===sel, isUp = upSet.has(p.id), isDn = downSet.has(p.id), act = isSel||isUp||isDn;
    let nodeOpacity = 0.5;
    if (!mD || !mR) nodeOpacity = 0.1;
    else if (goalOn) nodeOpacity = (isSel || inGoal) ? 1 : (act ? 0.68 : 0.14);
    else nodeOpacity = act ? 1 : 0.5;

    const g = add('g', {
      class: 'atlas-node', tabindex: '0', role: 'button',
      'aria-label': `${p.gr}年级 ${p.t}${inGoal&&goalOn?'（本学期目标）':''}`,
      transform: `translate(${pt.x},${pt.y})`,
      style: `cursor:pointer;opacity:${nodeOpacity}`
    }, nodeG);
    const selectThis = () => { STATE.selectedId = p.id; renderAtlasSVG(); renderSwimlane(); renderInspector(); };
    g.addEventListener('click', selectThis);
    g.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); selectThis(); } });
    g.addEventListener('mouseenter', e => showAtlasTip(p, e));
    g.addEventListener('mouseleave', hideAtlasTip);
    if (goalOn && inGoal && mD && mR) {
      add('circle', { r: isSel?17.5:12.5, fill: 'var(--primary-soft)', stroke: 'var(--primary)', 'stroke-width': 1.8, opacity: 0.78 }, g);
    }
    add('circle', { class: 'node-ring', r: isSel?15:11, fill: 'none', stroke: st==='mastered'?'var(--ok)':(st==='review'?'var(--warn)':'transparent'), 'stroke-width': 2.2, 'stroke-dasharray': st==='review'?'3 2':'none' }, g);
    add('circle', { r: isSel?10.5:(goalOn&&inGoal?8.5:(isUp||isDn?8:6.5)), fill: isSel?'var(--primary)':isUp?'var(--warn)':isDn?'var(--ok)':DOMAINS[p.d].color, stroke: 'var(--surface)', 'stroke-width': 2 }, g);

    // Label placement with 2D Collision Avoidance (selected + neighbors + lit semester goal + ambient Hub scent)
    const showGoalLbl = !act && goalOn && inGoal && mD && mR;
    const showHub = !act && !goalOn && HUB_IDS.has(p.id) && mD && mR;
    if (act || showGoalLbl || showHub) {
      const maxLen = isSel ? 11 : (act ? 9 : 6);
      const shortT = p.t.length > maxLen ? p.t.slice(0, maxLen) + '…' : p.t;
      const fs = isSel ? 11.5 : (act ? 10 : 9.5);
      const pw = shortT.length * (fs + 0.4) + 12, ph = isSel ? 21 : 17;
      const candidates = isSel ? [-22, 24, -40, 42] : [-18, 22, -36, 40, -54, 58];
      let chosenY = null, lx = Math.max(72 + pw/2, Math.min(906 - pw/2, pt.x));
      for (const dy of candidates) {
        const cy = pt.y + dy, bx = lx - pw/2, by = cy - ph + 4;
        if (by > 34 && by + ph < 614 && !collides(bx, by, pw, ph)) {
          chosenY = cy; placedBoxes.push({ x: bx, y: by, w: pw, h: ph }); break;
        }
      }
      if (chosenY !== null) {
        const lg = add('g', { style: 'pointer-events:none' }, labelG);
        if (showHub) {
          add('text', { x: lx, y: chosenY, 'text-anchor': 'middle', fill: 'var(--text-faint)', 'font-size': fs, 'font-weight': 600, opacity: 0.78 }, lg).textContent = shortT;
        } else if (showGoalLbl) {
          add('rect', { x: lx-pw/2, y: chosenY-ph+4, width: pw, height: ph, rx: 5, fill: 'var(--primary-soft)', stroke: 'var(--primary)', 'stroke-width': 1, opacity: 0.95 }, lg);
          add('text', { x: lx, y: chosenY, 'text-anchor': 'middle', fill: 'var(--primary-deep)', 'font-size': 9.5, 'font-weight': 700 }, lg).textContent = shortT;
        } else {
          add('rect', { x: lx-pw/2, y: chosenY-ph+4, width: pw, height: ph, rx: 5, fill: isSel?'var(--primary)':'var(--surface)', stroke: isSel?'none':(isUp?'var(--warn)':'var(--ok)'), 'stroke-width': 1.2, opacity: 0.97 }, lg);
          add('text', { x: lx, y: chosenY, 'text-anchor': 'middle', fill: isSel?'#fff':'var(--title)', 'font-size': fs, 'font-weight': isSel?800:700 }, lg).textContent = shortT;
        }
      }
    }
  });
}

function renderSwimlane() {
  const box = document.getElementById('swimlane-view'); if (!box) return;
  const filtered = POINTS.filter(p => (STATE.domainFilter==='all'||p.d===STATE.domainFilter) && (!STATE.onlyReview || STATE.progress[p.id]==='review') && (!STATE.focusGoalVol || isInGoalVol(p)));
  let html = '';
  for (let g = 1; g <= 6; g++) {
    const arr = filtered.filter(p => p.gr === g);
    if (!arr.length) continue;
    html += `<div class="swim-row"><div class="swim-g">${g}年级（${arr.length} 篇）</div><div class="swim-chips">` +
      arr.map(p => `<button class="swim-chip ${p.id===STATE.selectedId?'sel':''}" data-swim="${p.id}"><span class="dot" style="background:${DOMAINS[p.d].color};width:8px;height:8px;border-radius:50%"></span>${p.t}${STATE.progress[p.id]==='mastered'?' ✓':''}</button>`).join('') +
      `</div></div>`;
  }
  box.innerHTML = html || '<p class="muted-sm" style="text-align:center;padding:16px">当前筛选条件下暂无知识点</p>';
  box.querySelectorAll('[data-swim]').forEach(b => b.addEventListener('click', () => {
    STATE.selectedId = b.getAttribute('data-swim'); renderAtlasSVG(); renderSwimlane(); renderInspector();
  }));
}

function renderInspector() {
  const box = document.getElementById('node-inspector'), p = PMAP[STATE.selectedId];
  if (!p) return;
  const dom = DOMAINS[p.d], st = STATE.progress[p.id] || '';
  const upSet = Array.from(getUpstreamChain(p.id)), downList = DOWNSTREAM[p.id] || [];
  box.innerHTML = `
    <span class="insp-tag" style="background:${dom.soft};color:${dom.color}">${dom.name} · ${p.gr===p.grMax?p.gr+'年级':p.gr+'~'+p.grMax+'年级'}</span>
    <h3 class="insp-title">${p.t}</h3>
    <div class="insp-meta">
      ${p.vl.map(v => `<span class="meta-chip">人教版 ${v}</span>`).join('')}
      <span class="meta-chip">${p.ex.length} 题</span>
      ${p.md.length ? `<span class="meta-chip">🖼️ ${p.md.length} 张原图</span>` : ''}
      ${p.lab ? `<span class="meta-chip" style="background:var(--d3-soft);color:var(--d3);border:0">🧪 含互动教具</span>` : ''}
    </div>
    <div class="insp-plain"><strong>伴读一句话：</strong>${p.pt || p.s}</div>
    <div class="state-seg">
      <button class="${st===''?'on-none':''}" data-set-st="">未学</button>
      <button class="${st==='review'?'on-review':''}" data-set-st="review">需复习</button>
      <button class="${st==='mastered'?'on-mastered':''}" data-set-st="mastered">已掌握</button>
    </div>
    <button class="btn-primary" style="width:100%" id="insp-open-detail">📖 进入完整 CPA 详解页</button>
    <div class="chain-box">
      <div class="chain-h">🧭 上游先修排查链（${upSet.length} 项）</div>
      <div class="chain-list">
        ${upSet.length ? upSet.slice(0,7).map(id => `<button class="chain-chip" data-pick="${id}">${PMAP[id].gr}年·${PMAP[id].t.slice(0,9)}</button>`).join('') : '<span class="muted-xs">起点知识，无站内前置</span>'}
      </div>
    </div>
    <div class="chain-box">
      <div class="chain-h">🚀 直接后续延伸（${downList.length} 项）</div>
      <div class="chain-list">
        ${downList.length ? downList.slice(0,5).map(id => `<button class="chain-chip" data-pick="${id}">${PMAP[id].gr}年·${PMAP[id].t.slice(0,9)}</button>`).join('') : '<span class="muted-xs">延伸至初中阶段</span>'}
      </div>
    </div>`;
  box.querySelectorAll('[data-set-st]').forEach(b => b.addEventListener('click', () => setNodeState(p.id, b.getAttribute('data-set-st'))));
  box.querySelector('#insp-open-detail').addEventListener('click', () => openDetail(p.id));
  box.querySelectorAll('[data-pick]').forEach(b => b.addEventListener('click', () => { STATE.selectedId = b.getAttribute('data-pick'); renderAtlasSVG(); renderSwimlane(); renderInspector(); }));
}

function renderVolPills() {
  const w = document.getElementById('vol-pills');
  w.innerHTML = VOLS.map(([c,l]) => `<button class="vol-pill ${STATE.activeVol===c?'active':''}" data-vol="${c}">${l}</button>`).join('');
  w.querySelectorAll('.vol-pill').forEach(b => b.addEventListener('click', () => { STATE.activeVol = b.getAttribute('data-vol'); renderVolPills(); renderVolGrid(); }));
}
function renderVolGrid() {
  const grid = document.getElementById('vol-grid');
  const list = STATE.activeVol==='all-gen' ? POINTS.filter(p => p.vs.length===0) : POINTS.filter(p => p.vs.includes(STATE.activeVol));
  grid.innerHTML = list.map(p => {
    const dom = DOMAINS[p.d], st = STATE.progress[p.id];
    const stTag = st==='mastered'?'<span class="meta-chip" style="background:var(--ok-soft);color:var(--ok-text);border:0">已掌握 ✓</span>':st==='review'?'<span class="meta-chip" style="background:var(--warn-soft);color:var(--warn-text);border:0">需复习</span>':'';
    return `<button class="pt-card" data-open="${p.id}">
      <div class="pt-card-top"><span class="insp-tag" style="margin:0;background:${dom.soft};color:${dom.color}">${dom.name}</span>${stTag}</div>
      <span class="pt-card-title">${p.t}${p.lab?' 🧪':''}</span>
      <p class="pt-card-desc">${p.pt || p.s}</p>
      <div class="pt-card-foot"><span class="meta-chip">${p.ex.length} 题</span>${p.md.length?`<span class="meta-chip">🖼️ ${p.md.length} 图</span>`:''}</div>
    </button>`;
  }).join('');
  grid.querySelectorAll('[data-open]').forEach(b => b.addEventListener('click', () => openDetail(b.getAttribute('data-open'))));
}
function renderDomainList() {
  const box = document.getElementById('domain-list');
  box.innerHTML = Object.entries(DOMAINS).map(([did, dom]) => {
    const list = POINTS.filter(p => p.d === did), done = list.filter(p => STATE.progress[p.id]==='mastered').length, pct = Math.round(done/list.length*100);
    const groups = {}; list.forEach(p => { if (!groups[p.gn]) groups[p.gn] = []; groups[p.gn].push(p); });
    return `<div class="domain-block">
      <div class="domain-head"><div><h3 style="font-size:18px;color:${dom.color}">${dom.name}（${list.length} 篇）</h3><p class="muted-sm">${dom.desc}</p></div>
      <div style="text-align:right"><div class="muted-xs t-num" style="font-weight:700;margin-bottom:4px">已掌握 ${done} / ${list.length}（${pct}%）</div><div class="domain-bar"><i style="width:${pct}%;background:${dom.color}"></i></div></div></div>
      ${Object.entries(groups).map(([gn, arr]) => `<div class="group-sub"><h4>${gn}（${arr.length}）</h4><div class="chain-list">${arr.map(p => `<button class="chain-chip" data-open="${p.id}">${p.gr}年·${p.t}${p.lab?' 🧪':''}${p.md.length?' 🖼️':''}${STATE.progress[p.id]==='mastered'?' ✓':''}</button>`).join('')}</div></div>`).join('')}
    </div>`;
  }).join('');
  box.querySelectorAll('[data-open]').forEach(b => b.addEventListener('click', () => openDetail(b.getAttribute('data-open'))));
}
function renderWordProbHub() {
  const box = document.getElementById('wordprob-list'); if (!box) return;
  let num = 0;
  box.innerHTML = `<div style="background:var(--surface);border:1px solid var(--line);border-radius:14px;padding:16px 18px;margin-bottom:18px;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px">
    <div><strong style="font-size:16px;color:var(--title)">🎯 小学数学 17 大经典应用题专项</strong>
    <div style="font-size:13px;color:var(--text-sub);margin-top:4px">按「份数差值 / 行程追及 / 率与动态消长 / 规律逻辑」4 大认知结构归纳，每类均配完整分步解析 + 1 对 1 专属互动实验台。</div></div>
    <span class="stat-pill ok t-num">17 大母题 · 100% 配齐互动台</span>
  </div>` + WORDPROB_GROUPS.map(g => `
    <div style="margin-bottom:22px">
      <div style="display:flex;align-items:baseline;flex-wrap:wrap;gap:10px;margin-bottom:10px;padding-left:10px;border-left:4px solid ${g.color}">
        <strong style="font-size:15.5px;color:var(--title)">${g.name}</strong>
        <span style="font-size:12.5px;color:var(--text-sub)">${g.desc}</span>
      </div>
      <div class="card-grid">${g.items.map(it => {
        num++;
        const p = PMAP[it.id]; if (!p) return '';
        const lm = LAB_META[it.lab] || {};
        const st = STATE.progress[p.id];
        return `<div class="info-card" style="display:flex;flex-direction:column;justify-content:space-between;gap:10px;cursor:default">
          <div>
            <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:6px">
              <span style="font-size:11.5px;font-weight:800;padding:2px 8px;border-radius:999px;background:${g.soft};color:${g.color}">#${String(num).padStart(2,'0')} · ${it.tag}</span>
              <span style="font-size:11.5px;color:var(--text-faint)">${st==='mastered'?'✓ 已掌握':(p.vl[0]||'拓展')}</span>
            </div>
            <div style="font-size:15.5px;font-weight:800;color:var(--title);margin-bottom:5px">${p.t}</div>
            <div style="font-size:12.5px;color:var(--text-sub);line-height:1.55">${p.pt || p.s}</div>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;padding-top:6px;border-top:1px dashed var(--line)">
            <button class="btn-secondary" style="flex:1;min-height:34px;font-size:12.5px" data-wp-read="${p.id}">📖 图文解析</button>
            <button class="btn-primary" style="flex:1;min-height:34px;font-size:12.5px" data-wp-lab="${p.id}" data-wp-sub="${it.labSub||''}">🧪 互动实验台</button>
          </div>
        </div>`;
      }).join('')}</div>
    </div>`).join('');

  box.querySelectorAll('[data-wp-read]').forEach(b => b.addEventListener('click', () => openDetail(b.getAttribute('data-wp-read'))));
  box.querySelectorAll('[data-wp-lab]').forEach(b => b.addEventListener('click', () => {
    const sub = b.getAttribute('data-wp-sub');
    if (sub === 'venn' || sub === 'pigeon') STATE.vnMode = sub;
    openDetail(b.getAttribute('data-wp-lab'));
    setTimeout(() => jumpToSection('sec-cpa-lab'), 120);
  }));
}

function renderLabsHub() {
  const grid = document.getElementById('labs-grid');
  grid.innerHTML = Object.entries(LAB_META).map(([k, m]) => {
    const dom = DOMAINS[m.dom];
    const cnt = POINTS.filter(p => p.lab === k).length;
    return `<button class="pt-card" data-open="${m.sample}">
      <div class="pt-card-top"><span class="insp-tag" style="margin:0;background:${dom.soft};color:${dom.color}">${dom.name} · ${m.grade}</span><span class="meta-chip">适配 ${cnt} 篇</span></div>
      <span class="pt-card-title">${m.title}</span>
      <p class="pt-card-desc">${m.desc}</p>
      <div class="pt-card-foot"><span class="meta-chip">直达：${PMAP[m.sample].t}</span></div>
    </button>`;
  }).join('');
  grid.querySelectorAll('[data-open]').forEach(b => b.addEventListener('click', () => openDetail(b.getAttribute('data-open'))));
}

function renderBlocks(arr) {
  if (!arr || !arr.length) return '';
  return arr.map(item => (typeof item === 'object' && item.sub) ? `<div class="sub-div">${item.sub}</div>` : `<p style="margin:0 0 10px">${item}</p>`).join('');
}
function renderOrderedSteps(arr) {
  if (!arr || !arr.length) return '';
  let h = '', inOl = false;
  arr.forEach(item => {
    if (typeof item === 'object' && item.sub) { if (inOl) { h += '</ol>'; inOl = false; } h += `<div class="sub-div">${item.sub}</div>`; }
    else { if (!inOl) { h += '<ol class="prose-list">'; inOl = true; } h += `<li>${item}</li>`; }
  });
  if (inOl) h += '</ol>';
  return h;
}

/* ---- URL HASH ROUTING & BREADCRUMB STACK ---- */
let suppressHash = false;
function setHashSafe(h) {
  suppressHash = true;
  if (location.hash !== h) location.hash = h;
  setTimeout(() => { suppressHash = false; }, 50);
}

function openDetail(id, opts = {}) {
  if (!PMAP[id]) return;
  if (!opts.fromHistory && STATE.view === 'detail' && STATE.detailId && STATE.detailId !== id) {
    if (STATE.history[STATE.history.length - 1] !== STATE.detailId) STATE.history.push(STATE.detailId);
    if (STATE.history.length > 6) STATE.history.shift();
  }
  STATE.detailId = id; STATE.selectedId = id; STATE.view = 'detail';
  document.getElementById('view-home').classList.remove('active');
  document.getElementById('view-detail').classList.add('active');
  document.getElementById('mobile-toc-bar').hidden = false;
  document.getElementById('mtoc-lab-btn').hidden = !PMAP[id].lab;
  if (!opts.skipHash) setHashSafe('#point/' + id);
  renderDetailMain(); renderDetailSide();
  window.scrollTo({ top: 0, behavior: 'instant' });
}
function goHome(tab, opts = {}) {
  STATE.view = 'home'; STATE.history = [];
  document.getElementById('view-detail').classList.remove('active');
  document.getElementById('view-home').classList.add('active');
  document.getElementById('mobile-toc-bar').hidden = true;
  if (tab) switchHomeTab(tab, { skipHash: true });
  if (!opts.skipHash) setHashSafe('#tab/' + STATE.homeTab);
  renderAtlasSVG(); renderSwimlane(); renderInspector();
  window.scrollTo({ top: 0, behavior: 'instant' });
}
function applyHashRoute() {
  if (suppressHash) return;
  const h = location.hash || '';
  if (h.startsWith('#point/')) {
    const id = h.slice(7);
    if (PMAP[id]) { openDetail(id, { skipHash: true, fromHistory: true }); return; }
  } else if (h.startsWith('#tab/')) {
    const t = h.slice(5);
    if (['atlas','labs','wordprob','grade','domain'].includes(t)) { goHome(t, { skipHash: true }); return; }
  }
  if (STATE.view !== 'home') goHome(STATE.homeTab, { skipHash: true });
}

function speakText(text) {
  if (!('speechSynthesis' in window)) { showToast('当前浏览器不支持语音朗读'); return; }
  window.speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text.replace(/<[^>]+>/g, ''));
  u.lang = 'zh-CN'; u.rate = 0.95; window.speechSynthesis.speak(u);
  showToast('🔊 正在朗读伴读内容…');
}
function renderMobileStateBar() {
  const el = document.getElementById('mobile-state-wrap'); if (!el) return;
  const p = PMAP[STATE.detailId], st = STATE.progress[p.id] || '';
  el.innerHTML = `<div class="state-seg" style="margin:12px 0 0"><button class="${st===''?'on-none':''}" data-ms="">未学</button><button class="${st==='review'?'on-review':''}" data-ms="review">需复习</button><button class="${st==='mastered'?'on-mastered':''}" data-ms="mastered">已掌握</button></div>`;
  el.querySelectorAll('[data-ms]').forEach(b => b.addEventListener('click', () => setNodeState(p.id, b.getAttribute('data-ms'))));
}

function openLightbox(fname, capHtml) {
  const m = document.getElementById('lightbox-modal');
  document.getElementById('lightbox-cap').innerHTML = capHtml || '原版配图';
  document.getElementById('lightbox-body').innerHTML = MEDIA_SVGS[fname] || '';
  m.hidden = false; document.body.style.overflow = 'hidden';
}
function closeLightbox() { document.getElementById('lightbox-modal').hidden = true; document.body.style.overflow = ''; }

function renderDetailMain() {
  const p = PMAP[STATE.detailId], dom = DOMAINS[p.d];
  const prevBtn = document.getElementById('back-prev-point-btn');
  prevBtn.hidden = STATE.history.length === 0;
  // Breadcrumb Stack (Nielsen Heuristic #6: Recognition rather than Recall)
  const crumbEl = document.getElementById('detail-breadcrumb');
  const crumbs = [`<button class="crumb-btn" data-crumb-home="1">${dom.name}</button>`];
  STATE.history.slice(-2).forEach(hid => {
    crumbs.push(`<span>›</span><button class="crumb-btn" data-crumb-id="${hid}">${PMAP[hid].t.slice(0,8)}</button>`);
  });
  crumbs.push(`<span>›</span><strong style="color:var(--title)">${p.t}</strong>`);
  crumbEl.innerHTML = crumbs.join('');
  crumbEl.querySelector('[data-crumb-home]')?.addEventListener('click', () => goHome('atlas'));
  crumbEl.querySelectorAll('[data-crumb-id]').forEach(b => b.addEventListener('click', () => {
    const tid = b.getAttribute('data-crumb-id');
    const pos = STATE.history.indexOf(tid);
    if (pos >= 0) STATE.history = STATE.history.slice(0, pos);
    openDetail(tid, { fromHistory: true });
  }));

  const main = document.getElementById('detail-main');
  const prevP = POINTS[p._idx - 1], nextP = POINTS[p._idx + 1];

  const bridgeTxt = LAB_BRIDGE[p.id] || '';
  const labHTML = p.lab ? `<article class="cpa-card" id="sec-cpa-lab">
    <span class="cpa-step" style="background:var(--d3-soft);color:var(--d3)">🧪 互动虚拟教具 · 拖一拖就懂算理</span>
    <h2>${LAB_META[p.lab].title.replace(/^[^\s]+\s/, '')}</h2>
    ${bridgeTxt ? `<div class="lab-bridge"><strong>🔗 为什么配这个实验台？</strong>${bridgeTxt}</div>` : ''}
    <div class="lab-mission">🎯 3 秒探索任务：${LAB_META[p.lab].mission}</div>
    <div class="lab-wrap" id="lab-mount"></div>
  </article>` : '';

  const figsHTML = p.md.length ? `<div class="fig-grid ${p.md.length > 1 ? 'multi' : ''}">
    ${p.md.map((m, i) => `<figure class="orig-fig">
      <div class="orig-fig-box" tabindex="0" role="button" data-zoom="${m.f}" data-zidx="${i}" aria-label="放大查看：${m.a.replace(/"/g, '&quot;')}">${MEDIA_SVGS[m.f] || ''}</div>
      <figcaption>${m.c}</figcaption>
    </figure>`).join('')}
  </div>` : '';

  // Progressive Disclosure for Examples: Show first 2 core examples, fold remaining
  const extraCount = Math.max(0, p.ex.length - 2);
  const exHTML = p.ex.map((ex, i) => `<div class="ex-card ${i >= 2 ? 'extra-ex' : ''}" ${i >= 2 ? 'hidden' : ''}>
    <div class="ex-top"><strong style="color:var(--title)">例 ${i+1}${i<2?' · 核心母题':''}</strong>${ex.sc?`<span class="ex-scene">${ex.sc}</span>`:''}${(ex.tg||[]).map(t=>`<span class="meta-chip">${t}</span>`).join('')}</div>
    ${ex.cx?`<p class="muted-sm">${ex.cx}</p>`:''}
    <p style="margin:0;font-weight:600;color:var(--title)">${ex.q}</p>
    <details class="ex-details"><summary>▸ 先自己想一想，再点开看思路与答案</summary><div class="ex-sol"><div><strong>思路：</strong>${ex.so}</div><div class="ex-ans">答案：${ex.an}</div></div></details>
  </div>`).join('');

  main.innerHTML = `
    <article class="cpa-card" id="sec-cpa-1">
      <span class="cpa-step" style="background:${dom.soft};color:${dom.color}">① 一图看懂 · ${dom.name} · ${p.gr===p.grMax?p.gr+'年级':p.gr+'~'+p.grMax+'年级'}</span>
      <h1 style="font-size:clamp(22px,4vw,30px);margin-bottom:8px">${p.t}</h1>
      <div class="insp-meta">
        ${p.vl.map(v => `<span class="meta-chip">人教版 ${v}</span>`).join('')}
        ${p.md.length ? `<span class="meta-chip">🖼️ ${p.md.length} 张原版配图</span>` : ''}
        ${p.lit.map(l => `<span class="meta-chip parent-only">素养：${l}</span>`).join('')}
      </div>
      <div class="plain-box">
        <p><strong>伴读一句话：</strong>${p.pt || p.s}</p>
        <button class="speak-btn" id="speak-plain-btn">🔊 听一听</button>
      </div>
      <p class="muted-sm">${p.s}</p>
      ${p.rh.length ? `<div class="rhyme-grid ${p.rh.length>1?'two':''}">${p.rh.map(r => `<div class="rhyme-box"><b>🎵 ${r.t}</b>${r.b}</div>`).join('')}</div>` : ''}
      <div id="mobile-state-wrap"></div>
    </article>

    ${labHTML}

    <article class="cpa-card" id="sec-cpa-2">
      <span class="cpa-step" style="background:var(--d1-soft);color:var(--d1)">② 为什么是这样 · 概念、原版图解与算理</span>
      <h2>概念说明与图解</h2>
      ${figsHTML}
      ${renderBlocks(p.ep)}
      ${p.it.length ? `<div style="background:var(--d3-soft);border-radius:12px;padding:12px 14px;margin:12px 0"><strong style="color:var(--d3);font-size:13px;display:block;margin-bottom:4px">💡 直观画面</strong>${renderBlocks(p.it)}</div>` : ''}
      ${(p.ws.length || p.we) ? `<div style="background:var(--surface-2);border:1px solid var(--line);border-radius:12px;padding:14px 16px;margin-top:12px">
        <div style="font-size:13.5px;font-weight:800;color:var(--primary);margin-bottom:8px">🔍 一步步推出来</div>
        ${renderOrderedSteps(p.ws)}
        ${p.we ? `<p style="margin:8px 0 0;padding-top:8px;border-top:1px dashed var(--line)">${p.we}</p>` : ''}
      </div>` : ''}
      ${p.inf.length ? `<div class="parent-only" style="margin-top:14px"><div class="sub-div">常用小规律与延伸</div>${renderBlocks(p.inf)}</div>` : ''}
    </article>

    <article class="cpa-card" id="sec-cpa-3">
      <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px;margin-bottom:12px">
        <div><span class="cpa-step" style="background:var(--d3-soft);color:var(--d3);margin-bottom:6px">③ 生活里的考法 · 先思后看</span><h2>${p.ex.length} 道场景例题</h2></div>
        <button class="btn-secondary" id="toggle-all-ex" style="min-height:38px">展开全部解答</button>
      </div>
      ${p.sc.length ? `<div class="parent-only" style="margin-bottom:14px;padding:12px 14px;background:var(--surface-2);border-radius:10px;font-size:14px"><strong style="display:block;margin-bottom:6px;color:var(--title)">生活使用场景</strong>${renderBlocks(p.sc)}</div>` : ''}
      ${exHTML}
      ${extraCount ? `<button class="more-ex-btn" id="show-more-ex">＋ 展开其余 ${extraCount} 道变式例题（减轻初读负荷）</button>` : ''}
    </article>

    <article class="cpa-card" id="sec-cpa-4">
      <span class="cpa-step" style="background:var(--d2-soft);color:var(--d2)">④ 避坑与延伸</span>
      <h2>常见易错点（${p.pf.length} 条）</h2>
      ${p.pf.map(pf => `<div class="pf-card"><div class="pf-row"><span class="pf-badge pf-w">常犯错</span>${pf.w}</div><div class="pf-row"><span class="pf-badge pf-y">为什么</span>${pf.y}</div><div class="pf-row"><span class="pf-badge pf-r">正解</span>${pf.r}</div></div>`).join('')}
      ${p.ca.length ? `<div class="parent-only" style="margin-top:14px"><div class="sub-div">教学与解题注意点</div>${renderBlocks(p.ca)}</div>` : ''}
      <div class="parent-only sec-divider">
        <h3 class="sec-h3">👩‍🏫 家长备课 · 教材定位与课标 2022</h3>
        ${p.tb.length ? `<p class="muted-sm"><strong>人教版 2024：</strong>${p.tb.join(' ｜ ')}</p>` : ''}
        ${p.tbn ? `<p class="muted-sm">${p.tbn}</p>` : ''}
        ${p.st.map(st => `<div style="font-size:13.5px;background:var(--surface-2);padding:10px 12px;border-radius:8px;margin-bottom:8px;border:1px solid var(--line)"><strong style="color:var(--primary)">课标 2022（${st.st}）</strong>：${st.tx}</div>`).join('')}
      </div>
      <div class="sec-divider">
        <h3 class="sec-h3">🧭 关联知识点</h3>
        ${p.rl.map(r => {
          const target = PMAP[r.id];
          const color = r.k==='前置'?'var(--warn-text)':r.k==='后续'?'var(--ok-text)':'var(--primary)';
          const bg = r.k==='前置'?'var(--warn-soft)':r.k==='后续'?'var(--ok-soft)':'var(--primary-soft)';
          return `<div style="padding:8px 0;border-bottom:1px solid var(--line);font-size:14px"><span style="display:inline-block;font-size:11.5px;font-weight:700;padding:1px 7px;border-radius:5px;background:${bg};color:${color};margin-right:6px">${r.k}</span>${target?`<button class="chain-chip" style="min-height:28px;padding:2px 10px" data-open="${target.id}">${target.t}</button>`:`<strong>${r.id.replace(/^ext:/,'')}（站外延伸）</strong>`}<div class="muted-xs" style="margin-top:3px">${r.n}</div></div>`;
        }).join('')}
      </div>
    </article>

    <div class="pager">
      ${prevP?`<button data-open="${prevP.id}"><small>← 上一篇</small><strong>${prevP.t}</strong></button>`:'<div></div>'}
      ${nextP?`<button class="p-next" data-open="${nextP.id}"><small>下一篇 →</small><strong>${nextP.t}</strong></button>`:'<div></div>'}
    </div>`;

  renderMobileStateBar();
  main.querySelector('#speak-plain-btn').addEventListener('click', () => speakText(p.pt || p.s));
  main.querySelectorAll('[data-zoom]').forEach(el => {
    const openZ = () => openLightbox(el.getAttribute('data-zoom'), p.md[+el.getAttribute('data-zidx')]?.c);
    el.addEventListener('click', openZ);
    el.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openZ(); } });
  });
  const moreBtn = main.querySelector('#show-more-ex');
  if (moreBtn) moreBtn.addEventListener('click', () => {
    main.querySelectorAll('.extra-ex').forEach(el => el.hidden = false);
    moreBtn.remove();
  });
  const tBtn = main.querySelector('#toggle-all-ex');
  tBtn.addEventListener('click', () => {
    main.querySelectorAll('.extra-ex').forEach(el => el.hidden = false);
    main.querySelector('#show-more-ex')?.remove();
    const ds = Array.from(main.querySelectorAll('.ex-details'));
    const op = ds.some(d => !d.open); ds.forEach(d => d.open = op);
    tBtn.textContent = op ? '收起全部解答' : '展开全部解答';
  });
  main.querySelectorAll('[data-open]').forEach(b => b.addEventListener('click', () => openDetail(b.getAttribute('data-open'))));
  if (p.lab) mountLab(p.lab);
}

function renderDetailSide() {
  const side = document.getElementById('detail-side'), p = PMAP[STATE.detailId], st = STATE.progress[p.id] || '';
  const pres = p.pr.map(id => PMAP[id]).filter(Boolean), downs = (DOWNSTREAM[p.id] || []).map(id => PMAP[id]).filter(Boolean);
  side.innerHTML = `
    <div class="side-card"><div class="side-h">学习进度三态</div><div class="state-seg" style="margin:0"><button class="${st===''?'on-none':''}" data-ds="">未学</button><button class="${st==='review'?'on-review':''}" data-ds="review">需复习</button><button class="${st==='mastered'?'on-mastered':''}" data-ds="mastered">已掌握</button></div></div>
    <div class="side-card"><div class="side-h">本页目录</div><ul class="dtoc-list">
      <li><a href="#sec-cpa-1" class="active" data-djump="sec-cpa-1">① 一图看懂</a></li>
      ${p.lab?'<li><a href="#sec-cpa-lab" data-djump="sec-cpa-lab">🧪 互动虚拟教具</a></li>':''}
      <li><a href="#sec-cpa-2" data-djump="sec-cpa-2">② 核心算理与原图</a></li>
      <li><a href="#sec-cpa-3" data-djump="sec-cpa-3">③ 生活里的考法</a></li>
      <li><a href="#sec-cpa-4" data-djump="sec-cpa-4">④ 避坑与延伸</a></li>
    </ul></div>
    <div class="side-card"><div class="side-h">局部知识图谱（1 跳）</div>
      <div style="font-size:12px;color:var(--warn-text);font-weight:700;margin-bottom:6px">↑ 前置基础</div>
      <div class="chain-list" style="margin-bottom:10px">${pres.length?pres.map(x=>`<button class="chain-chip" data-open="${x.id}">${x.t.slice(0,10)}</button>`).join(''):'<span class="muted-xs">无站内前置</span>'}</div>
      <div style="font-size:12px;color:var(--ok-text);font-weight:700;margin-bottom:6px">↓ 后续延伸</div>
      <div class="chain-list">${downs.length?downs.slice(0,5).map(x=>`<button class="chain-chip" data-open="${x.id}">${x.t.slice(0,10)}</button>`).join(''):'<span class="muted-xs">延伸至初中</span>'}</div>
    </div>`;
  side.querySelectorAll('[data-ds]').forEach(b => b.addEventListener('click', () => setNodeState(p.id, b.getAttribute('data-ds'))));
  side.querySelectorAll('[data-open]').forEach(b => b.addEventListener('click', () => openDetail(b.getAttribute('data-open'))));
  side.querySelectorAll('[data-djump]').forEach(a => a.addEventListener('click', e => { e.preventDefault(); jumpToSection(a.getAttribute('data-djump')); }));
}

/* ============ 30 INTERACTIVE VIRTUAL MANIPULATIVES ============ */
function svgHelper(id) {
  const svg = document.getElementById(id), ns = 'http://www.w3.org/2000/svg';
  svg.innerHTML = '';
  return (t, a, par = svg) => { const e = document.createElementNS(ns, t); for (const [k,v] of Object.entries(a)) e.setAttribute(k, v); par.appendChild(e); return e; };
}

function mountLab(kind) {
  const m = document.getElementById('lab-mount'); if (!m) return;
  if (kind === 'tenframe') {
    m.innerHTML = `<div class="lab-controls">
      <div class="ctrl-box"><div class="ctrl-lbl"><span>左加数（6~9）</span><span id="l-ta">${STATE.tfA}</span></div><input type="range" id="r-ta" min="6" max="9" value="${STATE.tfA}"></div>
      <div class="ctrl-box"><div class="ctrl-lbl"><span>右加数（2~9）</span><span id="l-tb">${STATE.tfB}</span></div><input type="range" id="r-tb" min="2" max="9" value="${STATE.tfB}"></div>
      <div class="ctrl-box"><div class="ctrl-lbl"><span>凑十法演示</span><span>一键凑满 10</span></div><button class="btn-primary" id="btn-tf" style="width:100%;min-height:36px">${STATE.tfMerged?'恢复原状':'✨ 把右边移过来凑成 10！'}</button></div>
    </div><div class="lab-canvas"><svg id="lab-svg" viewBox="0 0 640 165" style="width:100%;height:auto;display:block"></svg></div><div class="lab-readout" id="lab-out"></div>`;
    m.querySelector('#r-ta').addEventListener('input', e => { STATE.tfA = +e.target.value; drawTenFrame(); });
    m.querySelector('#r-tb').addEventListener('input', e => { STATE.tfB = +e.target.value; drawTenFrame(); });
    m.querySelector('#btn-tf').addEventListener('click', () => { STATE.tfMerged = !STATE.tfMerged; m.querySelector('#btn-tf').textContent = STATE.tfMerged?'恢复原状':'✨ 把右边移过来凑成 10！'; drawTenFrame(); });
    drawTenFrame();
  } else if (kind === 'placevalue') {
    const names = ['千位','百位','十位','个位','十分位'];
    m.innerHTML = `<div class="lab-controls four" style="grid-template-columns:repeat(auto-fit,minmax(100px,1fr))">
      ${names.map((nm, i) => `<div class="ctrl-box"><div class="ctrl-lbl"><span>${nm}</span><span id="pv-v-${i}">${STATE.pv[i]}</span></div>
        <div class="k-btns"><button class="k-btn" data-pvd="${i}">−1</button><button class="k-btn active" data-pvu="${i}">+1</button></div></div>`).join('')}
    </div><div class="lab-canvas"><svg id="lab-svg" viewBox="0 0 640 170" style="width:100%;height:auto;display:block"></svg></div><div class="lab-readout" id="lab-out"></div>`;
    m.querySelectorAll('[data-pvu]').forEach(b => b.addEventListener('click', () => {
      let i = +b.getAttribute('data-pvu'); STATE.pv[i]++;
      while (i > 0 && STATE.pv[i] >= 10) { STATE.pv[i] -= 10; STATE.pv[i-1]++; i--; showToast('✨ 满十进一！自动向前一位进 1'); }
      if (STATE.pv[0] > 9) STATE.pv[0] = 9;
      drawPlaceValue();
    }));
    m.querySelectorAll('[data-pvd]').forEach(b => b.addEventListener('click', () => {
      const i = +b.getAttribute('data-pvd'); if (STATE.pv[i] > 0) STATE.pv[i]--; drawPlaceValue();
    }));
    drawPlaceValue();
  } else if (kind === 'remainder') {
    m.innerHTML = `<div class="lab-controls two">
      <div class="ctrl-box"><div class="ctrl-lbl"><span>糖果总数（被除数）</span><span id="l-rt">${STATE.remTot}</span></div><input type="range" id="r-rt" min="7" max="26" value="${STATE.remTot}"></div>
      <div class="ctrl-box"><div class="ctrl-lbl"><span>每袋装几颗（除数）</span><span id="l-rd">${STATE.remDiv}</span></div><input type="range" id="r-rd" min="2" max="7" value="${STATE.remDiv}"></div>
    </div><div class="lab-canvas"><svg id="lab-svg" viewBox="0 0 640 175" style="width:100%;height:auto;display:block"></svg></div><div class="lab-readout" id="lab-out"></div>`;
    m.querySelector('#r-rt').addEventListener('input', e => { STATE.remTot = +e.target.value; drawRemainder(); });
    m.querySelector('#r-rd').addEventListener('input', e => { STATE.remDiv = +e.target.value; drawRemainder(); });
    drawRemainder();
  } else if (kind === 'fraction') {
    m.innerHTML = `<div class="lab-controls">
      <div class="ctrl-box"><div class="ctrl-lbl"><span>分母（分几份）</span><span id="l-fd">${STATE.fracD}</span></div><input type="range" id="r-fd" min="2" max="10" value="${STATE.fracD}"></div>
      <div class="ctrl-box"><div class="ctrl-lbl"><span>分子（取几份）</span><span id="l-fn">${STATE.fracN}</span></div><input type="range" id="r-fn" min="1" max="${STATE.fracD}" value="${STATE.fracN}"></div>
      <div class="ctrl-box"><div class="ctrl-lbl"><span>同时切细（×k）</span><span id="l-fk">×${STATE.fracK}</span></div>
        <div class="k-btns">${[1,2,3,4].map(k => `<button class="k-btn ${STATE.fracK===k?'active':''}" data-fk="${k}">×${k}</button>`).join('')}</div></div>
    </div><div class="lab-canvas"><svg id="lab-svg" viewBox="0 0 640 205" style="width:100%;height:auto;display:block"></svg></div><div class="lab-readout" id="lab-out"></div>`;
    const rd = m.querySelector('#r-fd'), rn = m.querySelector('#r-fn');
    rd.addEventListener('input', () => { STATE.fracD = +rd.value; if (STATE.fracN > STATE.fracD) STATE.fracN = STATE.fracD; rn.max = STATE.fracD; rn.value = STATE.fracN; drawFracLab(); });
    rn.addEventListener('input', () => { STATE.fracN = +rn.value; drawFracLab(); });
    m.querySelectorAll('[data-fk]').forEach(b => b.addEventListener('click', () => { STATE.fracK = +b.getAttribute('data-fk'); m.querySelectorAll('[data-fk]').forEach(x=>x.classList.toggle('active', +x.getAttribute('data-fk')===STATE.fracK)); drawFracLab(); }));
    drawFracLab();
  } else if (kind === 'angle') {
    m.innerHTML = `<div class="lab-controls two">
      <div class="ctrl-box"><div class="ctrl-lbl"><span>拖动旋转射线角度</span><span id="l-ang">${STATE.angDeg}°</span></div><input type="range" id="r-ang" min="10" max="360" step="5" value="${STATE.angDeg}"></div>
      <div class="ctrl-box"><div class="ctrl-lbl"><span>快捷经典角</span><span>三角板 / 特殊角</span></div>
        <div class="k-btns">${[30,45,60,90,120,180,360].map(a => `<button class="k-btn" data-ap="${a}">${a}°</button>`).join('')}</div></div>
    </div><div class="lab-canvas"><svg id="lab-svg" viewBox="0 0 640 210" style="width:100%;height:auto;display:block"></svg></div><div class="lab-readout" id="lab-out"></div>`;
    const ra = m.querySelector('#r-ang');
    ra.addEventListener('input', () => { STATE.angDeg = +ra.value; drawAngleLab(); });
    m.querySelectorAll('[data-ap]').forEach(b => b.addEventListener('click', () => { STATE.angDeg = +b.getAttribute('data-ap'); ra.value = STATE.angDeg; drawAngleLab(); }));
    drawAngleLab();
  } else if (kind === 'area') {
    m.innerHTML = `<div class="lab-controls">
      <div class="ctrl-box"><div class="ctrl-lbl"><span>选择图形</span><span>割补转化</span></div>
        <div class="k-btns"><button class="k-btn ${STATE.areaShape==='para'?'active':''}" data-as="para">平行四边形</button><button class="k-btn ${STATE.areaShape==='tri'?'active':''}" data-as="tri">三角形</button></div></div>
      <div class="ctrl-box"><div class="ctrl-lbl"><span>底边 a / 高 h</span><span id="l-ab">${STATE.areaB} × ${STATE.areaH}</span></div><input type="range" id="r-ab" min="4" max="9" value="${STATE.areaB}"></div>
      <div class="ctrl-box"><div class="ctrl-lbl"><span>拖动割补进度</span><span id="l-at">${STATE.areaT}%</span></div><input type="range" id="r-at" min="0" max="100" value="${STATE.areaT}"></div>
    </div><div class="lab-canvas"><svg id="lab-svg" viewBox="0 0 640 200" style="width:100%;height:auto;display:block"></svg></div><div class="lab-readout" id="lab-out"></div>`;
    m.querySelectorAll('[data-as]').forEach(b => b.addEventListener('click', () => { STATE.areaShape = b.getAttribute('data-as'); m.querySelectorAll('[data-as]').forEach(x=>x.classList.toggle('active', x.getAttribute('data-as')===STATE.areaShape)); drawAreaLab(); }));
    m.querySelector('#r-ab').addEventListener('input', e => { STATE.areaB = +e.target.value; drawAreaLab(); });
    m.querySelector('#r-at').addEventListener('input', e => { STATE.areaT = +e.target.value; drawAreaLab(); });
    drawAreaLab();
  } else if (kind === 'circle') {
    m.innerHTML = `<div class="lab-controls two">
      <div class="ctrl-box"><div class="ctrl-lbl"><span>把圆平均切成几份</span><span id="l-cn">${STATE.cirN} 份</span></div>
        <div class="k-btns">${[4,8,16,32].map(n => `<button class="k-btn ${STATE.cirN===n?'active':''}" data-cn="${n}">${n} 份</button>`).join('')}</div></div>
      <div class="ctrl-box"><div class="ctrl-lbl"><span>化圆为方演示</span><span>长=πr，宽=r</span></div>
        <button class="btn-primary" id="btn-co" style="width:100%;min-height:36px">${STATE.cirOpen?'合回完整的圆':'✂️ 展开拼成长方形'}</button></div>
    </div><div class="lab-canvas"><svg id="lab-svg" viewBox="0 0 640 195" style="width:100%;height:auto;display:block"></svg></div><div class="lab-readout" id="lab-out"></div>`;
    m.querySelectorAll('[data-cn]').forEach(b => b.addEventListener('click', () => { STATE.cirN = +b.getAttribute('data-cn'); m.querySelectorAll('[data-cn]').forEach(x=>x.classList.toggle('active', +x.getAttribute('data-cn')===STATE.cirN)); drawCircleLab(); }));
    m.querySelector('#btn-co').addEventListener('click', () => { STATE.cirOpen = !STATE.cirOpen; m.querySelector('#btn-co').textContent = STATE.cirOpen?'合回完整的圆':'✂️ 展开拼成长方形'; drawCircleLab(); });
    drawCircleLab();
  } else if (kind === 'solid') {
    m.innerHTML = `<div class="lab-controls">
      <div class="ctrl-box"><div class="ctrl-lbl"><span>长 a（每排个数）</span><span id="l-sa">${STATE.solA}</span></div><input type="range" id="r-sa" min="2" max="6" value="${STATE.solA}"></div>
      <div class="ctrl-box"><div class="ctrl-lbl"><span>宽 b（排数）</span><span id="l-sb">${STATE.solB}</span></div><input type="range" id="r-sb" min="2" max="5" value="${STATE.solB}"></div>
      <div class="ctrl-box"><div class="ctrl-lbl"><span>高 h（堆叠层数）</span><span id="l-sh">${STATE.solH} 层</span></div><input type="range" id="r-sh" min="1" max="5" value="${STATE.solH}"></div>
    </div><div class="lab-canvas"><svg id="lab-svg" viewBox="0 0 640 215" style="width:100%;height:auto;display:block"></svg></div><div class="lab-readout" id="lab-out"></div>`;
    m.querySelector('#r-sa').addEventListener('input', e => { STATE.solA = +e.target.value; drawSolidLab(); });
    m.querySelector('#r-sb').addEventListener('input', e => { STATE.solB = +e.target.value; drawSolidLab(); });
    m.querySelector('#r-sh').addEventListener('input', e => { STATE.solH = +e.target.value; drawSolidLab(); });
    drawSolidLab();
  } else if (kind === 'balance') {
    m.innerHTML = `<div class="lab-controls two">
      <div class="ctrl-box"><div class="ctrl-lbl"><span>方程：2x + 3 = 11</span><span id="l-bs">第 ${STATE.balStep} 步</span></div>
        <div class="k-btns"><button class="k-btn ${STATE.balStep===0?'active':''}" data-bs="0">原始天平</button><button class="k-btn ${STATE.balStep===1?'active':''}" data-bs="1">两边同减 3</button><button class="k-btn ${STATE.balStep===2?'active':''}" data-bs="2">两边同除以 2</button></div></div>
      <div class="ctrl-box"><div class="ctrl-lbl"><span>核心原理</span><span>等式性质</span></div><div style="font-size:13px;color:var(--text-sub)">左右两边做一模一样的操作，天平始终平衡，直到左边只剩 1 个 x！</div></div>
    </div><div class="lab-canvas"><svg id="lab-svg" viewBox="0 0 640 190" style="width:100%;height:auto;display:block"></svg></div><div class="lab-readout" id="lab-out"></div>`;
    m.querySelectorAll('[data-bs]').forEach(b => b.addEventListener('click', () => { STATE.balStep = +b.getAttribute('data-bs'); m.querySelectorAll('[data-bs]').forEach(x=>x.classList.toggle('active', +x.getAttribute('data-bs')===STATE.balStep)); drawBalanceLab(); }));
    drawBalanceLab();
  } else if (kind === 'chicken') {
    m.innerHTML = `<div class="lab-controls">
      <div class="ctrl-box"><div class="ctrl-lbl"><span>总头数（只）</span><span id="l-chh">${STATE.chHeads}</span></div><input type="range" id="r-chh" min="5" max="14" value="${STATE.chHeads}"></div>
      <div class="ctrl-box"><div class="ctrl-lbl"><span>其中兔子数</span><span id="l-chr">${STATE.chRabbits}</span></div><input type="range" id="r-chr" min="1" max="${STATE.chHeads-1}" value="${STATE.chRabbits}"></div>
      <div class="ctrl-box"><div class="ctrl-lbl"><span>金鸡独立大法</span><span>一键演示</span></div><button class="btn-primary" id="btn-lift" style="width:100%;min-height:36px">${STATE.chLifted?'放下脚重看':'🦶 全部抬起 2 只脚！'}</button></div>
    </div><div class="lab-canvas"><svg id="lab-svg" viewBox="0 0 640 185" style="width:100%;height:auto;display:block"></svg></div><div class="lab-readout" id="lab-out"></div>`;
    const rh = m.querySelector('#r-chh'), rr = m.querySelector('#r-chr');
    rh.addEventListener('input', () => { STATE.chHeads = +rh.value; if (STATE.chRabbits >= STATE.chHeads) STATE.chRabbits = STATE.chHeads - 1; rr.max = STATE.chHeads - 1; rr.value = STATE.chRabbits; drawChickenLab(); });
    rr.addEventListener('input', () => { STATE.chRabbits = +rr.value; drawChickenLab(); });
    m.querySelector('#btn-lift').addEventListener('click', () => { STATE.chLifted = !STATE.chLifted; m.querySelector('#btn-lift').textContent = STATE.chLifted?'放下脚重看':'🦶 全部抬起 2 只脚！'; drawChickenLab(); });
    drawChickenLab();
  } else if (kind === 'motion') {
    m.innerHTML = `<div class="lab-controls">
      <div class="ctrl-box"><div class="ctrl-lbl"><span>行程类型</span><span>线段图</span></div>
        <div class="k-btns"><button class="k-btn ${STATE.motMode==='meet'?'active':''}" data-mm="meet">相向相遇</button><button class="k-btn ${STATE.motMode==='chase'?'active':''}" data-mm="chase">同向追及</button></div></div>
      <div class="ctrl-box"><div class="ctrl-lbl"><span>快车速度 / 慢车速度</span><span id="l-mv">${STATE.motV1} vs ${STATE.motV2}</span></div><input type="range" id="r-mv" min="50" max="90" step="10" value="${STATE.motV1}"></div>
      <div class="ctrl-box"><div class="ctrl-lbl"><span>拖动行驶时间进度</span><span id="l-mt">${STATE.motT}%</span></div><input type="range" id="r-mt" min="0" max="100" value="${STATE.motT}"></div>
    </div><div class="lab-canvas"><svg id="lab-svg" viewBox="0 0 640 165" style="width:100%;height:auto;display:block"></svg></div><div class="lab-readout" id="lab-out"></div>`;
    m.querySelectorAll('[data-mm]').forEach(b => b.addEventListener('click', () => { STATE.motMode = b.getAttribute('data-mm'); m.querySelectorAll('[data-mm]').forEach(x=>x.classList.toggle('active', x.getAttribute('data-mm')===STATE.motMode)); drawMotionLab(); }));
    m.querySelector('#r-mv').addEventListener('input', e => { STATE.motV1 = +e.target.value; drawMotionLab(); });
    m.querySelector('#r-mt').addEventListener('input', e => { STATE.motT = +e.target.value; drawMotionLab(); });
    drawMotionLab();
  } else if (kind === 'average') {
    m.innerHTML = `<div class="lab-controls four">
      ${[0,1,2,3].map(i => `<div class="ctrl-box"><div class="ctrl-lbl"><span>第 ${i+1} 组</span><span id="l-av-${i}">${STATE.avgVals[i]}</span></div><input type="range" data-avi="${i}" min="1" max="12" value="${STATE.avgVals[i]}"></div>`).join('')}
    </div><div style="margin-bottom:12px"><button class="btn-primary" id="btn-avg" style="min-height:38px">${STATE.avgFlat?'恢复原始柱高':'🌊 一键「移多补少」拉平水面'}</button></div>
    <div class="lab-canvas"><svg id="lab-svg" viewBox="0 0 640 190" style="width:100%;height:auto;display:block"></svg></div><div class="lab-readout" id="lab-out"></div>`;
    m.querySelectorAll('[data-avi]').forEach(r => r.addEventListener('input', e => { STATE.avgVals[+r.getAttribute('data-avi')] = +e.target.value; drawAverageLab(); }));
    m.querySelector('#btn-avg').addEventListener('click', () => { STATE.avgFlat = !STATE.avgFlat; m.querySelector('#btn-avg').textContent = STATE.avgFlat?'恢复原始柱高':'🌊 一键「移多补少」拉平水面'; drawAverageLab(); });
    drawAverageLab();
  } else if (kind === 'tree') {
    const kinds = [['both','两端都栽'],['one','只栽一端'],['none','两端不栽'],['ring','封闭圆形']];
    m.innerHTML = `<div class="lab-controls">
      <div class="ctrl-box"><div class="ctrl-lbl"><span>植树类型</span><span>段数 vs 棵数</span></div>
        <div class="k-btns">${kinds.map(([k,lbl])=>`<button class="k-btn ${STATE.trKind===k?'active':''}" data-trk="${k}">${lbl}</button>`).join('')}</div></div>
      <div class="ctrl-box"><div class="ctrl-lbl"><span>道路总长（米）</span><span id="l-trl">${STATE.trLen} 米</span></div><input type="range" id="r-trl" min="20" max="80" step="10" value="${STATE.trLen}"></div>
      <div class="ctrl-box"><div class="ctrl-lbl"><span>相邻间距（米）</span><span id="l-trg">${STATE.trGap} 米</span></div>
        <div class="k-btns">${[5,10,20].map(g=>`<button class="k-btn ${STATE.trGap===g?'active':''}" data-trg="${g}">${g}米</button>`).join('')}</div></div>
    </div><div class="lab-canvas"><svg id="lab-svg" viewBox="0 0 640 198" style="width:100%;height:auto;display:block"></svg></div><div class="lab-readout" id="lab-out"></div>`;
    m.querySelectorAll('[data-trk]').forEach(b => b.addEventListener('click', () => { STATE.trKind = b.getAttribute('data-trk'); m.querySelectorAll('[data-trk]').forEach(x=>x.classList.toggle('active', x===b)); drawTreeLab(); }));
    m.querySelector('#r-trl').addEventListener('input', e => { STATE.trLen = +e.target.value; drawTreeLab(); });
    m.querySelectorAll('[data-trg]').forEach(b => b.addEventListener('click', () => { STATE.trGap = +b.getAttribute('data-trg'); m.querySelectorAll('[data-trg]').forEach(x=>x.classList.toggle('active', x===b)); drawTreeLab(); }));
    drawTreeLab();
  } else if (kind === 'clock') {
    const presets = [[510,'上午 8:30'],[720,'中午 12:00'],[945,'下午 3:45'],[1275,'晚上 9:15']];
    m.innerHTML = `<div class="lab-controls two">
      <div class="ctrl-box"><div class="ctrl-lbl"><span>拖动一天中的时刻</span><span id="l-ckm">15:45</span></div><input type="range" id="r-ckm" min="0" max="1435" step="5" value="${STATE.ckMin}"></div>
      <div class="ctrl-box"><div class="ctrl-lbl"><span>典型时刻快捷切换</span><span>12 时 ↔ 24 时</span></div>
        <div class="k-btns">${presets.map(([v,lbl])=>`<button class="k-btn" data-ckp="${v}">${lbl}</button>`).join('')}</div></div>
    </div><div class="lab-canvas"><svg id="lab-svg" viewBox="0 0 640 218" style="width:100%;height:auto;display:block"></svg></div><div class="lab-readout" id="lab-out"></div>`;
    const r = m.querySelector('#r-ckm');
    r.addEventListener('input', () => { STATE.ckMin = +r.value; drawClockLab(); });
    m.querySelectorAll('[data-ckp]').forEach(b => b.addEventListener('click', () => { STATE.ckMin = +b.getAttribute('data-ckp'); r.value = STATE.ckMin; drawClockLab(); }));
    drawClockLab();
  } else if (kind === 'sieve') {
    m.innerHTML = `<div class="lab-controls">
      <div class="ctrl-box"><div class="ctrl-lbl"><span>实验模式</span><span>因数·倍数·质数</span></div>
        <div class="k-btns"><button class="k-btn ${STATE.svMode==='gcd'?'active':''}" data-svm="gcd">公因数与公倍数</button><button class="k-btn ${STATE.svMode==='grid'?'active':''}" data-svm="grid">1~50 质数与倍数筛</button></div></div>
      <div class="ctrl-box" id="sv-b1"><div class="ctrl-lbl"><span id="sv-l1">数 A</span><span id="l-sva">${STATE.svA}</span></div><input type="range" id="r-sva" min="4" max="36" value="${STATE.svA}"></div>
      <div class="ctrl-box" id="sv-b2"><div class="ctrl-lbl"><span id="sv-l2">数 B</span><span id="l-svb">${STATE.svB}</span></div><input type="range" id="r-svb" min="4" max="36" value="${STATE.svB}"></div>
    </div>
    <div id="sv-filter-bar" style="display:${STATE.svMode==='grid'?'flex':'none'};gap:8px;flex-wrap:wrap;margin-bottom:10px">
      ${[['prime','质数（仅 2 个因数）'],['m2','2 的倍数（个位偶）'],['m3','3 的倍数（各位和）'],['m5','5 的倍数（个位 0/5）']].map(([k,lbl])=>`<button class="k-btn ${STATE.svFilter===k?'active':''}" data-svf="${k}">${lbl}</button>`).join('')}
    </div>
    <div class="lab-canvas"><svg id="lab-svg" viewBox="0 0 640 218" style="width:100%;height:auto;display:block"></svg></div><div class="lab-readout" id="lab-out"></div>`;
    function syncSvUI() {
      const isG = STATE.svMode === 'gcd';
      m.querySelector('#sv-b1').style.display = isG ? '' : 'none';
      m.querySelector('#sv-b2').style.display = isG ? '' : 'none';
      m.querySelector('#sv-filter-bar').style.display = isG ? 'none' : 'flex';
    }
    m.querySelectorAll('[data-svm]').forEach(b => b.addEventListener('click', () => { STATE.svMode = b.getAttribute('data-svm'); m.querySelectorAll('[data-svm]').forEach(x=>x.classList.toggle('active', x===b)); syncSvUI(); drawSieveLab(); }));
    m.querySelector('#r-sva').addEventListener('input', e => { STATE.svA = +e.target.value; drawSieveLab(); });
    m.querySelector('#r-svb').addEventListener('input', e => { STATE.svB = +e.target.value; drawSieveLab(); });
    m.querySelectorAll('[data-svf]').forEach(b => b.addEventListener('click', () => { STATE.svFilter = b.getAttribute('data-svf'); m.querySelectorAll('[data-svf]').forEach(x=>x.classList.toggle('active', x===b)); drawSieveLab(); }));
    syncSvUI();
    drawSieveLab();
  } else if (kind === 'sumdiff') {
    m.innerHTML = `<div class="lab-controls">
      <div class="ctrl-box"><div class="ctrl-lbl"><span>问题模型</span><span>线段图通法</span></div>
        <div class="k-btns"><button class="k-btn ${STATE.sdMode==='sd'?'active':''}" data-sdm="sd">和差问题</button><button class="k-btn ${STATE.sdMode==='sm'?'active':''}" data-sdm="sm">和倍问题</button><button class="k-btn ${STATE.sdMode==='dm'?'active':''}" data-sdm="dm">差倍问题</button></div></div>
      <div class="ctrl-box"><div class="ctrl-lbl"><span id="sd-l1">两数之和</span><span id="l-sd1">${STATE.sdSum}</span></div><input type="range" id="r-sd1" min="12" max="48" step="2" value="${STATE.sdSum}"></div>
      <div class="ctrl-box"><div class="ctrl-lbl"><span id="sd-l2">两数之差</span><span id="l-sd2">${STATE.sdDiff}</span></div><input type="range" id="r-sd2" min="2" max="16" step="2" value="${STATE.sdDiff}"></div>
    </div><div class="lab-canvas"><svg id="lab-svg" viewBox="0 0 640 206" style="width:100%;height:auto;display:block"></svg></div><div class="lab-readout" id="lab-out"></div>`;
    const r1 = m.querySelector('#r-sd1'), r2 = m.querySelector('#r-sd2');
    function syncSd() {
      const isSD = STATE.sdMode === 'sd';
      m.querySelector('#sd-l1').textContent = isSD ? '两数之和（偶数）' : '1 份量（小数）';
      m.querySelector('#sd-l2').textContent = isSD ? '两数之差（偶数）' : '倍数 k（大数是小数的几倍）';
      r1.min = isSD ? 12 : 4; r1.max = isSD ? 48 : 15; r1.step = isSD ? 2 : 1; r1.value = isSD ? STATE.sdSum : STATE.sdBase;
      r2.min = isSD ? 2 : 2; r2.max = isSD ? 16 : 5; r2.step = isSD ? 2 : 1; r2.value = isSD ? STATE.sdDiff : STATE.sdK;
    }
    m.querySelectorAll('[data-sdm]').forEach(b => b.addEventListener('click', () => { STATE.sdMode = b.getAttribute('data-sdm'); m.querySelectorAll('[data-sdm]').forEach(x=>x.classList.toggle('active', x===b)); syncSd(); drawSumDiffLab(); }));
    r1.addEventListener('input', () => { if (STATE.sdMode === 'sd') { STATE.sdSum = +r1.value; if (STATE.sdDiff >= STATE.sdSum) { STATE.sdDiff = STATE.sdSum - 2; r2.value = STATE.sdDiff; } } else STATE.sdBase = +r1.value; drawSumDiffLab(); });
    r2.addEventListener('input', () => { if (STATE.sdMode === 'sd') { STATE.sdDiff = +r2.value; if (STATE.sdDiff >= STATE.sdSum) { STATE.sdSum = STATE.sdDiff + 2; r1.value = STATE.sdSum; } } else STATE.sdK = +r2.value; drawSumDiffLab(); });
    syncSd();
    drawSumDiffLab();
  } else if (kind === 'gridpos') {
    const acts = [['none','原位'],['r2','向右移 2 格'],['u1','向上移 1 格'],['sym','关于中轴对称']];
    m.innerHTML = `<div class="lab-controls">
      <div class="ctrl-box"><div class="ctrl-lbl"><span>列（从左往右）</span><span id="l-gpc">第 ${STATE.gpCol} 列</span></div><input type="range" id="r-gpc" min="1" max="6" value="${STATE.gpCol}"></div>
      <div class="ctrl-box"><div class="ctrl-lbl"><span>行（从下往上）</span><span id="l-gpr">第 ${STATE.gpRow} 行</span></div><input type="range" id="r-gpr" min="1" max="5" value="${STATE.gpRow}"></div>
      <div class="ctrl-box"><div class="ctrl-lbl"><span>平移与对称操作</span><span>观察数对变化</span></div>
        <div class="k-btns">${acts.map(([k,lbl])=>`<button class="k-btn ${STATE.gpAct===k?'active':''}" data-gpa="${k}">${lbl}</button>`).join('')}</div></div>
    </div><div class="lab-canvas"><svg id="lab-svg" viewBox="0 0 640 226" style="width:100%;height:auto;display:block"></svg></div><div class="lab-readout" id="lab-out"></div>`;
    m.querySelector('#r-gpc').addEventListener('input', e => { STATE.gpCol = +e.target.value; drawGridPosLab(); });
    m.querySelector('#r-gpr').addEventListener('input', e => { STATE.gpRow = +e.target.value; drawGridPosLab(); });
    m.querySelectorAll('[data-gpa]').forEach(b => b.addEventListener('click', () => { STATE.gpAct = b.getAttribute('data-gpa'); m.querySelectorAll('[data-gpa]').forEach(x=>x.classList.toggle('active', x===b)); drawGridPosLab(); }));
    drawGridPosLab();
  } else if (kind === 'venn') {
    m.innerHTML = `<div class="lab-controls">
      <div class="ctrl-box"><div class="ctrl-lbl"><span>思维模型</span><span>容斥 vs 抽屉</span></div>
        <div class="k-btns"><button class="k-btn ${STATE.vnMode==='venn'?'active':''}" data-vnm="venn">集合重叠（容斥）</button><button class="k-btn ${STATE.vnMode==='pigeon'?'active':''}" data-vnm="pigeon">抽屉原理（分球）</button></div></div>
      <div class="ctrl-box"><div class="ctrl-lbl"><span id="vn-l1">语文社团 A</span><span id="l-vn1">${STATE.vnA}</span></div><input type="range" id="r-vn1" min="5" max="18" value="${STATE.vnA}"></div>
      <div class="ctrl-box"><div class="ctrl-lbl"><span id="vn-l2">两项都参加（重叠）</span><span id="l-vn2">${STATE.vnO}</span></div><input type="range" id="r-vn2" min="0" max="10" value="${STATE.vnO}"></div>
    </div><div class="lab-canvas"><svg id="lab-svg" viewBox="0 0 640 212" style="width:100%;height:auto;display:block"></svg></div><div class="lab-readout" id="lab-out"></div>`;
    const r1 = m.querySelector('#r-vn1'), r2 = m.querySelector('#r-vn2');
    function syncVn() {
      const isV = STATE.vnMode === 'venn';
      m.querySelector('#vn-l1').textContent = isV ? '语文社团 A（数学固定 10 人）' : '待放小球总数（物体）';
      m.querySelector('#vn-l2').textContent = isV ? '两项都参加（重叠人数）' : '抽屉个数（鸽巢）';
      r1.min = isV ? 5 : 3; r1.max = isV ? 18 : 15; r1.value = isV ? STATE.vnA : STATE.vnBalls;
      r2.min = isV ? 0 : 2; r2.max = isV ? Math.min(STATE.vnA, STATE.vnB) : 5; r2.value = isV ? Math.min(STATE.vnO, Math.min(STATE.vnA, STATE.vnB)) : STATE.vnBoxes;
    }
    m.querySelectorAll('[data-vnm]').forEach(b => b.addEventListener('click', () => { STATE.vnMode = b.getAttribute('data-vnm'); m.querySelectorAll('[data-vnm]').forEach(x=>x.classList.toggle('active', x===b)); syncVn(); drawVennLab(); }));
    r1.addEventListener('input', () => { if (STATE.vnMode === 'venn') { STATE.vnA = +r1.value; const mx = Math.min(STATE.vnA, STATE.vnB); r2.max = mx; if (STATE.vnO > mx) { STATE.vnO = mx; r2.value = mx; } } else STATE.vnBalls = +r1.value; drawVennLab(); });
    r2.addEventListener('input', () => { if (STATE.vnMode === 'venn') STATE.vnO = +r2.value; else STATE.vnBoxes = +r2.value; drawVennLab(); });
    syncVn();
    drawVennLab();
  } else if (kind === 'fdp') {
    const presets = [[1,2],[1,4],[3,4],[1,5],[2,5],[1,8],[3,8],[1,3],[2,3]];
    m.innerHTML = `<div class="lab-controls">
      <div class="ctrl-box"><div class="ctrl-lbl"><span>必背互化分数</span><span>一键切换</span></div>
        <div class="k-btns">${presets.map(([n,d])=>`<button class="k-btn" data-fdp="${n},${d}">${n}/${d}</button>`).join('')}</div></div>
      <div class="ctrl-box"><div class="ctrl-lbl"><span>分子（涂色份数）</span><span id="l-fdpn">${STATE.fdpN}</span></div><input type="range" id="r-fdpn" min="1" max="${STATE.fdpD}" value="${STATE.fdpN}"></div>
      <div class="ctrl-box"><div class="ctrl-lbl"><span>分母（总份数）</span><span id="l-fdpd">${STATE.fdpD}</span></div><input type="range" id="r-fdpd" min="2" max="20" value="${STATE.fdpD}"></div>
    </div><div class="lab-canvas"><svg id="lab-svg" viewBox="0 0 640 232" style="width:100%;height:auto;display:block"></svg></div><div class="lab-readout" id="lab-out"></div>`;
    const rn = m.querySelector('#r-fdpn'), rd = m.querySelector('#r-fdpd');
    rn.addEventListener('input', () => { STATE.fdpN = +rn.value; drawFdpLab(); });
    rd.addEventListener('input', () => { STATE.fdpD = +rd.value; if (STATE.fdpN > STATE.fdpD) STATE.fdpN = STATE.fdpD; rn.max = STATE.fdpD; rn.value = STATE.fdpN; drawFdpLab(); });
    m.querySelectorAll('[data-fdp]').forEach(b => b.addEventListener('click', () => {
      const [n, d] = b.getAttribute('data-fdp').split(',').map(Number);
      STATE.fdpN = n; STATE.fdpD = d; rn.max = d; rn.value = n; rd.value = d;
      drawFdpLab();
    }));
    drawFdpLab();
  } else if (kind === 'norm') {
    m.innerHTML = `<div class="lab-controls">
      <div class="ctrl-box"><div class="ctrl-lbl"><span>模型切换</span><span>寻找不变量</span></div>
        <div class="k-btns"><button class="k-btn ${STATE.nmMode==='unit'?'active':''}" data-nmm="unit">归一（先求 1 份）</button><button class="k-btn ${STATE.nmMode==='total'?'active':''}" data-nmm="total">归总（先求总量）</button></div></div>
      <div class="ctrl-box"><div class="ctrl-lbl"><span id="nm-l1">每份单价（不变量）</span><span id="l-nm1">${STATE.nmUnit}</span></div><input type="range" id="r-nm1" min="2" max="12" value="${STATE.nmUnit}"></div>
      <div class="ctrl-box"><div class="ctrl-lbl"><span id="nm-l2">目标份数</span><span id="l-nm2">${STATE.nmCnt2}</span></div><input type="range" id="r-nm2" min="2" max="9" value="${STATE.nmCnt2}"></div>
    </div><div class="lab-canvas"><svg id="lab-svg" viewBox="0 0 640 202" style="width:100%;height:auto;display:block"></svg></div><div class="lab-readout" id="lab-out"></div>`;
    const r1 = m.querySelector('#r-nm1'), r2 = m.querySelector('#r-nm2');
    function syncNm() {
      const isU = STATE.nmMode === 'unit';
      m.querySelector('#nm-l1').textContent = isU ? '每份单价（不变量）' : '固定总量（36 颗）每盒装几颗';
      m.querySelector('#nm-l2').textContent = isU ? '新买份数' : '查看对照（总量恒为 36）';
      r1.min = isU ? 2 : 1; r1.max = isU ? 10 : 5; r1.value = isU ? STATE.nmUnit : [3,4,6,9,12].indexOf(STATE.nmPer) + 1 || 3;
      r2.disabled = !isU; r2.value = STATE.nmCnt2;
    }
    m.querySelectorAll('[data-nmm]').forEach(b => b.addEventListener('click', () => { STATE.nmMode = b.getAttribute('data-nmm'); m.querySelectorAll('[data-nmm]').forEach(x=>x.classList.toggle('active', x===b)); syncNm(); drawNormLab(); }));
    r1.addEventListener('input', () => { if (STATE.nmMode==='unit') STATE.nmUnit = +r1.value; else STATE.nmPer = [3,4,6,9,12][+r1.value-1]; drawNormLab(); });
    r2.addEventListener('input', () => { STATE.nmCnt2 = +r2.value; drawNormLab(); });
    syncNm(); drawNormLab();
  } else if (kind === 'age') {
    m.innerHTML = `<div class="lab-controls">
      <div class="ctrl-box"><div class="ctrl-lbl"><span>孩子今年年龄</span><span id="l-agc">${STATE.agChild} 岁</span></div><input type="range" id="r-agc" min="4" max="14" value="${STATE.agChild}"></div>
      <div class="ctrl-box"><div class="ctrl-lbl"><span>妈妈今年年龄</span><span id="l-agm">${STATE.agMom} 岁</span></div><input type="range" id="r-agm" min="26" max="44" value="${STATE.agMom}"></div>
      <div class="ctrl-box"><div class="ctrl-lbl"><span>穿越时间（年）</span><span id="l-agt">今年</span></div><input type="range" id="r-agt" min="-3" max="24" value="${STATE.agDt}"></div>
    </div><div class="lab-canvas"><svg id="lab-svg" viewBox="0 0 640 196" style="width:100%;height:auto;display:block"></svg></div><div class="lab-readout" id="lab-out"></div>`;
    m.querySelector('#r-agc').addEventListener('input', e => { STATE.agChild = +e.target.value; drawAgeLab(); });
    m.querySelector('#r-agm').addEventListener('input', e => { STATE.agMom = +e.target.value; drawAgeLab(); });
    m.querySelector('#r-agt').addEventListener('input', e => { STATE.agDt = +e.target.value; drawAgeLab(); });
    drawAgeLab();
  } else if (kind === 'surplus') {
    m.innerHTML = `<div class="lab-controls">
      <div class="ctrl-box"><div class="ctrl-lbl"><span>小朋友人数（隐藏待求）</span><span id="l-spn">${STATE.spN} 人</span></div><input type="range" id="r-spn" min="4" max="10" value="${STATE.spN}"></div>
      <div class="ctrl-box"><div class="ctrl-lbl"><span>方案一：每人分几颗</span><span id="l-spa">${STATE.spA} 颗</span></div><input type="range" id="r-spa" min="2" max="5" value="${STATE.spA}"></div>
      <div class="ctrl-box"><div class="ctrl-lbl"><span>方案二：每人分几颗</span><span id="l-spb">${STATE.spB} 颗</span></div><input type="range" id="r-spb" min="4" max="8" value="${STATE.spB}"></div>
    </div><div class="lab-canvas"><svg id="lab-svg" viewBox="0 0 640 202" style="width:100%;height:auto;display:block"></svg></div><div class="lab-readout" id="lab-out"></div>`;
    const ra = m.querySelector('#r-spa'), rb = m.querySelector('#r-spb');
    m.querySelector('#r-spn').addEventListener('input', e => { STATE.spN = +e.target.value; drawSurplusLab(); });
    ra.addEventListener('input', () => { STATE.spA = +ra.value; if (STATE.spB <= STATE.spA) { STATE.spB = STATE.spA + 1; rb.value = STATE.spB; } drawSurplusLab(); });
    rb.addEventListener('input', () => { STATE.spB = +rb.value; if (STATE.spB <= STATE.spA) { STATE.spA = STATE.spB - 1; ra.value = STATE.spA; } drawSurplusLab(); });
    drawSurplusLab();
  } else if (kind === 'train') {
    m.innerHTML = `<div class="lab-controls">
      <div class="ctrl-box"><div class="ctrl-lbl"><span>演示场景</span><span>盯住车头！</span></div>
        <div class="k-btns"><button class="k-btn ${STATE.tnMode==='bridge'?'active':''}" data-tnm="bridge">单车过桥</button><button class="k-btn ${STATE.tnMode==='cross'?'active':''}" data-tnm="cross">双车相向错车</button></div></div>
      <div class="ctrl-box"><div class="ctrl-lbl"><span>火车车长（米）</span><span id="l-tnl">${STATE.tnTrain} 米</span></div><input type="range" id="r-tnl" min="100" max="260" step="20" value="${STATE.tnTrain}"></div>
      <div class="ctrl-box"><div class="ctrl-lbl"><span>拖动行驶进度</span><span id="l-tnp">${STATE.tnPct}%</span></div><input type="range" id="r-tnp" min="0" max="100" value="${STATE.tnPct}"></div>
    </div><div class="lab-canvas"><svg id="lab-svg" viewBox="0 0 640 198" style="width:100%;height:auto;display:block"></svg></div><div class="lab-readout" id="lab-out"></div>`;
    m.querySelectorAll('[data-tnm]').forEach(b => b.addEventListener('click', () => { STATE.tnMode = b.getAttribute('data-tnm'); m.querySelectorAll('[data-tnm]').forEach(x=>x.classList.toggle('active', x===b)); drawTrainLab(); }));
    m.querySelector('#r-tnl').addEventListener('input', e => { STATE.tnTrain = +e.target.value; drawTrainLab(); });
    m.querySelector('#r-tnp').addEventListener('input', e => { STATE.tnPct = +e.target.value; drawTrainLab(); });
    drawTrainLab();
  } else if (kind === 'boat') {
    m.innerHTML = `<div class="lab-controls">
      <div class="ctrl-box"><div class="ctrl-lbl"><span>航行方向</span><span>顺加逆减</span></div>
        <div class="k-btns"><button class="k-btn ${STATE.btDir==='down'?'active':''}" data-btd="down">顺水航行 (+水速)</button><button class="k-btn ${STATE.btDir==='up'?'active':''}" data-btd="up">逆水航行 (−水速)</button></div></div>
      <div class="ctrl-box"><div class="ctrl-lbl"><span>静水船速 (km/h)</span><span id="l-btb">${STATE.btBoat}</span></div><input type="range" id="r-btb" min="12" max="30" step="2" value="${STATE.btBoat}"></div>
      <div class="ctrl-box"><div class="ctrl-lbl"><span>水流速度 (km/h)</span><span id="l-btw">${STATE.btWater}</span></div><input type="range" id="r-btw" min="2" max="10" step="1" value="${STATE.btWater}"></div>
    </div><div class="lab-canvas"><svg id="lab-svg" viewBox="0 0 640 202" style="width:100%;height:auto;display:block"></svg></div><div class="lab-readout" id="lab-out"></div>`;
    m.querySelectorAll('[data-btd]').forEach(b => b.addEventListener('click', () => { STATE.btDir = b.getAttribute('data-btd'); m.querySelectorAll('[data-btd]').forEach(x=>x.classList.toggle('active', x===b)); drawBoatLab(); }));
    m.querySelector('#r-btb').addEventListener('input', e => { STATE.btBoat = +e.target.value; drawBoatLab(); });
    m.querySelector('#r-btw').addEventListener('input', e => { STATE.btWater = +e.target.value; drawBoatLab(); });
    drawBoatLab();
  } else if (kind === 'clockchase') {
    m.innerHTML = `<div class="lab-controls">
      <div class="ctrl-box"><div class="ctrl-lbl"><span>整点出发时刻</span><span id="l-cch">${STATE.ccHour} 时整</span></div><input type="range" id="r-cch" min="1" max="11" value="${STATE.ccHour}"></div>
      <div class="ctrl-box"><div class="ctrl-lbl"><span>经过分钟数</span><span id="l-ccm">${STATE.ccMin.toFixed(1)} 分</span></div><input type="range" id="r-ccm" min="0" max="60" step="0.5" value="${STATE.ccMin}"></div>
      <div class="ctrl-box"><div class="ctrl-lbl"><span>一键跳到特殊时刻</span><span>5.5°/分追及</span></div>
        <div class="k-btns"><button class="k-btn" data-cck="0">首次重合</button><button class="k-btn" data-cck="90">成直角</button><button class="k-btn" data-cck="180">成直线</button></div></div>
    </div><div class="lab-canvas"><svg id="lab-svg" viewBox="0 0 640 236" style="width:100%;height:auto;display:block"></svg></div><div class="lab-readout" id="lab-out"></div>`;
    const rm = m.querySelector('#r-ccm');
    m.querySelector('#r-cch').addEventListener('input', e => { STATE.ccHour = +e.target.value; drawClockChaseLab(); });
    rm.addEventListener('input', () => { STATE.ccMin = +rm.value; drawClockChaseLab(); });
    m.querySelectorAll('[data-cck]').forEach(b => b.addEventListener('click', () => {
      const target = +b.getAttribute('data-cck'), initGap = STATE.ccHour * 30;
      let need = target === 0 ? initGap : (target === 90 ? (initGap > 90 ? initGap - 90 : initGap + 90) : (initGap >= 180 ? initGap - 180 : initGap + 180));
      STATE.ccMin = Math.min(60, need / 5.5); rm.value = STATE.ccMin.toFixed(1); drawClockChaseLab();
    }));
    drawClockChaseLab();
  } else if (kind === 'pipe') {
    m.innerHTML = `<div class="lab-controls">
      <div class="ctrl-box"><div class="ctrl-lbl"><span>工程模式</span><span>正负效率</span></div>
        <div class="k-btns"><button class="k-btn ${STATE.ppMode==='coop'?'active':''}" data-ppm="coop">双队合作</button><button class="k-btn ${STATE.ppMode==='pipe'?'active':''}" data-ppm="pipe">进水排水同开</button><button class="k-btn ${STATE.ppMode==='leave'?'active':''}" data-ppm="leave">中途离场</button></div></div>
      <div class="ctrl-box"><div class="ctrl-lbl"><span id="pp-l1">进水/甲单独用时</span><span id="l-ppa">${STATE.ppA} 时</span></div><input type="range" id="r-ppa" min="2" max="10" value="${STATE.ppA}"></div>
      <div class="ctrl-box"><div class="ctrl-lbl"><span id="pp-l2">排水/乙单独用时</span><span id="l-ppb">${STATE.ppB} 时</span></div><input type="range" id="r-ppb" min="3" max="12" value="${STATE.ppB}"></div>
    </div><div class="lab-canvas"><svg id="lab-svg" viewBox="0 0 640 212" style="width:100%;height:auto;display:block"></svg></div><div class="lab-readout" id="lab-out"></div>`;
    m.querySelectorAll('[data-ppm]').forEach(b => b.addEventListener('click', () => { STATE.ppMode = b.getAttribute('data-ppm'); m.querySelectorAll('[data-ppm]').forEach(x=>x.classList.toggle('active', x===b)); drawPipeLab(); }));
    m.querySelector('#r-ppa').addEventListener('input', e => { STATE.ppA = +e.target.value; drawPipeLab(); });
    m.querySelector('#r-ppb').addEventListener('input', e => { STATE.ppB = +e.target.value; drawPipeLab(); });
    drawPipeLab();
  } else if (kind === 'cow') {
    m.innerHTML = `<div class="lab-controls">
      <div class="ctrl-box"><div class="ctrl-lbl"><span>原有老草（份）</span><span id="l-cwo">${STATE.cwOrig} 份</span></div><input type="range" id="r-cwo" min="36" max="120" step="12" value="${STATE.cwOrig}"></div>
      <div class="ctrl-box"><div class="ctrl-lbl"><span>每日新长草（份/天）</span><span id="l-cwg">${STATE.cwGrow} 份</span></div><input type="range" id="r-cwg" min="6" max="20" step="1" value="${STATE.cwGrow}"></div>
      <div class="ctrl-box"><div class="ctrl-lbl"><span>派出牛群总头数</span><span id="l-cwc">${STATE.cwCows} 头</span></div><input type="range" id="r-cwc" min="10" max="32" value="${STATE.cwCows}"></div>
    </div><div class="lab-canvas"><svg id="lab-svg" viewBox="0 0 640 208" style="width:100%;height:auto;display:block"></svg></div><div class="lab-readout" id="lab-out"></div>`;
    m.querySelector('#r-cwo').addEventListener('input', e => { STATE.cwOrig = +e.target.value; drawCowLab(); });
    m.querySelector('#r-cwg').addEventListener('input', e => { STATE.cwGrow = +e.target.value; drawCowLab(); });
    m.querySelector('#r-cwc').addEventListener('input', e => { STATE.cwCows = +e.target.value; drawCowLab(); });
    drawCowLab();
  } else if (kind === 'conc') {
    m.innerHTML = `<div class="lab-controls">
      <div class="ctrl-box"><div class="ctrl-lbl"><span>操作模式</span><span>抓住「谁没变」</span></div>
        <div class="k-btns"><button class="k-btn ${STATE.cnMode==='water'?'active':''}" data-cnm="water">加水稀释</button><button class="k-btn ${STATE.cnMode==='salt'?'active':''}" data-cnm="salt">加盐增浓</button><button class="k-btn ${STATE.cnMode==='mix'?'active':''}" data-cnm="mix">两杯混合</button></div></div>
      <div class="ctrl-box"><div class="ctrl-lbl"><span>原溶液含盐（克）</span><span id="l-cns">${STATE.cnSalt} 克</span></div><input type="range" id="r-cns" min="10" max="40" step="5" value="${STATE.cnSalt}"></div>
      <div class="ctrl-box"><div class="ctrl-lbl"><span id="cn-l3">加入量（克）</span><span id="l-cna">${STATE.cnAdd} 克</span></div><input type="range" id="r-cna" min="0" max="150" step="10" value="${STATE.cnAdd}"></div>
    </div><div class="lab-canvas"><svg id="lab-svg" viewBox="0 0 640 212" style="width:100%;height:auto;display:block"></svg></div><div class="lab-readout" id="lab-out"></div>`;
    m.querySelectorAll('[data-cnm]').forEach(b => b.addEventListener('click', () => { STATE.cnMode = b.getAttribute('data-cnm'); m.querySelectorAll('[data-cnm]').forEach(x=>x.classList.toggle('active', x===b)); drawConcLab(); }));
    m.querySelector('#r-cns').addEventListener('input', e => { STATE.cnSalt = +e.target.value; drawConcLab(); });
    m.querySelector('#r-cna').addEventListener('input', e => { STATE.cnAdd = +e.target.value; drawConcLab(); });
    drawConcLab();
  } else if (kind === 'profit') {
    m.innerHTML = `<div class="lab-controls">
      <div class="ctrl-box"><div class="ctrl-lbl"><span>进价（成本/元）</span><span id="l-pfc">${STATE.pfCost} 元</span></div><input type="range" id="r-pfc" min="50" max="200" step="10" value="${STATE.pfCost}"></div>
      <div class="ctrl-box"><div class="ctrl-lbl"><span>加价率（定标价）</span><span id="l-pfm">+${STATE.pfMarkup}%</span></div><input type="range" id="r-pfm" min="10" max="80" step="10" value="${STATE.pfMarkup}"></div>
      <div class="ctrl-box"><div class="ctrl-lbl"><span>销售折扣</span><span id="l-pfd">${(STATE.pfDisc/10).toFixed(1)} 折</span></div><input type="range" id="r-pfd" min="50" max="100" step="5" value="${STATE.pfDisc}"></div>
    </div><div class="lab-canvas"><svg id="lab-svg" viewBox="0 0 640 206" style="width:100%;height:auto;display:block"></svg></div><div class="lab-readout" id="lab-out"></div>`;
    m.querySelector('#r-pfc').addEventListener('input', e => { STATE.pfCost = +e.target.value; drawProfitLab(); });
    m.querySelector('#r-pfm').addEventListener('input', e => { STATE.pfMarkup = +e.target.value; drawProfitLab(); });
    m.querySelector('#r-pfd').addEventListener('input', e => { STATE.pfDisc = +e.target.value; drawProfitLab(); });
    drawProfitLab();
  } else if (kind === 'cycle') {
    m.innerHTML = `<div class="lab-controls two">
      <div class="ctrl-box"><div class="ctrl-lbl"><span>每组循环周期长度 T</span><span id="l-cyp">${STATE.cyPeriod} 个一组</span></div><input type="range" id="r-cyp" min="3" max="7" value="${STATE.cyPeriod}"></div>
      <div class="ctrl-box"><div class="ctrl-lbl"><span>寻找第 N 面彩旗</span><span id="l-cyn">第 ${STATE.cyN} 面</span></div><input type="range" id="r-cyn" min="1" max="42" value="${STATE.cyN}"></div>
    </div><div class="lab-canvas"><svg id="lab-svg" viewBox="0 0 640 198" style="width:100%;height:auto;display:block"></svg></div><div class="lab-readout" id="lab-out"></div>`;
    m.querySelector('#r-cyp').addEventListener('input', e => { STATE.cyPeriod = +e.target.value; drawCycleLab(); });
    m.querySelector('#r-cyn').addEventListener('input', e => { STATE.cyN = +e.target.value; drawCycleLab(); });
    drawCycleLab();
  }
}

function drawTenFrame() {
  const a = STATE.tfA, b = STATE.tfB, need = 10 - a, rem = b - need;
  document.getElementById('l-ta').textContent = a; document.getElementById('l-tb').textContent = b;
  const add = svgHelper('lab-svg');
  const drawFrame = (ox, countA, countMoved, countB) => {
    for (let i = 0; i < 10; i++) {
      const cx = ox + (i % 5) * 48, cy = 36 + Math.floor(i / 5) * 48;
      add('rect', { x: cx, y: cy, width: 44, height: 44, rx: 6, fill: 'var(--surface-2)', stroke: 'var(--line-strong)', 'stroke-width': 1.5 });
      if (i < countA) add('circle', { cx: cx + 22, cy: cy + 22, r: 15, fill: 'var(--d1)' });
      else if (i < countA + countMoved) add('circle', { cx: cx + 22, cy: cy + 22, r: 15, fill: 'var(--d2)', stroke: 'var(--d3)', 'stroke-width': 2.5 });
      else if (i < countA + countMoved + countB) add('circle', { cx: cx + 22, cy: cy + 22, r: 15, fill: 'var(--d2)' });
    }
  };
  if (!STATE.tfMerged) { drawFrame(50, a, 0, 0); drawFrame(350, 0, 0, b); }
  else { drawFrame(50, a, Math.min(need, b), 0); drawFrame(350, 0, 0, Math.max(0, rem)); }
  add('text', { x: 170, y: 152, 'text-anchor': 'middle', fill: 'var(--title)', 'font-size': 13.5, 'font-weight': 800 }).textContent = STATE.tfMerged ? `凑满 10 个！(${a} + ${Math.min(need,b)})` : `左边：${a} 个`;
  add('text', { x: 470, y: 152, 'text-anchor': 'middle', fill: 'var(--title)', 'font-size': 13.5, 'font-weight': 800 }).textContent = STATE.tfMerged ? `右边还剩：${Math.max(0,rem)} 个` : `右边：${b} 个`;
  document.getElementById('lab-out').innerHTML = b >= need
    ? `凑十法：${a} + ${b} → 把 ${b} 拆成 <strong>${need} 和 ${rem}</strong>，先算 ${a} + ${need} = 10，再算 10 + ${rem} = <strong>${a+b}</strong>！`
    : `${a} + ${b} = <strong>${a+b}</strong>（还不够满 10，直接合起来数即可）。`;
}
function drawPlaceValue() {
  const add = svgHelper('lab-svg');
  const cols = ['千位','百位','十位','个位','十分位'], mults = ['×1000','×100','×10','×1','×0.1'], clrs = ['var(--d4)','var(--d1)','var(--d3)','var(--d2)','var(--err)'];
  STATE.pv.forEach((v, i) => {
    document.getElementById('pv-v-' + i).textContent = v;
    const x = 76 + i * 122;
    add('line', { x1: x, y1: 24, x2: x, y2: 132, stroke: 'var(--line-strong)', 'stroke-width': 4, 'stroke-linecap': 'round' });
    for (let k = 0; k < v; k++) add('rect', { x: x - 20, y: 120 - k * 10, width: 40, height: 8, rx: 4, fill: clrs[i] });
    add('text', { x, y: 150, 'text-anchor': 'middle', fill: 'var(--title)', 'font-size': 13, 'font-weight': 800 }).textContent = `${cols[i]} (${v})`;
    add('text', { x, y: 165, 'text-anchor': 'middle', fill: 'var(--text-faint)', 'font-size': 11 }).textContent = mults[i];
  });
  add('circle', { cx: 503, cy: 146, r: 4, fill: 'var(--err)' });
  const val = (STATE.pv[0]*1000 + STATE.pv[1]*100 + STATE.pv[2]*10 + STATE.pv[3] + STATE.pv[4]*0.1).toFixed(1);
  document.getElementById('lab-out').innerHTML = `当前计数：<strong>${val}</strong> = ${STATE.pv[0]}×1000 + ${STATE.pv[1]}×100 + ${STATE.pv[2]}×10 + ${STATE.pv[3]}×1 + ${STATE.pv[4]}×0.1（任一栏加到 10 即自动进位！）`;
}
function drawRemainder() {
  const tot = STATE.remTot, d = STATE.remDiv, q = Math.floor(tot / d), r = tot % d;
  document.getElementById('l-rt').textContent = tot; document.getElementById('l-rd').textContent = d;
  const add = svgHelper('lab-svg');
  const boxW = Math.min(92, 460 / Math.max(1, q));
  for (let b = 0; b < q; b++) {
    const x = 22 + b * (boxW + 8);
    add('rect', { x, y: 34, width: boxW, height: 108, rx: 10, fill: 'var(--d1-soft)', stroke: 'var(--d1)', 'stroke-width': 1.8 });
    add('text', { x: x + boxW/2, y: 24, 'text-anchor': 'middle', fill: 'var(--d1)', 'font-size': 11.5, 'font-weight': 700 }).textContent = `第${b+1}袋`;
    for (let k = 0; k < d; k++) add('circle', { cx: x + 18 + (k%2)*(boxW-36), cy: 52 + Math.floor(k/2)*22, r: 7.5, fill: 'var(--d1)' });
  }
  const rx = 28 + q * (boxW + 8);
  add('rect', { x: rx, y: 34, width: Math.max(96, 616 - rx), height: 108, rx: 10, fill: 'var(--d2-soft)', stroke: 'var(--d2)', 'stroke-dasharray': '5 4', 'stroke-width': 1.8 });
  add('text', { x: rx + 48, y: 24, 'text-anchor': 'middle', fill: 'var(--d2)', 'font-size': 11.5, 'font-weight': 800 }).textContent = `余下 ${r} 颗`;
  for (let k = 0; k < r; k++) add('circle', { cx: rx + 22 + (k%3)*26, cy: 58 + Math.floor(k/3)*26, r: 8, fill: 'var(--d2)' });
  document.getElementById('lab-out').innerHTML = `${tot} ÷ ${d} = <strong>${q} 袋 …… 余 ${r} 颗</strong>（验算：${q} × ${d} + ${r} = ${tot}；余数 ${r} &lt; 除数 ${d}，不够再装 1 袋！）`;
}
function drawFracLab() {
  const d = STATE.fracD, n = STATE.fracN, k = STATE.fracK, d2 = d * k, n2 = n * k;
  document.getElementById('l-fd').textContent = d; document.getElementById('l-fn').textContent = n; document.getElementById('l-fk').textContent = '×' + k;
  const add = svgHelper('lab-svg');
  const cx = 92, cy = 100, r = 66;
  add('circle', { cx, cy, r, fill: 'var(--surface-2)', stroke: 'var(--line-strong)', 'stroke-width': 2 });
  for (let i = 0; i < d; i++) {
    const a1 = (i/d)*Math.PI*2 - Math.PI/2, a2 = ((i+1)/d)*Math.PI*2 - Math.PI/2;
    add('path', { d: `M${cx},${cy} L${(cx+r*Math.cos(a1)).toFixed(1)},${(cy+r*Math.sin(a1)).toFixed(1)} A${r},${r} 0 ${(a2-a1)>Math.PI?1:0} 1 ${(cx+r*Math.cos(a2)).toFixed(1)},${(cy+r*Math.sin(a2)).toFixed(1)} Z`, fill: i<n?'var(--d1)':'transparent', opacity: i<n?0.85:1, stroke: 'var(--surface)', 'stroke-width': 2 });
  }
  add('text', { x: cx, y: 192, 'text-anchor': 'middle', fill: 'var(--title)', 'font-size': 13, 'font-weight': 700 }).textContent = `圆饼：${n}/${d}`;
  const bx = 205, bw = 405;
  add('text', { x: bx, y: 32, fill: 'var(--title)', 'font-size': 13.5, 'font-weight': 800 }).textContent = `原分数：${n}/${d}（分数单位 1/${d}）`;
  for (let i = 0; i < d; i++) add('rect', { x: bx+i*(bw/d), y: 42, width: bw/d, height: 42, rx: 3, fill: i<n?'var(--d1)':'var(--surface-2)', stroke: 'var(--surface)', 'stroke-width': 2 });
  const ax = bx + (n/d)*bw;
  add('line', { x1: ax, y1: 40, x2: ax, y2: 180, stroke: 'var(--d2)', 'stroke-width': 2.5, 'stroke-dasharray': '5 4' });
  add('text', { x: bx, y: 118, fill: 'var(--title)', 'font-size': 13.5, 'font-weight': 800 }).textContent = `同乘 ${k}：${n2}/${d2}（份数切细，取数翻倍）`;
  for (let i = 0; i < d2; i++) add('rect', { x: bx+i*(bw/d2), y: 128, width: bw/d2, height: 42, rx: 2, fill: i<n2?'var(--d3)':'var(--surface-2)', stroke: 'var(--surface)', 'stroke-width': d2>20?1:1.6 });
  document.getElementById('lab-out').innerHTML = `结论：${n}/${d} = ${n2}/${d2} —— 橙色对齐线不动，涂色总长永远占整体的 <strong>${Math.round(n/d*1000)/10}%</strong>。`;
}
function drawAngleLab() {
  const deg = STATE.angDeg; document.getElementById('l-ang').textContent = deg + '°';
  const add = svgHelper('lab-svg');
  const cx = 320, cy = 152, R = 110;
  add('path', { d: `M${cx-R},${cy} A${R},${R} 0 0 1 ${cx+R},${cy} Z`, fill: 'var(--surface-2)', stroke: 'var(--line-strong)', 'stroke-width': 1.5 });
  for (let a = 0; a <= 180; a += 15) {
    const rad = a * Math.PI / 180, len = a % 30 === 0 ? 12 : 6;
    add('line', { x1: cx + (R-len)*Math.cos(rad), y1: cy - (R-len)*Math.sin(rad), x2: cx + R*Math.cos(rad), y2: cy - R*Math.sin(rad), stroke: 'var(--text-faint)', 'stroke-width': 1 });
  }
  const rad = deg * Math.PI / 180, ex = cx + (R+18)*Math.cos(rad), ey = cy - (R+18)*Math.sin(rad);
  const ar = 42, ax = cx + ar*Math.cos(rad), ay = cy - ar*Math.sin(rad);
  if (deg === 360) add('circle', { cx, cy, r: ar, fill: 'var(--d1-soft)', stroke: 'var(--d1)', 'stroke-width': 2.5 });
  else add('path', { d: `M${cx},${cy} L${cx+ar},${cy} A${ar},${ar} 0 ${deg>180?1:0} 0 ${ax.toFixed(1)},${ay.toFixed(1)} Z`, fill: 'var(--d1-soft)', stroke: 'var(--d1)', 'stroke-width': 2 });
  add('line', { x1: cx, y1: cy, x2: cx + R + 22, y2: cy, stroke: 'var(--title)', 'stroke-width': 3, 'stroke-linecap': 'round' });
  add('line', { x1: cx, y1: cy, x2: ex, y2: ey, stroke: 'var(--d1)', 'stroke-width': 3.5, 'stroke-linecap': 'round' });
  add('circle', { cx, cy, r: 5, fill: 'var(--d2)' });
  const kind = deg < 90 ? '锐角（小于 90°）' : deg === 90 ? '直角（正好 90°）' : deg < 180 ? '钝角（90° ~ 180° 之间）' : deg === 180 ? '平角（两条边成一条直线）' : deg < 360 ? '优角（超过平角）' : '周角（转满一圈 = 2 平角 = 4 直角）';
  document.getElementById('lab-out').innerHTML = `当前角度：<strong>${deg}°</strong> → 属于 <strong>${kind}</strong>。角的大小只看两边张开的程度，与画出的边长无关！`;
}
function drawAreaLab() {
  const b = STATE.areaB, h = STATE.areaH, t = STATE.areaT / 100, sc = 36;
  document.getElementById('l-ab').textContent = `底 ${b} × 高 ${h}`; document.getElementById('l-at').textContent = STATE.areaT + '%';
  const add = svgHelper('lab-svg');
  const x0 = 130, y0 = 165, W = b * sc, H = h * sc * 0.72, skew = 56;
  if (STATE.areaShape === 'para') {
    add('polygon', { points: `${x0+skew},${y0} ${x0+W},${y0} ${x0+W+skew},${y0-H} ${x0+skew},${y0-H}`, fill: 'var(--d1-soft)', stroke: 'var(--d1)', 'stroke-width': 2 });
    const dx = t * W;
    add('polygon', { points: `${x0+dx},${y0} ${x0+skew+dx},${y0} ${x0+skew+dx},${y0-H}`, fill: 'var(--d3)', opacity: 0.78, stroke: 'var(--d3)', 'stroke-width': 2 });
    add('line', { x1: x0+skew, y1: y0-H, x2: x0+skew, y2: y0, stroke: 'var(--d2)', 'stroke-dasharray': '5 4', 'stroke-width': 2 });
    document.getElementById('lab-out').innerHTML = `平行四边形沿高剪开右移 → 拼成长方形：面积 = 底 × 高 = <strong>${b} × ${h} = ${b*h}</strong>。`;
  } else {
    add('polygon', { points: `${x0},${y0} ${x0+W},${y0} ${x0+skew},${y0-H}`, fill: 'var(--d1-soft)', stroke: 'var(--d1)', 'stroke-width': 2 });
    const mx = x0 + (W + skew) / 2, my = y0 - H / 2;
    const g = add('g', { transform: `rotate(${(t*180).toFixed(1)} ${mx} ${my})` });
    add('polygon', { points: `${x0},${y0} ${x0+W},${y0} ${x0+skew},${y0-H}`, fill: 'var(--d3)', opacity: 0.72, stroke: 'var(--d3)', 'stroke-width': 2 }, g);
    document.getElementById('lab-out').innerHTML = `两个完全一样的三角形拼成平行四边形 → 单个三角形面积 = 底 × 高 ÷ 2 = <strong>${b} × ${h} ÷ 2 = ${b*h/2}</strong>。`;
  }
}
function drawCircleLab() {
  const N = STATE.cirN; document.getElementById('l-cn').textContent = N + ' 份';
  const add = svgHelper('lab-svg');
  const cx = 110, cy = 98, r = 68;
  for (let i = 0; i < N; i++) {
    const a1 = (i/N)*Math.PI*2, a2 = ((i+1)/N)*Math.PI*2;
    add('path', { d: `M${cx},${cy} L${(cx+r*Math.cos(a1)).toFixed(1)},${(cy+r*Math.sin(a1)).toFixed(1)} A${r},${r} 0 0 1 ${(cx+r*Math.cos(a2)).toFixed(1)},${(cy+r*Math.sin(a2)).toFixed(1)} Z`, fill: i < N/2 ? 'var(--d1)' : 'var(--d3)', opacity: 0.8, stroke: 'var(--surface)', 'stroke-width': 1 });
  }
  if (STATE.cirOpen) {
    const half = N / 2, w = 280 / half, ox = 250, oy = 135;
    for (let i = 0; i < half; i++) {
      const x = ox + i * w;
      add('polygon', { points: `${x},${oy} ${x+w},${oy} ${x+w/2},${oy-r}`, fill: 'var(--d1)', opacity: 0.85, stroke: 'var(--surface)', 'stroke-width': 0.8 });
      add('polygon', { points: `${x+w/2},${oy-r} ${x+1.5*w},${oy-r} ${x+w},${oy}`, fill: 'var(--d3)', opacity: 0.85, stroke: 'var(--surface)', 'stroke-width': 0.8 });
    }
    add('text', { x: ox + 145, y: 162, 'text-anchor': 'middle', fill: 'var(--title)', 'font-size': 13, 'font-weight': 800 }).textContent = '底 ≈ 圆周长的一半 (πr)   ×   高 ≈ 半径 (r)';
  }
  document.getElementById('lab-out').innerHTML = `切成 <strong>${N} 份</strong>对插拼合：份数越多，上下边越直，越接近长方形 → 圆面积 S = πr × r = <strong>πr²</strong>！`;
}
function drawSolidLab() {
  const a = STATE.solA, b = STATE.solB, h = STATE.solH;
  document.getElementById('l-sa').textContent = a; document.getElementById('l-sb').textContent = b; document.getElementById('l-sh').textContent = h + ' 层';
  const add = svgHelper('lab-svg');
  const s = 26, dx = 14, dy = -10, ox = 220, oy = 175;
  for (let z = 0; z < h; z++) {
    for (let y = b - 1; y >= 0; y--) {
      for (let x = 0; x < a; x++) {
        const px = ox + x * s + y * dx, py = oy - z * s + y * dy;
        add('rect', { x: px, y: py - s, width: s, height: s, fill: z===h-1?'var(--d1)':'var(--d1-soft)', stroke: 'var(--surface)', 'stroke-width': 1.2 });
        add('polygon', { points: `${px},${py-s} ${px+dx},${py-s+dy} ${px+s+dx},${py-s+dy} ${px+s},${py-s}`, fill: z===h-1?'var(--d3)':'var(--d3-soft)', stroke: 'var(--surface)', 'stroke-width': 1 });
        add('polygon', { points: `${px+s},${py-s} ${px+s+dx},${py-s+dy} ${px+s+dx},${py+dy} ${px+s},${py}`, fill: 'var(--d4)', opacity: z===h-1?0.85:0.45, stroke: 'var(--surface)', 'stroke-width': 1 });
      }
    }
  }
  document.getElementById('lab-out').innerHTML = `每层有 ${a} × ${b} = <strong>${a*b}</strong> 个单位小正方体，一共 <strong>${h}</strong> 层 → 体积 V = ${a} × ${b} × ${h} = <strong>${a*b*h}</strong>，表面积 S = <strong>${2*(a*b+b*h+a*h)}</strong>。`;
}
function drawBalanceLab() {
  const step = STATE.balStep; document.getElementById('l-bs').textContent = '第 ' + step + ' 步';
  const add = svgHelper('lab-svg');
  add('polygon', { points: '320,132 295,172 345,172', fill: 'var(--line-strong)' });
  add('line', { x1: 120, y1: 132, x2: 520, y2: 132, stroke: 'var(--title)', 'stroke-width': 4, 'stroke-linecap': 'round' });
  add('rect', { x: 95, y: 124, width: 140, height: 8, rx: 4, fill: 'var(--d1)' });
  add('rect', { x: 405, y: 124, width: 140, height: 8, rx: 4, fill: 'var(--d3)' });
  const xs = step === 2 ? 1 : 2, l1 = step === 0 ? 3 : 0, r1 = step === 0 ? 11 : (step === 1 ? 8 : 4);
  for (let i = 0; i < xs; i++) { add('rect', { x: 108+i*44, y: 80, width: 38, height: 42, rx: 8, fill: 'var(--d1)' }); add('text', { x: 127+i*44, y: 107, 'text-anchor': 'middle', fill: '#fff', 'font-size': 16, 'font-weight': 800 }).textContent = 'x'; }
  for (let i = 0; i < l1; i++) add('circle', { cx: 205+(i%2)*18, cy: 112-Math.floor(i/2)*18, r: 8, fill: 'var(--d2)' });
  for (let i = 0; i < r1; i++) { add('circle', { cx: 422+(i%4)*26, cy: 112-Math.floor(i/4)*22, r: 9, fill: 'var(--d3)' }); add('text', { x: 422+(i%4)*26, y: 116-Math.floor(i/4)*22, 'text-anchor': 'middle', fill: '#fff', 'font-size': 10, 'font-weight': 800 }).textContent = '1'; }
  document.getElementById('lab-out').innerHTML = ['原始方程：2x + 3 = 11，天平平衡。','两边同时拿走 3 个 1 克球 → 2x = 8，天平依然平衡！','两边同时平均分成 2 份、各留 1 份 → <strong>x = 4</strong>！'][step];
}
function drawChickenLab() {
  const H = STATE.chHeads, R = STATE.chRabbits, C = H - R, legs = C * 2 + R * 4;
  document.getElementById('l-chh').textContent = H; document.getElementById('l-chr').textContent = R;
  const add = svgHelper('lab-svg');
  const step = Math.min(44, 580 / H), sx = (640 - step * (H - 1)) / 2;
  for (let i = 0; i < H; i++) {
    const isRab = i >= C, x = sx + i * step;
    add('circle', { cx: x, cy: 64, r: 14, fill: isRab?'var(--d4-soft)':'var(--d2-soft)', stroke: isRab?'var(--d4)':'var(--d2)', 'stroke-width': 2 });
    add('text', { x, y: 69, 'text-anchor': 'middle', 'font-size': 14 }).textContent = isRab ? '🐰' : '🐔';
    const tl = isRab ? 4 : 2;
    for (let l = 0; l < tl; l++) {
      const lifted = STATE.chLifted && l < 2;
      add('line', { x1: x-(tl-1)*4+l*8, y1: 80, x2: x-(tl-1)*4+l*8, y2: lifted?92:138, stroke: lifted?'var(--line-strong)':(isRab?'var(--d4)':'var(--d2)'), 'stroke-width': 3, 'stroke-dasharray': lifted?'3 2':'none' });
    }
  }
  add('line', { x1: 24, y1: 142, x2: 616, y2: 142, stroke: 'var(--line-strong)', 'stroke-width': 2 });
  const rem = legs - H * 2;
  document.getElementById('lab-out').innerHTML = STATE.chLifted
    ? `全部抬起 2 只脚：抬走 ${H*2} 只，地上剩 <strong>${rem}</strong> 只（全是兔子的！）→ 兔 = ${rem} ÷ 2 = <strong>${R} 只</strong>，鸡 = <strong>${C} 只</strong>！`
    : `笼子里共 ${H} 个头、${legs} 只脚。点击「全部抬起 2 只脚」看看神奇瞬间！`;
}
function drawMotionLab() {
  const v1 = STATE.motV1, v2 = STATE.motV2, pct = STATE.motT / 100;
  document.getElementById('l-mv').textContent = `甲 ${v1} / 乙 ${v2}`; document.getElementById('l-mt').textContent = STATE.motT + '%';
  const add = svgHelper('lab-svg');
  add('line', { x1: 50, y1: 105, x2: 590, y2: 105, stroke: 'var(--line-strong)', 'stroke-width': 4 });
  if (STATE.motMode === 'meet') {
    const totalS = (v1 + v2) * 3, t = 3 * pct, x1 = 50 + (v1 * t / totalS) * 540, x2 = 590 - (v2 * t / totalS) * 540;
    add('line', { x1: 50, y1: 105, x2: x1, y2: 105, stroke: 'var(--d1)', 'stroke-width': 6 });
    add('line', { x1: x2, y1: 105, x2: 590, y2: 105, stroke: 'var(--d3)', 'stroke-width': 6 });
    add('text', { x: x1, y: 82, 'text-anchor': 'middle', 'font-size': 22 }).textContent = '🚗';
    add('text', { x: x2, y: 82, 'text-anchor': 'middle', 'font-size': 22 }).textContent = '🚙';
    document.getElementById('lab-out').innerHTML = `相向相遇（总距 ${totalS} km）：已行 <strong>${t.toFixed(1)} 小时</strong>，甲行 ${Math.round(v1*t)} km + 乙行 ${Math.round(v2*t)} km = 速度和(${v1+v2}) × 时间！`;
  } else {
    const gap = (v1 - v2) * 3, t = 3 * pct, maxD = v1 * 3;
    const x1 = 50 + (v1 * t / maxD) * 520, x2 = 50 + ((gap + v2 * t) / maxD) * 520;
    add('line', { x1: 50, y1: 105, x2: x1, y2: 105, stroke: 'var(--d1)', 'stroke-width': 6 });
    add('text', { x: x1, y: 78, 'text-anchor': 'middle', 'font-size': 22 }).textContent = '🏎️';
    add('text', { x: x2, y: 86, 'text-anchor': 'middle', 'font-size': 20 }).textContent = '🚙';
    document.getElementById('lab-out').innerHTML = `同向追及（原相距 ${gap} km）：每小时追近速度差 <strong>${v1-v2} km</strong>，${t.toFixed(1)} 小时后还差 <strong>${Math.max(0, Math.round(gap - (v1-v2)*t))} km</strong>！`;
  }
}
function drawAverageLab() {
  const vals = STATE.avgVals, sum = vals.reduce((a,b)=>a+b,0), avg = sum / vals.length;
  vals.forEach((v,i) => document.getElementById('l-av-'+i).textContent = v);
  const add = svgHelper('lab-svg');
  const yBase = 160, sc = 11, avgY = yBase - avg * sc;
  vals.forEach((v, i) => {
    const x = 110 + i * 120, h = (STATE.avgFlat ? avg : v) * sc;
    add('rect', { x, y: yBase - h, width: 64, height: h, rx: 6, fill: STATE.avgFlat ? 'var(--d3)' : (v > avg ? 'var(--d1)' : 'var(--d2)'), opacity: 0.85 });
    add('text', { x: x + 32, y: yBase - h - 6, 'text-anchor': 'middle', fill: 'var(--title)', 'font-size': 13, 'font-weight': 800 }).textContent = STATE.avgFlat ? avg.toFixed(1) : v;
  });
  add('line', { x1: 60, y1: avgY, x2: 580, y2: avgY, stroke: 'var(--err)', 'stroke-width': 2.5, 'stroke-dasharray': '6 4' });
  add('text', { x: 584, y: avgY + 4, fill: 'var(--err)', 'font-size': 12.5, 'font-weight': 800 }).textContent = '平均 ' + avg.toFixed(1);
  document.getElementById('lab-out').innerHTML = `总数 = ${vals.join(' + ')} = <strong>${sum}</strong>，平均数 = ${sum} ÷ 4 = <strong>${avg.toFixed(2)}</strong>（高于红线的部分刚好填补低于红线的空缺！）`;
}

function drawTreeLab() {
  const kind = STATE.trKind, L = STATE.trLen, g = STATE.trGap;
  const segs = Math.max(1, Math.round(L / g));
  const trees = kind === 'both' ? segs + 1 : kind === 'none' ? Math.max(0, segs - 1) : segs;
  document.getElementById('l-trl').textContent = `${L} 米`;
  document.getElementById('l-trg').textContent = `${g} 米`;
  const add = svgHelper('lab-svg');

  if (kind === 'ring') {
    const cx = 200, cy = 102, R = 74;
    add('circle', { cx, cy, r: R, fill: 'var(--d3-soft)', stroke: 'var(--d3)', 'stroke-width': 3, 'stroke-dasharray': '6 4' });
    for (let i = 0; i < segs; i++) {
      const ang = -Math.PI / 2 + (i * 2 * Math.PI) / segs;
      const tx = cx + R * Math.cos(ang), ty = cy + R * Math.sin(ang);
      add('circle', { cx: tx, cy: ty, r: 9, fill: 'var(--d3)', stroke: 'var(--surface)', 'stroke-width': 1.8 });
      add('text', { x: tx, y: ty + 3.5, 'text-anchor': 'middle', fill: '#fff', 'font-size': 9.5, 'font-weight': 800 }).textContent = i + 1;
    }
    add('text', { x: cx, y: cy - 4, 'text-anchor': 'middle', fill: 'var(--title)', 'font-size': 13.5, 'font-weight': 800 }).textContent = `封闭周长 ${L} 米`;
    add('text', { x: cx, y: cy + 16, 'text-anchor': 'middle', fill: 'var(--d3)', 'font-size': 12, 'font-weight': 700 }).textContent = `${segs} 段 = ${trees} 棵`;

    add('rect', { x: 356, y: 36, width: 252, height: 128, rx: 10, fill: 'var(--surface-2)', stroke: 'var(--line)' });
    add('text', { x: 482, y: 68, 'text-anchor': 'middle', fill: 'var(--title)', 'font-size': 15, 'font-weight': 800 }).textContent = '封闭图形：首尾相接';
    add('text', { x: 482, y: 98, 'text-anchor': 'middle', fill: 'var(--d1)', 'font-size': 13.5, 'font-weight': 700 }).textContent = `间隔段数 = ${L} ÷ ${g} = ${segs} 段`;
    add('text', { x: 482, y: 128, 'text-anchor': 'middle', fill: 'var(--d3)', 'font-size': 15, 'font-weight': 800 }).textContent = `植树棵数 = 段数 = ${trees} 棵`;
    add('text', { x: 482, y: 150, 'text-anchor': 'middle', fill: 'var(--text-faint)', 'font-size': 11 }).textContent = '每 1 棵树恰好对应顺时针 1 段间隔';
  } else {
    const x0 = 56, x1 = 584, yRoad = 132, step = (x1 - x0) / segs;
    add('rect', { x: x0 - 12, y: yRoad - 4, width: x1 - x0 + 24, height: 10, rx: 5, fill: 'var(--surface-2)', stroke: 'var(--line-strong)' });
    // Segment arcs & numbers
    for (let i = 0; i < segs; i++) {
      const sx = x0 + i * step, ex = sx + step;
      add('path', { d: `M${sx+2},${yRoad+10} Q${(sx+ex)/2},${yRoad+30} ${ex-2},${yRoad+10}`, fill: 'none', stroke: 'var(--d1)', 'stroke-width': 1.6 });
      if (segs <= 12) add('text', { x: (sx+ex)/2, y: yRoad + 36, 'text-anchor': 'middle', fill: 'var(--d1)', 'font-size': 11, 'font-weight': 700 }).textContent = `第${i+1}段`;
    }
    // Trees
    const startI = kind === 'none' ? 1 : 0;
    const endI = (kind === 'one' || kind === 'none') ? segs - 1 : segs;
    let cnt = 0;
    for (let i = 0; i <= segs; i++) {
      const px = x0 + i * step;
      if (i >= startI && i <= endI) {
        cnt++;
        add('line', { x1: px, y1: yRoad - 4, x2: px, y2: yRoad - 28, stroke: '#92400E', 'stroke-width': 4, 'stroke-linecap': 'round' });
        add('circle', { cx: px, cy: yRoad - 40, r: segs > 10 ? 11 : 14, fill: 'var(--d3)', stroke: 'var(--surface)', 'stroke-width': 1.5 });
        add('text', { x: px, y: yRoad - 36, 'text-anchor': 'middle', fill: '#fff', 'font-size': segs > 10 ? 9.5 : 11, 'font-weight': 800 }).textContent = cnt;
      } else {
        add('circle', { cx: px, cy: yRoad - 18, r: 7, fill: 'none', stroke: 'var(--err)', 'stroke-width': 1.8, 'stroke-dasharray': '3 2' });
        add('text', { x: px, y: yRoad - 32, 'text-anchor': 'middle', fill: 'var(--err)', 'font-size': 10.5, 'font-weight': 700 }).textContent = '不栽';
      }
    }
    add('text', { x: 320, y: 28, 'text-anchor': 'middle', fill: 'var(--title)', 'font-size': 13.5, 'font-weight': 800 }).textContent = `总长 ${L} 米 ÷ 间距 ${g} 米 = ${segs} 段  →  共栽 ${trees} 棵树`;
  }

  const ruleMap = {
    both: `两端都栽：棵数 = 段数 + 1 = ${segs} + 1 = <strong>${trees} 棵</strong>（一棵配一段，最后多出 1 棵！）`,
    one:  `只栽一端：棵数 = 段数 = <strong>${trees} 棵</strong>（一棵配一段，一一对应）`,
    none: `两端都不栽：棵数 = 段数 − 1 = ${segs} − 1 = <strong>${trees} 棵</strong>（首尾两头都不栽，比段数少 1）`,
    ring: `封闭图形：棵数 = 段数 = <strong>${trees} 棵</strong>（首尾重合，相当于只栽一端）`
  };
  document.getElementById('lab-out').innerHTML = `间隔段数 = ${L} ÷ ${g} = <strong>${segs} 段</strong> ｜ ${ruleMap[kind]}`;
}

function drawClockLab() {
  const total = STATE.ckMin;
  const h24 = Math.floor(total / 60), mm = total % 60;
  const pad = n => String(n).padStart(2, '0');
  const period = h24 < 6 ? '凌晨' : h24 < 12 ? '上午' : h24 === 12 ? '中午' : h24 < 18 ? '下午' : '晚上';
  const h12 = h24 % 12 === 0 ? 12 : h24 % 12;
  document.getElementById('l-ckm').textContent = `${pad(h24)}:${pad(mm)}`;
  const add = svgHelper('lab-svg');

  const cx = 148, cy = 110, R = 88;
  add('circle', { cx, cy, r: R, fill: 'var(--surface)', stroke: 'var(--d1)', 'stroke-width': 3.5 });
  for (let i = 0; i < 60; i++) {
    const a = (i * 6 - 90) * Math.PI / 180;
    const isH = i % 5 === 0;
    const r1 = isH ? R - 11 : R - 5;
    add('line', { x1: cx + r1 * Math.cos(a), y1: cy + r1 * Math.sin(a), x2: cx + (R - 2) * Math.cos(a), y2: cy + (R - 2) * Math.sin(a), stroke: isH ? 'var(--title)' : 'var(--line-strong)', 'stroke-width': isH ? 2.2 : 1 });
    if (isH) {
      const num = i === 0 ? 12 : i / 5;
      add('text', { x: cx + (R - 23) * Math.cos(a), y: cy + (R - 23) * Math.sin(a) + 4.5, 'text-anchor': 'middle', fill: 'var(--title)', 'font-size': 12.5, 'font-weight': 800 }).textContent = num;
    }
  }
  // Hour & Minute hands
  const mAng = (mm * 6 - 90) * Math.PI / 180;
  const hAng = (((h24 % 12) * 30 + mm * 0.5) - 90) * Math.PI / 180;
  add('line', { x1: cx, y1: cy, x2: cx + 46 * Math.cos(hAng), y2: cy + 46 * Math.sin(hAng), stroke: 'var(--err)', 'stroke-width': 5, 'stroke-linecap': 'round' });
  add('line', { x1: cx, y1: cy, x2: cx + 68 * Math.cos(mAng), y2: cy + 68 * Math.sin(mAng), stroke: 'var(--d1)', 'stroke-width': 3.2, 'stroke-linecap': 'round' });
  add('circle', { cx, cy, r: 5, fill: 'var(--title)' });

  // Right digital & 24h conversion panel
  add('rect', { x: 274, y: 24, width: 336, height: 170, rx: 12, fill: 'var(--surface-2)', stroke: 'var(--line)' });
  add('text', { x: 442, y: 54, 'text-anchor': 'middle', fill: 'var(--text-faint)', 'font-size': 12, 'font-weight': 700 }).textContent = '12 时计时法（普通计时法）';
  add('text', { x: 442, y: 84, 'text-anchor': 'middle', fill: 'var(--d2)', 'font-size': 21, 'font-weight': 800 }).textContent = `${period} ${h12}:${pad(mm)}`;
  add('line', { x1: 304, y1: 102, x2: 580, y2: 102, stroke: 'var(--line)', 'stroke-width': 1.2 });
  add('text', { x: 442, y: 126, 'text-anchor': 'middle', fill: 'var(--text-faint)', 'font-size': 12, 'font-weight': 700 }).textContent = '24 时计时法（国际标准）';
  add('text', { x: 442, y: 158, 'text-anchor': 'middle', fill: 'var(--d1)', 'font-size': 24, 'font-weight': 800 }).textContent = `${pad(h24)}:${pad(mm)}`;
  const rule = h24 >= 13 ? `下午/晚上转 24 时：小时数 + 12（${h12} + 12 = ${h24}）` : h24 === 0 ? '凌晨 12 时在 24 时计时法中记作 00 时' : '中午 12 时及以前：去掉时段词即可';
  add('text', { x: 442, y: 182, 'text-anchor': 'middle', fill: 'var(--d3)', 'font-size': 11.5, 'font-weight': 700 }).textContent = rule;

  const degH = ((h24 % 12) * 30 + mm * 0.5) % 360, degM = (mm * 6) % 360;
  let diff = Math.abs(degH - degM); if (diff > 180) diff = 360 - diff;
  document.getElementById('lab-out').innerHTML = `普通计时法 <strong>${period} ${h12}:${pad(mm)}</strong> ＝ 24 时计时法 <strong>${pad(h24)}:${pad(mm)}</strong> ｜ 此时红时针与蓝分针夹角为 <strong>${diff.toFixed(1)}°</strong>（1 小时 = 60 分，时针每走 1 大格 = 30°）。`;
}

function drawSieveLab() {
  const add = svgHelper('lab-svg');
  if (STATE.svMode === 'gcd') {
    const a = STATE.svA, b = STATE.svB;
    document.getElementById('l-sva').textContent = a;
    document.getElementById('l-svb').textContent = b;
    const factorize = n => { const res = []; let d = 2, x = n; while (x > 1) { while (x % d === 0) { res.push(d); x /= d; } d++; } return res; };
    const fa = factorize(a), fb = factorize(b);
    const common = [], onlyA = [], fbCopy = [...fb];
    fa.forEach(p => { const idx = fbCopy.indexOf(p); if (idx >= 0) { common.push(p); fbCopy.splice(idx, 1); } else onlyA.push(p); });
    const onlyB = fbCopy;
    const gcd = common.reduce((x, y) => x * y, 1);
    const lcm = (a * b) / gcd;

    // Two overlapping Venn circles
    add('circle', { cx: 230, cy: 108, r: 78, fill: 'var(--d1-soft)', stroke: 'var(--d1)', 'stroke-width': 2.2, opacity: 0.85 });
    add('circle', { cx: 344, cy: 108, r: 78, fill: 'var(--d3-soft)', stroke: 'var(--d3)', 'stroke-width': 2.2, opacity: 0.78 });
    add('text', { x: 185, y: 22, 'text-anchor': 'middle', fill: 'var(--d1)', 'font-size': 13, 'font-weight': 800 }).textContent = `A = ${a}（${fa.join('×')}）`;
    add('text', { x: 390, y: 22, 'text-anchor': 'middle', fill: 'var(--d3)', 'font-size': 13, 'font-weight': 800 }).textContent = `B = ${b}（${fb.join('×')}）`;

    add('text', { x: 194, y: 98, 'text-anchor': 'middle', fill: 'var(--text-faint)', 'font-size': 10.5 }).textContent = 'A 独有';
    add('text', { x: 194, y: 120, 'text-anchor': 'middle', fill: 'var(--d1)', 'font-size': 14.5, 'font-weight': 800 }).textContent = onlyA.length ? onlyA.join(' × ') : '无';

    add('text', { x: 287, y: 98, 'text-anchor': 'middle', fill: 'var(--err)', 'font-size': 10.5, 'font-weight': 700 }).textContent = '公共质因数';
    add('text', { x: 287, y: 120, 'text-anchor': 'middle', fill: 'var(--err)', 'font-size': 15, 'font-weight': 800 }).textContent = common.length ? common.join(' × ') : '1（互质）';

    add('text', { x: 380, y: 98, 'text-anchor': 'middle', fill: 'var(--text-faint)', 'font-size': 10.5 }).textContent = 'B 独有';
    add('text', { x: 380, y: 120, 'text-anchor': 'middle', fill: 'var(--d3)', 'font-size': 14.5, 'font-weight': 800 }).textContent = onlyB.length ? onlyB.join(' × ') : '无';

    // Result box
    add('rect', { x: 452, y: 38, width: 170, height: 140, rx: 10, fill: 'var(--surface-2)', stroke: 'var(--line)' });
    add('text', { x: 537, y: 66, 'text-anchor': 'middle', fill: 'var(--err)', 'font-size': 13, 'font-weight': 800 }).textContent = `最大公因数 = ${gcd}`;
    add('text', { x: 537, y: 86, 'text-anchor': 'middle', fill: 'var(--text-faint)', 'font-size': 10.5 }).textContent = '（交集全部相乘）';
    add('text', { x: 537, y: 120, 'text-anchor': 'middle', fill: 'var(--d1)', 'font-size': 13, 'font-weight': 800 }).textContent = `最小公倍数 = ${lcm}`;
    add('text', { x: 537, y: 140, 'text-anchor': 'middle', fill: 'var(--text-faint)', 'font-size': 10.5 }).textContent = '（独有×公共×独有）';
    add('text', { x: 537, y: 166, 'text-anchor': 'middle', fill: 'var(--d3)', 'font-size': 11, 'font-weight': 700 }).textContent = `${a}×${b} = ${gcd}×${lcm} = ${a*b} ✓`;

    document.getElementById('lab-out').innerHTML = `(${a}, ${b}) = <strong>${gcd}</strong>（最大公因数），[${a}, ${b}] = <strong>${lcm}</strong>（最小公倍数），且恒满足 <strong>A × B = 最大公因数 × 最小公倍数 = ${a*b}</strong>！`;
  } else {
    const f = STATE.svFilter;
    const isPrime = n => { if (n < 2) return false; for (let i = 2; i * i <= n; i++) if (n % i === 0) return false; return true; };
    const match = n => f === 'prime' ? isPrime(n) : f === 'm2' ? n % 2 === 0 : f === 'm3' ? n % 3 === 0 : n % 5 === 0;
    let cnt = 0;
    for (let n = 1; n <= 50; n++) {
      const col = (n - 1) % 10, row = Math.floor((n - 1) / 10);
      const x = 36 + col * 57, y = 14 + row * 38;
      const hit = match(n);
      if (hit) cnt++;
      const isOne = n === 1 && f === 'prime';
      add('rect', { x, y, width: 51, height: 32, rx: 6, fill: hit ? 'var(--d1)' : (isOne ? 'var(--warn-soft)' : 'var(--surface-2)'), stroke: isOne ? 'var(--warn)' : 'var(--line)' });
      add('text', { x: x + 25.5, y: y + 21, 'text-anchor': 'middle', fill: hit ? '#fff' : (isOne ? 'var(--warn-text)' : 'var(--text-sub)'), 'font-size': 13, 'font-weight': hit || isOne ? 800 : 600 }).textContent = isOne ? '1★' : n;
    }
    const tips = {
      prime: `1~50 中共有 <strong>${cnt} 个质数</strong>（2 是唯一的偶质数；特别注意 <strong>1 既不是质数也不是合数</strong>！）`,
      m2: `1~50 中 2 的倍数共 <strong>${cnt} 个</strong>：个位数字一定是 0、2、4、6、8（偶数）。`,
      m3: `1~50 中 3 的倍数共 <strong>${cnt} 个</strong>：各个数位上的数字之和是 3 的倍数（斜线规律一目了然！）。`,
      m5: `1~50 中 5 的倍数共 <strong>${cnt} 个</strong>：个位数字一定是 0 或 5（整齐排在第 5 列和第 10 列！）。`
    };
    document.getElementById('lab-out').innerHTML = tips[f];
  }
}

function drawSumDiffLab() {
  const mode = STATE.sdMode;
  const add = svgHelper('lab-svg');
  if (mode === 'sd') {
    const S = STATE.sdSum, D = STATE.sdDiff;
    const big = (S + D) / 2, small = (S - D) / 2;
    document.getElementById('l-sd1').textContent = S;
    document.getElementById('l-sd2').textContent = D;
    const sc = 320 / big, x0 = 96;

    // Big bar
    add('text', { x: 84, y: 64, 'text-anchor': 'end', fill: 'var(--d1)', 'font-size': 13, 'font-weight': 800 }).textContent = '大数';
    add('rect', { x: x0, y: 44, width: big * sc, height: 30, rx: 6, fill: 'var(--d1-soft)', stroke: 'var(--d1)', 'stroke-width': 2 });
    add('text', { x: x0 + (big*sc)/2, y: 64, 'text-anchor': 'middle', fill: 'var(--d1)', 'font-size': 13, 'font-weight': 800 }).textContent = `${big}`;

    // Small bar + dashed diff extension
    add('text', { x: 84, y: 124, 'text-anchor': 'end', fill: 'var(--d3)', 'font-size': 13, 'font-weight': 800 }).textContent = '小数';
    add('rect', { x: x0, y: 104, width: small * sc, height: 30, rx: 6, fill: 'var(--d3-soft)', stroke: 'var(--d3)', 'stroke-width': 2 });
    add('text', { x: x0 + (small*sc)/2, y: 124, 'text-anchor': 'middle', fill: 'var(--d3)', 'font-size': 13, 'font-weight': 800 }).textContent = `${small}`;
    add('rect', { x: x0 + small * sc, y: 104, width: D * sc, height: 30, rx: 6, fill: 'var(--warn-soft)', stroke: 'var(--warn)', 'stroke-width': 2, 'stroke-dasharray': '5 3' });
    add('text', { x: x0 + (small + D/2)*sc, y: 124, 'text-anchor': 'middle', fill: 'var(--warn-text)', 'font-size': 11.5, 'font-weight': 800 }).textContent = `补差 +${D}`;

    // Right brace for sum
    const bx = x0 + big * sc + 16;
    add('path', { d: `M${bx},46 Q${bx+14},46 ${bx+14},89 Q${bx+14},132 ${bx},132`, fill: 'none', stroke: 'var(--title)', 'stroke-width': 2 });
    add('text', { x: bx + 24, y: 94, fill: 'var(--title)', 'font-size': 13, 'font-weight': 800 }).textContent = `和 = ${S}`;
    add('text', { x: 320, y: 176, 'text-anchor': 'middle', fill: 'var(--d1)', 'font-size': 13, 'font-weight': 800 }).textContent = `把小数补上差 ${D} → 总和变成 ${S} + ${D} = ${S+D}（恰好 2 个大数！）`;

    document.getElementById('lab-out').innerHTML = `和差公式：大数 = (和 + 差) ÷ 2 = (${S} + ${D}) ÷ 2 = <strong>${big}</strong>；小数 = (和 − 差) ÷ 2 = (${S} − ${D}) ÷ 2 = <strong>${small}</strong>！`;
  } else {
    const u = STATE.sdBase, k = STATE.sdK, big = u * k;
    document.getElementById('l-sd1').textContent = u;
    document.getElementById('l-sd2').textContent = `${k} 倍`;
    const isSum = mode === 'sm';
    const segW = Math.min(82, 410 / k), x0 = 96;

    // Small: 1 segment
    add('text', { x: 84, y: 66, 'text-anchor': 'end', fill: 'var(--d3)', 'font-size': 13, 'font-weight': 800 }).textContent = '小数(1份)';
    add('rect', { x: x0, y: 46, width: segW, height: 30, rx: 6, fill: 'var(--d3-soft)', stroke: 'var(--d3)', 'stroke-width': 2 });
    add('text', { x: x0 + segW/2, y: 66, 'text-anchor': 'middle', fill: 'var(--d3)', 'font-size': 12.5, 'font-weight': 800 }).textContent = u;

    // Big: k segments
    add('text', { x: 84, y: 126, 'text-anchor': 'end', fill: 'var(--d1)', 'font-size': 13, 'font-weight': 800 }).textContent = `大数(${k}份)`;
    for (let i = 0; i < k; i++) {
      const isExtra = !isSum && i >= 1;
      add('rect', { x: x0 + i * segW, y: 106, width: segW - 2, height: 30, rx: 6, fill: isExtra ? 'var(--warn-soft)' : 'var(--d1-soft)', stroke: isExtra ? 'var(--warn)' : 'var(--d1)', 'stroke-width': 2 });
      add('text', { x: x0 + i * segW + segW/2 - 1, y: 126, 'text-anchor': 'middle', fill: isExtra ? 'var(--warn-text)' : 'var(--d1)', 'font-size': 12.5, 'font-weight': 800 }).textContent = u;
    }

    if (isSum) {
      add('text', { x: 320, y: 176, 'text-anchor': 'middle', fill: 'var(--title)', 'font-size': 13.5, 'font-weight': 800 }).textContent = `和倍：总和 ${u+big} 对应 (1 + ${k}) = ${k+1} 份  ⇒  1 份量 = ${u+big} ÷ ${k+1} = ${u}`;
      document.getElementById('lab-out').innerHTML = `和倍公式：小数（1 份）= 和 ÷ (倍数 + 1) = ${u+big} ÷ (${k} + 1) = <strong>${u}</strong>，大数 = ${u} × ${k} = <strong>${big}</strong>！`;
    } else {
      add('text', { x: 320, y: 176, 'text-anchor': 'middle', fill: 'var(--warn-text)', 'font-size': 13.5, 'font-weight': 800 }).textContent = `差倍：橙色多出的差 ${big-u} 对应 (${k} − 1) = ${k-1} 份  ⇒  1 份量 = ${big-u} ÷ ${k-1} = ${u}`;
      document.getElementById('lab-out').innerHTML = `差倍公式：小数（1 份）= 差 ÷ (倍数 − 1) = ${big-u} ÷ (${k} − 1) = <strong>${u}</strong>，大数 = ${u} × ${k} = <strong>${big}</strong>！`;
    }
  }
}

function drawGridPosLab() {
  const c = STATE.gpCol, r = STATE.gpRow, act = STATE.gpAct;
  document.getElementById('l-gpc').textContent = `第 ${c} 列`;
  document.getElementById('l-gpr').textContent = `第 ${r} 行`;
  const add = svgHelper('lab-svg');

  const cols = 8, rows = 6, cell = 30, ox = 72, oy = 196;
  for (let i = 1; i <= cols; i++) {
    const x = ox + i * cell;
    add('line', { x1: x, y1: oy - rows * cell, x2: x, y2: oy, stroke: 'var(--line)', 'stroke-width': 1.2 });
    add('text', { x, y: oy + 18, 'text-anchor': 'middle', fill: 'var(--d1)', 'font-size': 11, 'font-weight': 700 }).textContent = i;
  }
  for (let j = 1; j <= rows; j++) {
    const y = oy - j * cell;
    add('line', { x1: ox + cell, y1: y, x2: ox + cols * cell, y2: y, stroke: 'var(--line)', 'stroke-width': 1.2 });
    add('text', { x: ox + 14, y: y + 4, 'text-anchor': 'end', fill: 'var(--d3)', 'font-size': 11, 'font-weight': 700 }).textContent = j;
  }
  add('text', { x: ox + cols * cell + 20, y: oy + 18, fill: 'var(--d1)', 'font-size': 11.5, 'font-weight': 800 }).textContent = '列 →';
  add('text', { x: ox + 14, y: oy - rows * cell - 6, 'text-anchor': 'end', fill: 'var(--d3)', 'font-size': 11.5, 'font-weight': 800 }).textContent = '↑ 行';

  // Symmetry axis at col = 4.5 if sym
  if (act === 'sym') {
    const ax = ox + 4.5 * cell;
    add('line', { x1: ax, y1: oy - rows * cell - 6, x2: ax, y2: oy + 4, stroke: 'var(--warn)', 'stroke-width': 2.2, 'stroke-dasharray': '5 3' });
    add('text', { x: ax, y: oy - rows * cell - 9, 'text-anchor': 'middle', fill: 'var(--warn-text)', 'font-size': 10.5, 'font-weight': 800 }).textContent = '对称轴';
  }

  const px = ox + c * cell, py = oy - r * cell;
  // Projection guides
  add('line', { x1: px, y1: py, x2: px, y2: oy, stroke: 'var(--d1)', 'stroke-width': 1.6, 'stroke-dasharray': '4 3' });
  add('line', { x1: ox + cell, y1: py, x2: px, y2: py, stroke: 'var(--d3)', 'stroke-width': 1.6, 'stroke-dasharray': '4 3' });
  add('circle', { cx: px, cy: py, r: 7, fill: 'var(--d1)', stroke: 'var(--surface)', 'stroke-width': 2 });
  add('text', { x: px + 9, y: py - 8, fill: 'var(--d1)', 'font-size': 12, 'font-weight': 800 }).textContent = `A(${c}, ${r})`;

  let c2 = c, r2 = r, desc = '保持原位：先看横排第几列，再看竖排第几行。';
  if (act === 'r2') { c2 = c + 2; desc = `向右平移 2 格：列数 + 2（${c} → ${c2}），行数不变！`; }
  else if (act === 'u1') { r2 = r + 1; desc = `向上平移 1 格：列数不变，行数 + 1（${r} → ${r2}）！`; }
  else if (act === 'sym') { c2 = 9 - c; desc = `关于竖直中轴对称：行数不变，两列到对称轴距离相等（${c} + ${c2} = 9）！`; }

  if (act !== 'none') {
    const p2x = ox + c2 * cell, p2y = oy - r2 * cell;
    add('line', { x1: px, y1: py, x2: p2x, y2: p2y, stroke: 'var(--err)', 'stroke-width': 2, 'stroke-dasharray': '5 3' });
    add('circle', { cx: p2x, cy: p2y, r: 7, fill: 'var(--err)', stroke: 'var(--surface)', 'stroke-width': 2 });
    add('text', { x: p2x + 9, y: p2y + 15, fill: 'var(--err)', 'font-size': 12, 'font-weight': 800 }).textContent = `A′(${c2}, ${r2})`;
  }

  // Right card
  add('rect', { x: 378, y: 36, width: 236, height: 150, rx: 10, fill: 'var(--surface-2)', stroke: 'var(--line)' });
  add('text', { x: 496, y: 66, 'text-anchor': 'middle', fill: 'var(--title)', 'font-size': 14.5, 'font-weight': 800 }).textContent = '数对口诀：先列后行';
  add('text', { x: 496, y: 98, 'text-anchor': 'middle', fill: 'var(--d1)', 'font-size': 15, 'font-weight': 800 }).textContent = `原点 A = (第 ${c} 列, 第 ${r} 行)`;
  if (act !== 'none') {
    add('text', { x: 496, y: 128, 'text-anchor': 'middle', fill: 'var(--err)', 'font-size': 15, 'font-weight': 800 }).textContent = `变换后 A′ = (${c2}, ${r2})`;
  }
  add('text', { x: 496, y: 162, 'text-anchor': 'middle', fill: 'var(--text-sub)', 'font-size': 11.5 }).textContent = '左右平移变「列」，上下平移变「行」';

  document.getElementById('lab-out').innerHTML = `当前数对 <strong>A(${c}, ${r})</strong>${act!=='none'?` → <strong>A′(${c2}, ${r2})</strong>`:''} ｜ ${desc}`;
}

function drawVennLab() {
  const add = svgHelper('lab-svg');
  if (STATE.vnMode === 'venn') {
    const A = STATE.vnA, B = STATE.vnB, O = Math.min(STATE.vnO, Math.min(A, B));
    const onlyA = A - O, onlyB = B - O, total = A + B - O;
    document.getElementById('l-vn1').textContent = `${A} 人`;
    document.getElementById('l-vn2').textContent = `${O} 人`;

    add('circle', { cx: 215, cy: 108, r: 74, fill: 'var(--d1-soft)', stroke: 'var(--d1)', 'stroke-width': 2.5, opacity: 0.85 });
    add('circle', { cx: 315, cy: 108, r: 74, fill: 'var(--d3-soft)', stroke: 'var(--d3)', 'stroke-width': 2.5, opacity: 0.78 });
    add('text', { x: 175, y: 24, 'text-anchor': 'middle', fill: 'var(--d1)', 'font-size': 13, 'font-weight': 800 }).textContent = `语文社团 A = ${A} 人`;
    add('text', { x: 355, y: 24, 'text-anchor': 'middle', fill: 'var(--d3)', 'font-size': 13, 'font-weight': 800 }).textContent = `数学社团 B = ${B} 人`;

    add('text', { x: 182, y: 102, 'text-anchor': 'middle', fill: 'var(--text-faint)', 'font-size': 11 }).textContent = '只报语文';
    add('text', { x: 182, y: 124, 'text-anchor': 'middle', fill: 'var(--d1)', 'font-size': 18, 'font-weight': 800 }).textContent = onlyA;

    add('text', { x: 265, y: 102, 'text-anchor': 'middle', fill: 'var(--err)', 'font-size': 11, 'font-weight': 700 }).textContent = '两项都报';
    add('text', { x: 265, y: 124, 'text-anchor': 'middle', fill: 'var(--err)', 'font-size': 18, 'font-weight': 800 }).textContent = O;

    add('text', { x: 348, y: 102, 'text-anchor': 'middle', fill: 'var(--text-faint)', 'font-size': 11 }).textContent = '只报数学';
    add('text', { x: 348, y: 124, 'text-anchor': 'middle', fill: 'var(--d3)', 'font-size': 18, 'font-weight': 800 }).textContent = onlyB;

    add('rect', { x: 424, y: 40, width: 192, height: 136, rx: 10, fill: 'var(--surface-2)', stroke: 'var(--line)' });
    add('text', { x: 520, y: 72, 'text-anchor': 'middle', fill: 'var(--title)', 'font-size': 14, 'font-weight': 800 }).textContent = '容斥原理（去重）';
    add('text', { x: 520, y: 104, 'text-anchor': 'middle', fill: 'var(--d1)', 'font-size': 14, 'font-weight': 800 }).textContent = `${A} + ${B} − ${O} = ${total} 人`;
    add('text', { x: 520, y: 136, 'text-anchor': 'middle', fill: 'var(--text-sub)', 'font-size': 12 }).textContent = `验算：${onlyA} + ${O} + ${onlyB} = ${total}`;
    add('text', { x: 520, y: 160, 'text-anchor': 'middle', fill: 'var(--err)', 'font-size': 11 }).textContent = '重叠部分被算了 2 次，减 1 次';

    document.getElementById('lab-out').innerHTML = `总人数 = A + B − 重叠 = ${A} + ${B} − ${O} = <strong>${total} 人</strong>（重叠的 ${O} 人在 A 和 B 里各数了一遍，必须减去 1 次！）。`;
  } else {
    const balls = STATE.vnBalls, boxes = STATE.vnBoxes;
    document.getElementById('l-vn1').textContent = `${balls} 个球`;
    document.getElementById('l-vn2').textContent = `${boxes} 个抽屉`;
    const q = Math.floor(balls / boxes), rem = balls % boxes;
    const atLeast = rem > 0 ? q + 1 : q;
    const bw = Math.min(104, (560 - (boxes - 1) * 14) / boxes);
    const startX = (640 - (boxes * bw + (boxes - 1) * 14)) / 2;

    for (let i = 0; i < boxes; i++) {
      const cnt = q + (i < rem ? 1 : 0);
      const bx = startX + i * (bw + 14), by = 54, bh = 114;
      const isMax = cnt === atLeast && i === 0;
      add('rect', { x: bx, y: by, width: bw, height: bh, rx: 10, fill: isMax ? 'var(--err-soft)' : 'var(--surface-2)', stroke: isMax ? 'var(--err)' : 'var(--line-strong)', 'stroke-width': isMax ? 2.4 : 1.6 });
      add('text', { x: bx + bw/2, y: by + bh + 20, 'text-anchor': 'middle', fill: isMax ? 'var(--err)' : 'var(--text-sub)', 'font-size': 12, 'font-weight': 800 }).textContent = `抽屉 ${i+1}（${cnt} 球）`;
      for (let j = 0; j < cnt; j++) {
        const col = j % 3, row = Math.floor(j / 3);
        const cx = bx + 20 + col * ((bw - 40) / 2);
        const cy = by + bh - 18 - row * 24;
        add('circle', { cx: cnt === 1 ? bx + bw/2 : cx, cy, r: 8.5, fill: isMax ? 'var(--err)' : 'var(--d1)' });
      }
    }
    add('text', { x: 320, y: 32, 'text-anchor': 'middle', fill: 'var(--title)', 'font-size': 14, 'font-weight': 800 }).textContent = `最不利「尽量平均放」：${balls} ÷ ${boxes} = ${q} 余 ${rem}  ⇒  至少有 1 个抽屉 ≥ ${atLeast} 个球`;

    document.getElementById('lab-out').innerHTML = `抽屉原理：把 <strong>${balls} 个球</strong>放进 <strong>${boxes} 个抽屉</strong>，即使最均匀地分（每屉先放 ${q} 个，余 ${rem} 个），总有一个抽屉里<strong>至少有 ${atLeast} 个球</strong>！`;
  }
}

function drawFdpLab() {
  const n = STATE.fdpN, d = STATE.fdpD;
  document.getElementById('l-fdpn').textContent = n;
  document.getElementById('l-fdpd').textContent = d;
  const gcdFn = (a, b) => b === 0 ? a : gcdFn(b, a % b);
  const g = gcdFn(n, d), sn = n / g, sd = d / g;

  // Check if reduced denominator sd has only prime factors 2 and 5 (terminating decimal)
  let tmp = sd;
  while (tmp % 2 === 0) tmp /= 2;
  while (tmp % 5 === 0) tmp /= 5;
  const isTerm = (tmp === 1);

  const val = n / d;
  const pct = val * 100;
  const decStr = isTerm ? parseFloat(val.toFixed(6)).toString() : val.toFixed(4).slice(0, 5) + '…';
  const pctStr = isTerm ? parseFloat(pct.toFixed(4)).toString() + '%' : '≈ ' + pct.toFixed(1) + '%';
  const pctRaw = isTerm ? parseFloat(pct.toFixed(4)).toString() : pct.toFixed(1);

  const add = svgHelper('lab-svg');

  // Left: 10x10 Hundred-Grid (100% = 1 whole)
  const gx = 28, gy = 26, cell = 16, gap = 2, stride = cell + gap;
  const fullCells = Math.floor(pct + 1e-9);
  const fracCell = pct - fullCells;
  add('text', { x: gx + 5 * stride - 1, y: 16, 'text-anchor': 'middle', fill: 'var(--title)', 'font-size': 12, 'font-weight': 800 }).textContent = `百格图（100 格 = 1 = 100%）`;
  for (let i = 0; i < 100; i++) {
    const row = Math.floor(i / 10), col = i % 10;
    const x = gx + col * stride, y = gy + row * stride;
    const isFull = i < fullCells;
    const isPart = i === fullCells && fracCell > 0.001;
    add('rect', { x, y, width: cell, height: cell, rx: 2.5, fill: isFull ? 'var(--d1)' : 'var(--surface-2)', stroke: 'var(--line)', 'stroke-width': 0.9 });
    if (isPart) {
      add('rect', { x, y, width: Math.max(2, cell * fracCell), height: cell, rx: 2, fill: 'var(--warn)' });
    }
  }
  add('text', { x: gx + 5 * stride - 1, y: 222, 'text-anchor': 'middle', fill: 'var(--d1)', 'font-size': 11.5, 'font-weight': 700 }).textContent = isTerm ? `共涂满 ${pctRaw} 格` : `约涂满 ${pctRaw} 格（含不足 1 格）`;

  // Right Top: Three linked conversion cards (Fraction <-> Decimal <-> Percent)
  const cardY = 26, cardH = 102, cardW = 114;
  const c1x = 236, c2x = 372, c3x = 508;

  // Card 1: Fraction
  add('rect', { x: c1x, y: cardY, width: cardW, height: cardH, rx: 10, fill: 'var(--d1-soft)', stroke: 'var(--d1)', 'stroke-width': 2 });
  add('text', { x: c1x + cardW/2, y: cardY + 20, 'text-anchor': 'middle', fill: 'var(--d1)', 'font-size': 11.5, 'font-weight': 800 }).textContent = g > 1 ? '最简分数' : '分数';
  add('text', { x: c1x + cardW/2, y: cardY + 46, 'text-anchor': 'middle', fill: 'var(--title)', 'font-size': 19, 'font-weight': 800 }).textContent = sn;
  add('line', { x1: c1x + 34, y1: cardY + 54, x2: c1x + cardW - 34, y2: cardY + 54, stroke: 'var(--title)', 'stroke-width': 2.2 });
  add('text', { x: c1x + cardW/2, y: cardY + 75, 'text-anchor': 'middle', fill: 'var(--title)', 'font-size': 19, 'font-weight': 800 }).textContent = sd;
  add('text', { x: c1x + cardW/2, y: cardY + 94, 'text-anchor': 'middle', fill: 'var(--text-faint)', 'font-size': 10.5 }).textContent = g > 1 ? `(${n}/${d} 约分)` : `${n} ÷ ${d}`;

  // Arrow 1 -> 2
  add('text', { x: (c1x + cardW + c2x)/2, y: cardY + 44, 'text-anchor': 'middle', fill: 'var(--text-faint)', 'font-size': 10, 'font-weight': 700 }).textContent = '除';
  add('text', { x: (c1x + cardW + c2x)/2, y: cardY + 60, 'text-anchor': 'middle', fill: 'var(--title)', 'font-size': 15, 'font-weight': 800 }).textContent = '⇄';

  // Card 2: Decimal
  add('rect', { x: c2x, y: cardY, width: cardW, height: cardH, rx: 10, fill: 'var(--d3-soft)', stroke: 'var(--d3)', 'stroke-width': 2 });
  add('text', { x: c2x + cardW/2, y: cardY + 20, 'text-anchor': 'middle', fill: 'var(--d3)', 'font-size': 11.5, 'font-weight': 800 }).textContent = isTerm ? '有限小数' : '无限循环小数';
  add('text', { x: c2x + cardW/2, y: cardY + 63, 'text-anchor': 'middle', fill: 'var(--title)', 'font-size': decStr.length > 6 ? 15 : 19, 'font-weight': 800 }).textContent = decStr;
  add('text', { x: c2x + cardW/2, y: cardY + 92, 'text-anchor': 'middle', fill: 'var(--text-faint)', 'font-size': 10 }).textContent = isTerm ? '精确相等' : '除不尽保留 3 位';

  // Arrow 2 -> 3
  add('text', { x: (c2x + cardW + c3x)/2, y: cardY + 44, 'text-anchor': 'middle', fill: 'var(--text-faint)', 'font-size': 10, 'font-weight': 700 }).textContent = '×100%';
  add('text', { x: (c2x + cardW + c3x)/2, y: cardY + 60, 'text-anchor': 'middle', fill: 'var(--title)', 'font-size': 15, 'font-weight': 800 }).textContent = '⇄';

  // Card 3: Percent
  add('rect', { x: c3x, y: cardY, width: cardW, height: cardH, rx: 10, fill: 'var(--d4-soft)', stroke: 'var(--d4)', 'stroke-width': 2 });
  add('text', { x: c3x + cardW/2, y: cardY + 20, 'text-anchor': 'middle', fill: 'var(--d4)', 'font-size': 11.5, 'font-weight': 800 }).textContent = '百分数';
  add('text', { x: c3x + cardW/2, y: cardY + 63, 'text-anchor': 'middle', fill: 'var(--title)', 'font-size': pctStr.length > 6 ? 16 : 19, 'font-weight': 800 }).textContent = pctStr;
  add('text', { x: c3x + cardW/2, y: cardY + 92, 'text-anchor': 'middle', fill: 'var(--text-faint)', 'font-size': 10 }).textContent = '小数点右移 2 位加%';

  // Right Bottom: Shared [0, 1] Number Line proving same position
  const lx1 = 250, lx2 = 606, ly = 186;
  add('text', { x: (lx1+lx2)/2, y: 154, 'text-anchor': 'middle', fill: 'var(--text-sub)', 'font-size': 11.5, 'font-weight': 700 }).textContent = '三者落在数轴上完全相同的点（同一个数的 3 种写法）';
  add('line', { x1: lx1, y1: ly, x2: lx2, y2: ly, stroke: 'var(--title)', 'stroke-width': 2.2 });
  [0, 0.25, 0.5, 0.75, 1].forEach(t => {
    const tx = lx1 + t * (lx2 - lx1);
    add('line', { x1: tx, y1: ly - 5, x2: tx, y2: ly + 5, stroke: 'var(--text-sub)', 'stroke-width': 1.4 });
    add('text', { x: tx, y: ly + 20, 'text-anchor': 'middle', fill: 'var(--text-faint)', 'font-size': 10.5, 'font-weight': 700 }).textContent = t === 0 ? '0' : t === 1 ? '1 (100%)' : `${t} (${t*100}%)`;
  });
  const px = lx1 + val * (lx2 - lx1);
  add('line', { x1: lx1, y1: ly, x2: px, y2: ly, stroke: 'var(--d1)', 'stroke-width': 5, 'stroke-linecap': 'round' });
  add('circle', { cx: px, cy: ly, r: 7, fill: 'var(--err)', stroke: 'var(--surface)', 'stroke-width': 2 });
  add('text', { x: px, y: ly - 13, 'text-anchor': 'middle', fill: 'var(--err)', 'font-size': 11.5, 'font-weight': 800 }).textContent = `${sn}/${sd} = ${pctStr}`;

  document.getElementById('lab-out').innerHTML = isTerm
    ? `互化链路：<strong>${n}/${d}</strong>${g>1?`（约分得 <strong>${sn}/${sd}</strong>）`:''} ＝ ${sn} ÷ ${sd} ＝ <strong>${decStr}</strong> → 小数点右移两位加 % 得 <strong>${pctStr}</strong>；反向还原：${pctRaw}/100 约分即得 <strong>${sn}/${sd}</strong>！`
    : `互化链路：<strong>${n}/${d}</strong>${g>1?`（约分得 <strong>${sn}/${sd}</strong>）`:''} ＝ ${sn} ÷ ${sd} ＝ <strong>${decStr}</strong>（除不尽，通常保留三位小数再化百分数，即百分号前保留一位小数）<strong>${pctStr}</strong>！`;
}

function drawNormLab() {
  const add = svgHelper('lab-svg');
  if (STATE.nmMode === 'unit') {
    const u = STATE.nmUnit, c1 = 3, c2 = STATE.nmCnt2;
    document.getElementById('l-nm1').textContent = `${u} 元/本`;
    document.getElementById('l-nm2').textContent = `${c2} 本`;
    // Top row: c1 known blocks
    add('text', { x: 36, y: 38, fill: 'var(--title)', 'font-size': 13, 'font-weight': 800 }).textContent = `已知：${c1} 本共 ${u*c1} 元  →  先求「1 本」= ${u*c1} ÷ ${c1} = ${u} 元`;
    for (let i = 0; i < c1; i++) {
      add('rect', { x: 36 + i * 56, y: 48, width: 48, height: 34, rx: 6, fill: 'var(--d1-soft)', stroke: 'var(--d1)', 'stroke-width': 2 });
      add('text', { x: 60 + i * 56, y: 70, 'text-anchor': 'middle', fill: 'var(--d1)', 'font-size': 13, 'font-weight': 800 }).textContent = u;
    }
    // Bottom row: c2 target blocks
    add('text', { x: 36, y: 122, fill: 'var(--d3)', 'font-size': 13, 'font-weight': 800 }).textContent = `再求：${c2} 本共 ${u} × ${c2} = ${u*c2} 元（每块大小不变！）`;
    for (let i = 0; i < c2; i++) {
      add('rect', { x: 36 + i * 56, y: 132, width: 48, height: 34, rx: 6, fill: 'var(--d3-soft)', stroke: 'var(--d3)', 'stroke-width': 2 });
      add('text', { x: 60 + i * 56, y: 154, 'text-anchor': 'middle', fill: 'var(--d3)', 'font-size': 13, 'font-weight': 800 }).textContent = u;
    }
    document.getElementById('lab-out').innerHTML = `归一两步走：① 求 1 份量：${u*c1} ÷ ${c1} = <strong>${u} 元</strong>；② 求目标量：${u} × ${c2} = <strong>${u*c2} 元</strong>！`;
  } else {
    const tot = 36, per = STATE.nmPer, boxes = tot / per;
    document.getElementById('l-nm1').textContent = `${per} 颗/盒`;
    document.getElementById('l-nm2').textContent = `${boxes} 盒`;
    add('text', { x: 320, y: 30, 'text-anchor': 'middle', fill: 'var(--title)', 'font-size': 14, 'font-weight': 800 }).textContent = `归总守恒：糖果总数恒为 36 颗（每盒装 ${per} 颗 → 需装 ${boxes} 盒）`;
    const bw = Math.min(72, (560 - (boxes - 1) * 10) / boxes);
    const sx = (640 - (boxes * bw + (boxes - 1) * 10)) / 2;
    for (let i = 0; i < boxes; i++) {
      const x = sx + i * (bw + 10);
      add('rect', { x, y: 52, width: bw, height: 108, rx: 8, fill: 'var(--d2-soft)', stroke: 'var(--d2)', 'stroke-width': 2 });
      add('text', { x: x + bw/2, y: 108, 'text-anchor': 'middle', fill: 'var(--d2)', 'font-size': 16, 'font-weight': 800 }).textContent = `${per}颗`;
      add('text', { x: x + bw/2, y: 146, 'text-anchor': 'middle', fill: 'var(--text-faint)', 'font-size': 11 }).textContent = `第${i+1}盒`;
    }
    document.getElementById('lab-out').innerHTML = `归总两步走：① 先求不变总量：6 盒 × 6 颗 = <strong>36 颗</strong>；② 按每盒 ${per} 颗重新分：36 ÷ ${per} = <strong>${boxes} 盒</strong>！`;
  }
}

function drawAgeLab() {
  const c0 = STATE.agChild, m0 = STATE.agMom, dt = STATE.agDt;
  const c = c0 + dt, m = m0 + dt, diff = m0 - c0, ratio = m / c;
  document.getElementById('l-agc').textContent = `${c0} 岁`;
  document.getElementById('l-agm').textContent = `${m0} 岁`;
  document.getElementById('l-agt').textContent = dt === 0 ? '今年' : (dt > 0 ? `${dt} 年后` : `${-dt} 年前`);
  const add = svgHelper('lab-svg'), x0 = 86, sc = 7.2;

  // Mom bar
  add('text', { x: 76, y: 66, 'text-anchor': 'end', fill: 'var(--d1)', 'font-size': 13, 'font-weight': 800 }).textContent = '妈妈';
  add('rect', { x: x0, y: 46, width: m * sc, height: 30, rx: 6, fill: 'var(--d1-soft)', stroke: 'var(--d1)', 'stroke-width': 2 });
  add('text', { x: x0 + m * sc + 8, y: 66, fill: 'var(--d1)', 'font-size': 13, 'font-weight': 800 }).textContent = `${m} 岁`;

  // Child bar + locked age diff
  add('text', { x: 76, y: 124, 'text-anchor': 'end', fill: 'var(--d3)', 'font-size': 13, 'font-weight': 800 }).textContent = '孩子';
  add('rect', { x: x0, y: 104, width: c * sc, height: 30, rx: 6, fill: 'var(--d3-soft)', stroke: 'var(--d3)', 'stroke-width': 2 });
  add('text', { x: x0 + (c*sc)/2, y: 124, 'text-anchor': 'middle', fill: 'var(--d3)', 'font-size': 12.5, 'font-weight': 800 }).textContent = `${c}岁`;
  add('rect', { x: x0 + c * sc, y: 104, width: diff * sc, height: 30, rx: 6, fill: 'var(--err-soft)', stroke: 'var(--err)', 'stroke-width': 2, 'stroke-dasharray': '5 3' });
  add('text', { x: x0 + (c + diff/2) * sc, y: 124, 'text-anchor': 'middle', fill: 'var(--err)', 'font-size': 12, 'font-weight': 800 }).textContent = `🔒 年龄差恒为 ${diff} 岁`;

  add('text', { x: 320, y: 174, 'text-anchor': 'middle', fill: 'var(--title)', 'font-size': 13.5, 'font-weight': 800 }).textContent = `${dt===0?'今年':(dt>0?dt+' 年后':(-dt)+' 年前')}：妈妈是孩子的 ${ratio.toFixed(2)} 倍（倍数在变，但年龄差 ${diff} 岁永远锁定！）`;
  document.getElementById('lab-out').innerHTML = `无论过去还是未来，两人同增同减：年龄差恒等于 <strong>${diff} 岁</strong>；当前妈妈 ${m} 岁、孩子 ${c} 岁，倍数为 <strong>${ratio.toFixed(2)} 倍</strong>（越往后倍数越接近 1）！`;
}

function drawSurplusLab() {
  const N = STATE.spN, a = STATE.spA, b = STATE.spB;
  const surplus = 4, total = N * a + surplus, deficit = N * b - total;
  document.getElementById('l-spn').textContent = `${N} 人`;
  document.getElementById('l-spa').textContent = `${a} 颗/人`;
  document.getElementById('l-spb').textContent = `${b} 颗/人`;
  const add = svgHelper('lab-svg'), sc = 6.2, x0 = 96;

  // Plan A
  add('text', { x: 86, y: 58, 'text-anchor': 'end', fill: 'var(--d1)', 'font-size': 12.5, 'font-weight': 800 }).textContent = `方案一(${a}颗)`;
  add('rect', { x: x0, y: 38, width: N * a * sc, height: 28, rx: 6, fill: 'var(--d1-soft)', stroke: 'var(--d1)', 'stroke-width': 2 });
  add('text', { x: x0 + (N*a*sc)/2, y: 57, 'text-anchor': 'middle', fill: 'var(--d1)', 'font-size': 12, 'font-weight': 800 }).textContent = `分出 ${N*a} 颗`;
  add('rect', { x: x0 + N * a * sc, y: 38, width: surplus * sc + 38, height: 28, rx: 6, fill: 'var(--d3-soft)', stroke: 'var(--d3)', 'stroke-width': 2 });
  add('text', { x: x0 + N * a * sc + (surplus*sc+38)/2, y: 57, 'text-anchor': 'middle', fill: 'var(--d3)', 'font-size': 11.5, 'font-weight': 800 }).textContent = `盈 +${surplus}`;

  // Plan B
  add('text', { x: 86, y: 118, 'text-anchor': 'end', fill: 'var(--d2)', 'font-size': 12.5, 'font-weight': 800 }).textContent = `方案二(${b}颗)`;
  add('rect', { x: x0, y: 98, width: total * sc, height: 28, rx: 6, fill: 'var(--d2-soft)', stroke: 'var(--d2)', 'stroke-width': 2 });
  add('text', { x: x0 + (total*sc)/2, y: 117, 'text-anchor': 'middle', fill: 'var(--d2)', 'font-size': 12, 'font-weight': 800 }).textContent = `现有总糖 ${total} 颗`;
  if (deficit > 0) {
    add('rect', { x: x0 + total * sc, y: 98, width: deficit * sc + 30, height: 28, rx: 6, fill: 'var(--err-soft)', stroke: 'var(--err)', 'stroke-width': 2, 'stroke-dasharray': '4 3' });
    add('text', { x: x0 + total * sc + (deficit*sc+30)/2, y: 117, 'text-anchor': 'middle', fill: 'var(--err)', 'font-size': 11.5, 'font-weight': 800 }).textContent = `亏 −${deficit}`;
  } else if (deficit === 0) {
    add('rect', { x: x0 + total * sc + 8, y: 98, width: 76, height: 28, rx: 6, fill: 'var(--d3-soft)', stroke: 'var(--d3)', 'stroke-width': 1.8 });
    add('text', { x: x0 + total * sc + 46, y: 117, 'text-anchor': 'middle', fill: 'var(--d3)', 'font-size': 11.5, 'font-weight': 800 }).textContent = '刚好分完！';
  }

  const totalGap = surplus + deficit;
  const labelGap = deficit > 0
    ? `盈(${surplus}) + 亏(${deficit}) = ${totalGap}`
    : (deficit === 0 ? `盈(${surplus}) + 刚好分完(0) = ${totalGap}` : `大盈(${surplus}) − 小盈(${-deficit}) = ${totalGap}`);
  add('text', { x: 320, y: 168, 'text-anchor': 'middle', fill: 'var(--title)', 'font-size': 13.5, 'font-weight': 800 }).textContent = `总分配差 = ${labelGap} 颗  ÷  每人多分 (${b} − ${a}) = ${b-a} 颗  =  ${N} 人！`;

  document.getElementById('lab-out').innerHTML = `盈亏公式：人数 = (${labelGap}) ÷ (${b} − ${a}) = <strong>${N} 人</strong>，糖果总数 = ${N} × ${a} + ${surplus} = <strong>${total} 颗</strong>！`;
}

function drawTrainLab() {
  const mode = STATE.tnMode, L = STATE.tnTrain, pct = STATE.tnPct / 100;
  document.getElementById('l-tnl').textContent = `${L} 米`;
  document.getElementById('l-tnp').textContent = `${STATE.tnPct}%`;
  const add = svgHelper('lab-svg');

  if (mode === 'bridge') {
    const B = 400, total = B + L, sc = 0.56;
    const bx = 180, bw = B * sc, tw = L * sc;
    // Bridge
    add('rect', { x: bx, y: 112, width: bw, height: 18, rx: 4, fill: 'var(--d2-soft)', stroke: 'var(--d2)', 'stroke-width': 2 });
    add('text', { x: bx + bw/2, y: 148, 'text-anchor': 'middle', fill: 'var(--d2)', 'font-size': 12, 'font-weight': 800 }).textContent = `桥长 = ${B} 米`;
    add('line', { x1: 24, y1: 112, x2: 616, y2: 112, stroke: 'var(--line-strong)', 'stroke-width': 2 });

    // Train moving from head at bx to tail at bx+bw => head goes from bx to bx+bw+tw
    const headX = bx + pct * (bw + tw), tailX = headX - tw;
    add('rect', { x: tailX, y: 80, width: tw, height: 30, rx: 6, fill: 'var(--d1)', opacity: 0.9 });
    add('circle', { cx: headX, cy: 95, r: 5.5, fill: 'var(--err)', stroke: '#fff', 'stroke-width': 1.5 });
    add('text', { x: (tailX + headX)/2, y: 100, 'text-anchor': 'middle', fill: '#fff', 'font-size': 11.5, 'font-weight': 800 }).textContent = `火车 ${L}m`;

    // Head trajectory arrow
    add('line', { x1: bx, y1: 52, x2: headX, y2: 52, stroke: 'var(--err)', 'stroke-width': 3 });
    add('text', { x: (bx + headX)/2, y: 40, 'text-anchor': 'middle', fill: 'var(--err)', 'font-size': 12.5, 'font-weight': 800 }).textContent = `车头已行 = ${Math.round(pct * total)} 米（总路程 = ${B} + ${L} = ${total} 米）`;

    const sec = (total / 20).toFixed(1);
    document.getElementById('lab-out').innerHTML = `完全过桥总路程 = 桥长(${B}) + 车长(${L}) = <strong>${total} 米</strong>；若车速 20 米/秒，完全通过需 <strong>${sec} 秒</strong>（看红点车头多走了整整一个车身长！）。`;
  } else {
    const L2 = 160, total = L + L2, sc = 0.65;
    const mid = 320, w1 = L * sc, w2 = L2 * sc;
    // Track lines
    add('line', { x1: 30, y1: 96, x2: 610, y2: 96, stroke: 'var(--line-strong)', 'stroke-width': 2 });
    add('line', { x1: 30, y1: 138, x2: 610, y2: 138, stroke: 'var(--line-strong)', 'stroke-width': 2 });
    // Train 1 moves right: head starts at mid, ends at mid + (w1+w2)/2
    const shift = pct * (w1 + w2) / 2;
    const h1 = mid + shift, t1 = h1 - w1;
    const h2 = mid - shift, t2 = h2 + w2;
    add('rect', { x: t1, y: 66, width: w1, height: 28, rx: 6, fill: 'var(--d1)' });
    add('text', { x: (t1+h1)/2, y: 85, 'text-anchor': 'middle', fill: '#fff', 'font-size': 11, 'font-weight': 800 }).textContent = `甲车 ${L}m →`;
    add('rect', { x: h2, y: 108, width: w2, height: 28, rx: 6, fill: 'var(--d3)' });
    add('text', { x: (h2+t2)/2, y: 127, 'text-anchor': 'middle', fill: '#fff', 'font-size': 11, 'font-weight': 800 }).textContent = `← 乙车 ${L2}m`;
    add('text', { x: 320, y: 36, 'text-anchor': 'middle', fill: 'var(--title)', 'font-size': 13.5, 'font-weight': 800 }).textContent = `相向错车相对总路程 = ${L} + ${L2} = ${total} 米`;

    document.getElementById('lab-out').innerHTML = `从车头相遇到车尾分离，两车共相对行驶 <strong>${L} + ${L2} = ${total} 米</strong>；若速度和为 40 米/秒，错车用时 = ${total} ÷ 40 = <strong>${(total/40).toFixed(2)} 秒</strong>！`;
  }
}

function drawBoatLab() {
  const vb = STATE.btBoat, vw = STATE.btWater, down = STATE.btDir === 'down';
  const vReal = down ? vb + vw : vb - vw, vDown = vb + vw, vUp = vb - vw;
  document.getElementById('l-btb').textContent = `${vb} km/h`;
  document.getElementById('l-btw').textContent = `${vw} km/h`;
  const add = svgHelper('lab-svg');

  // River background
  add('rect', { x: 26, y: 74, width: 350, height: 96, rx: 12, fill: 'var(--d1-soft)', stroke: 'var(--d1)', 'stroke-width': 1.5 });
  for (let i = 0; i < 4; i++) {
    add('text', { x: 64 + i * 78, y: 156, fill: 'var(--d1)', 'font-size': 12, 'font-weight': 700, opacity: 0.7 }).textContent = `水速 → ${vw}`;
  }
  // Boat
  add('text', { x: 196, y: 122, 'text-anchor': 'middle', 'font-size': 36 }).textContent = '⛵';
  // Vectors
  const dirTxt = down ? `船速 ${vb} →  +  水速 ${vw} →  =  顺速 ${vReal}` : `← 船速 ${vb}  −  水速 ${vw} →  =  逆速 ${vReal}`;
  add('text', { x: 201, y: 48, 'text-anchor': 'middle', fill: down ? 'var(--d3)' : 'var(--err)', 'font-size': 14, 'font-weight': 800 }).textContent = dirTxt;

  // Right summary card
  add('rect', { x: 396, y: 26, width: 222, height: 150, rx: 10, fill: 'var(--surface-2)', stroke: 'var(--line)' });
  add('text', { x: 507, y: 54, 'text-anchor': 'middle', fill: 'var(--title)', 'font-size': 13.5, 'font-weight': 800 }).textContent = '顺逆四量关系（和差关系）';
  add('text', { x: 414, y: 84, fill: 'var(--d3)', 'font-size': 12.5, 'font-weight': 800 }).textContent = `顺水速度 = ${vb} + ${vw} = ${vDown}`;
  add('text', { x: 414, y: 108, fill: 'var(--err)', 'font-size': 12.5, 'font-weight': 800 }).textContent = `逆水速度 = ${vb} − ${vw} = ${vUp}`;
  add('text', { x: 414, y: 136, fill: 'var(--d1)', 'font-size': 11.5, 'font-weight': 700 }).textContent = `静水船速 = (${vDown}+${vUp})÷2 = ${vb}`;
  add('text', { x: 414, y: 158, fill: 'var(--d2)', 'font-size': 11.5, 'font-weight': 700 }).textContent = `水流速度 = (${vDown}−${vUp})÷2 = ${vw}`;

  document.getElementById('lab-out').innerHTML = `当前为<strong>${down?'顺水':'逆水'}航行</strong>，实际速度 = <strong>${vReal} km/h</strong>；注意顺速(${vDown}) − 逆速(${vUp}) = <strong>${vDown-vUp}</strong>，正好是 <strong>2 倍水速</strong>（2 × ${vw}）！`;
}

function drawClockChaseLab() {
  const h = STATE.ccHour, m = STATE.ccMin;
  document.getElementById('l-cch').textContent = `${h} 时整`;
  document.getElementById('l-ccm').textContent = `${m.toFixed(1)} 分`;
  const degH = (h * 30 + m * 0.5) % 360, degM = (m * 6) % 360;
  let gap = Math.abs(degH - degM); if (gap > 180) gap = 360 - gap;
  const add = svgHelper('lab-svg');

  // Left clock face
  const cx = 112, cy = 84, R = 64;
  add('circle', { cx, cy, r: R, fill: 'var(--surface)', stroke: 'var(--d1)', 'stroke-width': 2.5 });
  for (let i = 1; i <= 12; i++) {
    const a = (i * 30 - 90) * Math.PI / 180;
    add('text', { x: cx + (R - 13) * Math.cos(a), y: cy + (R - 13) * Math.sin(a) + 4, 'text-anchor': 'middle', fill: 'var(--text-sub)', 'font-size': 10, 'font-weight': 700 }).textContent = i;
  }
  const ah = (degH - 90) * Math.PI / 180, am = (degM - 90) * Math.PI / 180;
  add('line', { x1: cx, y1: cy, x2: cx + 34 * Math.cos(ah), y2: cy + 34 * Math.sin(ah), stroke: 'var(--err)', 'stroke-width': 4.2, 'stroke-linecap': 'round' });
  add('line', { x1: cx, y1: cy, x2: cx + 50 * Math.cos(am), y2: cy + 50 * Math.sin(am), stroke: 'var(--d1)', 'stroke-width': 2.6, 'stroke-linecap': 'round' });
  add('circle', { cx, cy, r: 4, fill: 'var(--title)' });

  // Right status card
  add('rect', { x: 204, y: 20, width: 412, height: 124, rx: 10, fill: 'var(--surface-2)', stroke: 'var(--line)' });
  add('text', { x: 222, y: 46, fill: 'var(--title)', 'font-size': 14, 'font-weight': 800 }).textContent = `当前时刻：${h} 时 ${m.toFixed(1)} 分  ｜  两针夹角 = ${gap.toFixed(1)}°`;
  add('text', { x: 222, y: 76, fill: 'var(--d1)', 'font-size': 12.5, 'font-weight': 700 }).textContent = `蓝分针位置：${m.toFixed(1)} × 6° = ${degM.toFixed(1)}°（快选手 6°/分）`;
  add('text', { x: 222, y: 100, fill: 'var(--err)', 'font-size': 12.5, 'font-weight': 700 }).textContent = `红时针位置：${h}×30° + ${m.toFixed(1)}×0.5° = ${degH.toFixed(1)}°（慢选手 0.5°/分）`;
  const tag = gap < 1.5 ? '🎯 两针重合！' : Math.abs(gap - 90) < 1.5 ? '📐 两针成直角 (90°)！' : Math.abs(gap - 180) < 1.5 ? '📏 两针成一条直线 (180°)！' : '每分钟分针追近 5.5°（11/2°）';
  add('text', { x: 222, y: 128, fill: 'var(--d3)', 'font-size': 12.5, 'font-weight': 800 }).textContent = tag;

  // Bottom unrolled 360-degree linear track!
  const tx1 = 44, tx2 = 604, ty = 192;
  add('text', { x: 44, y: 170, fill: 'var(--text-sub)', 'font-size': 11.5, 'font-weight': 800 }).textContent = '把钟面剪开拉直 → 360° 环形跑道追及图：';
  add('line', { x1: tx1, y1: ty, x2: tx2, y2: ty, stroke: 'var(--line-strong)', 'stroke-width': 4, 'stroke-linecap': 'round' });
  [0, 90, 180, 270, 360].forEach(d => {
    const x = tx1 + (d / 360) * (tx2 - tx1);
    add('line', { x1: x, y1: ty - 5, x2: x, y2: ty + 5, stroke: 'var(--text-faint)', 'stroke-width': 1.2 });
    add('text', { x, y: ty + 20, 'text-anchor': 'middle', fill: 'var(--text-faint)', 'font-size': 10.5 }).textContent = d + '°';
  });
  const xH = tx1 + (degH / 360) * (tx2 - tx1), xM = tx1 + (degM / 360) * (tx2 - tx1);
  add('circle', { cx: xH, cy: ty, r: 7, fill: 'var(--err)' });
  add('text', { x: xH, y: ty - 11, 'text-anchor': 'middle', fill: 'var(--err)', 'font-size': 10.5, 'font-weight': 800 }).textContent = '时';
  add('circle', { cx: xM, cy: ty, r: 7, fill: 'var(--d1)' });
  add('text', { x: xM, y: ty + 32, 'text-anchor': 'middle', fill: 'var(--d1)', 'font-size': 10.5, 'font-weight': 800 }).textContent = '分';

  document.getElementById('lab-out').innerHTML = `跑道追及：${h} 时整时针领先 ${h*30}°，经过 ${m.toFixed(1)} 分后分针多走了 <strong>${(m*5.5).toFixed(1)}°</strong>，当前两针夹角为 <strong>${gap.toFixed(1)}°</strong>（${tag}）。`;
}

function drawPipeLab() {
  const mode = STATE.ppMode, a = STATE.ppA, b = STATE.ppB;
  document.getElementById('l-ppa').textContent = `${a} 时`;
  document.getElementById('l-ppb').textContent = `${b} 时`;
  document.getElementById('pp-l1').textContent = mode === 'pipe' ? '进水管单开注满' : '甲队单独完成';
  document.getElementById('pp-l2').textContent = mode === 'pipe' ? '排水管单开排空' : '乙队单独完成';
  const add = svgHelper('lab-svg');

  if (mode === 'pipe') {
    const net = 1/a - 1/b;
    const canFill = net > 1e-6;
    const hours = canFill ? (1 / net) : null;
    // Tank graphic
    add('rect', { x: 56, y: 42, width: 170, height: 130, rx: 10, fill: 'var(--surface-2)', stroke: 'var(--title)', 'stroke-width': 2.5 });
    const fillH = canFill ? Math.min(114, 114 * Math.min(1, net * 6)) : 14;
    add('rect', { x: 60, y: 168 - fillH, width: 162, height: fillH, rx: 6, fill: canFill ? 'var(--d1-soft)' : 'var(--err-soft)' });
    add('text', { x: 141, y: 32, 'text-anchor': 'middle', fill: 'var(--d3)', 'font-size': 12.5, 'font-weight': 800 }).textContent = `↓ 进水 +1/${a}`;
    add('text', { x: 141, y: 192, 'text-anchor': 'middle', fill: 'var(--err)', 'font-size': 12.5, 'font-weight': 800 }).textContent = `↓ 排水 −1/${b}`;
    add('text', { x: 141, y: 112, 'text-anchor': 'middle', fill: canFill ? 'var(--d1)' : 'var(--err)', 'font-size': 14, 'font-weight': 800 }).textContent = canFill ? `净效率 +${(net*100).toFixed(1)}%/时` : (a === b ? '进排一样快！' : '排得比进得快！');

    add('rect', { x: 264, y: 42, width: 344, height: 130, rx: 10, fill: 'var(--surface-2)', stroke: 'var(--line)' });
    add('text', { x: 284, y: 74, fill: 'var(--title)', 'font-size': 14, 'font-weight': 800 }).textContent = '进水排水同开：正负效率相减';
    add('text', { x: 284, y: 106, fill: 'var(--d1)', 'font-size': 13.5, 'font-weight': 700 }).textContent = `每小时净进水 = 1/${a} − 1/${b} = ${canFill ? ((b-a)+'/'+(a*b)) : '≤ 0'}`;
    add('text', { x: 284, y: 144, fill: canFill ? 'var(--d3)' : 'var(--err)', 'font-size': 15, 'font-weight': 800 }).textContent = canFill ? `注满总工期 = 1 ÷ 净效率 = ${hours.toFixed(2)} 小时` : (a === b ? '⚠ 进排一样快，水位不动，永远注不满！' : '⚠ 进水慢于排水，空水池永远注不满！');

    document.getElementById('lab-out').innerHTML = canFill
      ? `进水排水同开：每小时净进水 1/${a} − 1/${b}，注满空池需要 <strong>${hours.toFixed(2)} 小时</strong>！`
      : (a === b ? `注意！进水管和排水管用时都是 ${a} 小时，进排速度完全相同、水位原地不动，两管齐开<strong>永远注不满水池</strong>！` : `注意！进水管用时(${a}) > 排水管用时(${b})，说明进水比排水慢，两管齐开<strong>永远注不满水池</strong>！`);
  } else if (mode === 'coop') {
    const eff = 1/a + 1/b, t = 1 / eff, pA = (t/a)*100, pB = (t/b)*100;
    add('text', { x: 320, y: 40, 'text-anchor': 'middle', fill: 'var(--title)', 'font-size': 14.5, 'font-weight': 800 }).textContent = `双队合作：工作总量 = 1，合作效率 = 1/${a} + 1/${b}`;
    const bw = 540, x0 = 50, wA = bw * (pA / 100);
    add('rect', { x: x0, y: 74, width: wA, height: 54, rx: 8, fill: 'var(--d1-soft)', stroke: 'var(--d1)', 'stroke-width': 2 });
    add('text', { x: x0 + wA/2, y: 106, 'text-anchor': 'middle', fill: 'var(--d1)', 'font-size': 13, 'font-weight': 800 }).textContent = `甲完成 ${pA.toFixed(1)}%`;
    add('rect', { x: x0 + wA, y: 74, width: bw - wA, height: 54, rx: 8, fill: 'var(--d3-soft)', stroke: 'var(--d3)', 'stroke-width': 2 });
    add('text', { x: x0 + wA + (bw - wA)/2, y: 106, 'text-anchor': 'middle', fill: 'var(--d3)', 'font-size': 13, 'font-weight': 800 }).textContent = `乙完成 ${pB.toFixed(1)}%`;
    add('text', { x: 320, y: 164, 'text-anchor': 'middle', fill: 'var(--d1)', 'font-size': 14.5, 'font-weight': 800 }).textContent = `合作完工时间 = 1 ÷ (1/${a} + 1/${b}) = ${t.toFixed(2)} 小时`;
    document.getElementById('lab-out').innerHTML = `把总量看作 1：甲效率 1/${a}、乙效率 1/${b}，合作共需 <strong>${t.toFixed(2)} 小时</strong>（其中甲干 ${pA.toFixed(1)}%，乙干 ${pB.toFixed(1)}%）。`;
  } else {
    // Mid-way leave: work together 1 hour, then A leaves, B finishes rest
    const tCoop = 1, done1 = Math.min(1, tCoop * (1/a + 1/b)), rem = Math.max(0, 1 - done1), tRem = rem * b;
    add('text', { x: 320, y: 40, 'text-anchor': 'middle', fill: 'var(--title)', 'font-size': 14, 'font-weight': 800 }).textContent = `分段模型：两队先合作 1 小时后甲离场，剩余由乙单独完成`;
    const bw = 540, x0 = 50, w1 = bw * done1;
    add('rect', { x: x0, y: 74, width: w1, height: 54, rx: 8, fill: 'var(--d1-soft)', stroke: 'var(--d1)', 'stroke-width': 2 });
    add('text', { x: x0 + w1/2, y: 106, 'text-anchor': 'middle', fill: 'var(--d1)', 'font-size': 12.5, 'font-weight': 800 }).textContent = `合干 1 时 (${(done1*100).toFixed(0)}%)`;
    add('rect', { x: x0 + w1, y: 74, width: bw - w1, height: 54, rx: 8, fill: 'var(--d2-soft)', stroke: 'var(--d2)', 'stroke-width': 2 });
    add('text', { x: x0 + w1 + (bw-w1)/2, y: 106, 'text-anchor': 'middle', fill: 'var(--d2)', 'font-size': 12.5, 'font-weight': 800 }).textContent = `乙独干 ${tRem.toFixed(2)} 时`;
    add('text', { x: 320, y: 164, 'text-anchor': 'middle', fill: 'var(--d2)', 'font-size': 14, 'font-weight': 800 }).textContent = `总耗时 = 1 + ${tRem.toFixed(2)} = ${(1 + tRem).toFixed(2)} 小时`;
    document.getElementById('lab-out').innerHTML = `效率变化分段算：前 1 小时合干完成 <strong>${(done1*100).toFixed(1)}%</strong>，剩余 ${(rem*100).toFixed(1)}% 由乙独干需 <strong>${tRem.toFixed(2)} 小时</strong>，总工期 <strong>${(1+tRem).toFixed(2)} 小时</strong>！`;
  }
}

function drawCowLab() {
  const orig = STATE.cwOrig, grow = STATE.cwGrow, cows = STATE.cwCows;
  document.getElementById('l-cwo').textContent = `${orig} 份`;
  document.getElementById('l-cwg').textContent = `${grow} 份/天`;
  document.getElementById('l-cwc').textContent = `${cows} 头`;
  const netCows = cows - grow;
  const add = svgHelper('lab-svg');

  // Left: Grass field (Old + New)
  add('rect', { x: 32, y: 36, width: 248, height: 64, rx: 10, fill: 'var(--d3-soft)', stroke: 'var(--d3)', 'stroke-width': 2 });
  add('text', { x: 156, y: 62, 'text-anchor': 'middle', fill: 'var(--d3)', 'font-size': 13, 'font-weight': 800 }).textContent = `🌱 每日新长草：${grow} 份/天`;
  add('text', { x: 156, y: 84, 'text-anchor': 'middle', fill: 'var(--text-sub)', 'font-size': 11 }).textContent = `需专门派 ${grow} 头「割草牛」刚好抵消`;

  add('rect', { x: 32, y: 116, width: 248, height: 64, rx: 10, fill: 'var(--d2-soft)', stroke: 'var(--d2)', 'stroke-width': 2 });
  add('text', { x: 156, y: 142, 'text-anchor': 'middle', fill: 'var(--d2)', 'font-size': 13, 'font-weight': 800 }).textContent = `🌾 原有老草：${orig} 份`;
  add('text', { x: 156, y: 164, 'text-anchor': 'middle', fill: 'var(--text-sub)', 'font-size': 11 }).textContent = netCows > 0 ? `由剩余 ${netCows} 头「主力牛」负责吃光` : '没有多余的牛来吃老草！';

  // Right: Cow split panel
  add('rect', { x: 308, y: 36, width: 300, height: 144, rx: 12, fill: netCows > 0 ? 'var(--surface-2)' : 'var(--err-soft)', stroke: netCows > 0 ? 'var(--line)' : 'var(--err)', 'stroke-width': 2 });
  add('text', { x: 458, y: 66, 'text-anchor': 'middle', fill: 'var(--title)', 'font-size': 14.5, 'font-weight': 800 }).textContent = `牛群分队（共 ${cows} 头牛）`;
  add('text', { x: 458, y: 98, 'text-anchor': 'middle', fill: 'var(--d3)', 'font-size': 13, 'font-weight': 700 }).textContent = `🐄 专吃新草队：${Math.min(cows, grow)} 头`;
  add('text', { x: 458, y: 124, 'text-anchor': 'middle', fill: netCows > 0 ? 'var(--d1)' : 'var(--err)', 'font-size': 13, 'font-weight': 800 }).textContent = netCows > 0 ? `🐂 专吃老草队：${cows} − ${grow} = ${netCows} 头` : `⚠ 牛数 ≤ 长草速(${grow})，永远吃不完！`;
  add('text', { x: 458, y: 158, 'text-anchor': 'middle', fill: netCows > 0 ? 'var(--d2)' : 'var(--err)', 'font-size': 15.5, 'font-weight': 800 }).textContent = netCows > 0 ? `吃完天数 = ${orig} ÷ ${netCows} = ${(orig/netCows).toFixed(2)} 天` : '草场越吃越茂盛 ∞';

  document.getElementById('lab-out').innerHTML = netCows > 0
    ? `牛群分队：派 <strong>${grow} 头</strong>吃每日新草，剩 <strong>${netCows} 头</strong>吃原有 ${orig} 份老草 → 天数 = ${orig} ÷ ${netCows} = <strong>${(orig/netCows).toFixed(2)} 天</strong>！`
    : `派出 ${cows} 头牛还不够吃每天新长的 ${grow} 份草，所以这片草场<strong>永远吃不完</strong>！`;
}

function drawConcLab() {
  const mode = STATE.cnMode, s0 = STATE.cnSalt, w0 = 80, addV = STATE.cnAdd;
  document.getElementById('l-cns').textContent = `${s0} 克`;
  document.getElementById('l-cna').textContent = `${addV} 克`;
  document.getElementById('cn-l3').textContent = mode === 'water' ? '加入清水（克）' : mode === 'salt' ? '加入纯盐（克）' : '加入 30% 盐水（克）';
  let s1 = s0, tot1 = s0 + w0;
  let inv = '';
  if (mode === 'water') { tot1 += addV; inv = `🔒 溶质（盐）始终为 ${s0} 克不变！`; }
  else if (mode === 'salt') { s1 += addV; tot1 += addV; inv = `🔒 溶剂（水）始终为 ${w0} 克不变！`; }
  else { s1 += addV * 0.3; tot1 += addV; inv = `🔒 混合后总盐 = 两杯盐之和（${s1.toFixed(1)} 克）`; }
  const c0 = (s0 / (s0 + w0)) * 100, c1 = (s1 / tot1) * 100;
  const add = svgHelper('lab-svg');

  // Helper to draw beaker
  function drawBeaker(x, title, salt, tot, pct) {
    const hMax = 110, hLiq = Math.min(hMax, (tot / 280) * hMax + 24), hSalt = Math.max(8, hLiq * (salt / tot));
    add('rect', { x, y: 42, width: 112, height: hMax + 14, rx: 10, fill: 'var(--surface-2)', stroke: 'var(--title)', 'stroke-width': 2.2 });
    add('rect', { x: x + 3, y: 42 + hMax + 11 - hLiq, width: 106, height: hLiq, rx: 6, fill: 'var(--d1-soft)' });
    add('rect', { x: x + 3, y: 42 + hMax + 11 - hSalt, width: 106, height: hSalt, rx: 4, fill: 'var(--d1)', opacity: 0.85 });
    add('text', { x: x + 56, y: 30, 'text-anchor': 'middle', fill: 'var(--title)', 'font-size': 12.5, 'font-weight': 800 }).textContent = title;
    add('text', { x: x + 56, y: 186, 'text-anchor': 'middle', fill: 'var(--d1)', 'font-size': 12.5, 'font-weight': 800 }).textContent = `浓度 ${pct.toFixed(1)}%`;
    add('text', { x: x + 56, y: 202, 'text-anchor': 'middle', fill: 'var(--text-faint)', 'font-size': 10.5 }).textContent = `盐${salt.toFixed(0)}g / 液${tot.toFixed(0)}g`;
  }
  drawBeaker(44, '原盐水', s0, s0 + w0, c0);
  add('text', { x: 196, y: 108, 'text-anchor': 'middle', fill: 'var(--d2)', 'font-size': 18, 'font-weight': 800 }).textContent = '→';
  drawBeaker(234, '操作后盐水', s1, tot1, c1);

  // Right invariant panel
  add('rect', { x: 376, y: 42, width: 238, height: 126, rx: 10, fill: 'var(--surface-2)', stroke: 'var(--line)' });
  add('text', { x: 495, y: 72, 'text-anchor': 'middle', fill: 'var(--err)', 'font-size': 12.5, 'font-weight': 800 }).textContent = inv;
  add('text', { x: 495, y: 104, 'text-anchor': 'middle', fill: 'var(--title)', 'font-size': 13.5, 'font-weight': 800 }).textContent = `新浓度 = ${s1.toFixed(1)} ÷ ${tot1.toFixed(0)} × 100%`;
  add('text', { x: 495, y: 138, 'text-anchor': 'middle', fill: 'var(--d1)', 'font-size': 19, 'font-weight': 800 }).textContent = `= ${c1.toFixed(1)}%`;

  document.getElementById('lab-out').innerHTML = `原浓度 ${c0.toFixed(1)}% → 新浓度 <strong>${c1.toFixed(1)}%</strong> ｜ ${inv}`;
}

function drawProfitLab() {
  const cost = STATE.pfCost, mk = STATE.pfMarkup, disc = STATE.pfDisc;
  const tag = cost * (1 + mk / 100), sell = tag * (disc / 100), profit = sell - cost, rate = (profit / cost) * 100;
  document.getElementById('l-pfc').textContent = `${cost} 元`;
  document.getElementById('l-pfm').textContent = `+${mk}%`;
  document.getElementById('l-pfd').textContent = `${(disc/10).toFixed(1)} 折`;
  const add = svgHelper('lab-svg'), yBase = 166, maxV = Math.max(tag, cost, sell) * 1.15;

  const bars = [
    ['进价(成本)', cost, 'var(--d1)', 'var(--d1-soft)'],
    ['标价(+'+mk+'%)', tag, 'var(--d2)', 'var(--d2-soft)'],
    ['折后售价', sell, profit >= 0 ? 'var(--d3)' : 'var(--err)', profit >= 0 ? 'var(--d3-soft)' : 'var(--err-soft)']
  ];
  bars.forEach(([lbl, val, col, bg], i) => {
    const x = 60 + i * 118, h = (val / maxV) * 124;
    add('rect', { x, y: yBase - h, width: 72, height: h, rx: 8, fill: bg, stroke: col, 'stroke-width': 2.2 });
    add('text', { x: x + 36, y: yBase - h - 8, 'text-anchor': 'middle', fill: col, 'font-size': 13.5, 'font-weight': 800 }).textContent = `${val.toFixed(1)}元`;
    add('text', { x: x + 36, y: yBase + 18, 'text-anchor': 'middle', fill: 'var(--text-sub)', 'font-size': 11.5, 'font-weight': 700 }).textContent = lbl;
  });

  // Right profit/loss badge
  add('rect', { x: 422, y: 34, width: 194, height: 132, rx: 12, fill: profit >= 0 ? 'var(--d3-soft)' : 'var(--err-soft)', stroke: profit >= 0 ? 'var(--d3)' : 'var(--err)', 'stroke-width': 2 });
  add('text', { x: 519, y: 66, 'text-anchor': 'middle', fill: profit >= 0 ? 'var(--d3)' : 'var(--err)', 'font-size': 15, 'font-weight': 800 }).textContent = profit > 0 ? '✓ 盈利状态' : profit < 0 ? '⚠ 亏本警报！' : '不赚不亏';
  add('text', { x: 519, y: 102, 'text-anchor': 'middle', fill: 'var(--title)', 'font-size': 18, 'font-weight': 800 }).textContent = `${profit >= 0 ? '+' : '−'}${Math.abs(profit).toFixed(1)} 元`;
  add('text', { x: 519, y: 132, 'text-anchor': 'middle', fill: 'var(--text-sub)', 'font-size': 12.5, 'font-weight': 700 }).textContent = `利润率 = ${rate >= 0 ? '+' : '−'}${Math.abs(rate).toFixed(1)}%`;
  add('text', { x: 519, y: 154, 'text-anchor': 'middle', fill: 'var(--text-faint)', 'font-size': 10.5 }).textContent = '（永远以进价为分母！）';

  const profTxt = Math.abs(profit) < 0.005 ? '不赚不亏（0.0 元）' : `${profit > 0 ? '盈利' : '亏损'} ${Math.abs(profit).toFixed(1)} 元`;
  const rateTxt = Math.abs(rate) < 0.005 ? '0.0%' : `${rate > 0 ? '+' : '−'}${Math.abs(rate).toFixed(1)}%`;
  document.getElementById('lab-out').innerHTML = `标价 = ${cost} × (1+${mk}%) = <strong>${tag.toFixed(1)} 元</strong>，打 ${(disc/10).toFixed(1)} 折后售价 = <strong>${sell.toFixed(1)} 元</strong>，最终<strong>${profTxt}</strong>（利润率 ${rateTxt}）。`;
}

function drawCycleLab() {
  const T = STATE.cyPeriod, N = STATE.cyN;
  document.getElementById('l-cyp').textContent = `${T} 个一组`;
  document.getElementById('l-cyn').textContent = `第 ${N} 面`;
  const q = Math.floor(N / T), rem = N % T, pos = rem === 0 ? T : rem;
  const cols = ['#2563EB', '#059669', '#D97706', '#7C3AED', '#DC2626', '#0891B2', '#DB2777'];
  const names = ['蓝', '绿', '橙', '紫', '红', '青', '粉'];
  const add = svgHelper('lab-svg');

  // Show 1 template cycle on top
  add('text', { x: 36, y: 34, fill: 'var(--title)', 'font-size': 13, 'font-weight': 800 }).textContent = `1 个完整循环周期（共 ${T} 面）：`;
  for (let i = 1; i <= T; i++) {
    const x = 36 + (i - 1) * 76, isHit = i === pos;
    add('rect', { x, y: 46, width: 64, height: 42, rx: 8, fill: cols[i-1], opacity: isHit ? 1 : 0.45, stroke: isHit ? 'var(--title)' : 'none', 'stroke-width': isHit ? 3 : 0 });
    add('text', { x: x + 32, y: 72, 'text-anchor': 'middle', fill: '#fff', 'font-size': 13.5, 'font-weight': 800 }).textContent = `${i}·${names[i-1]}`;
    if (isHit) add('text', { x: x + 32, y: 106, 'text-anchor': 'middle', fill: 'var(--err)', 'font-size': 11.5, 'font-weight': 800 }).textContent = '▲ 落点！';
  }

  // Division formula box
  add('rect', { x: 36, y: 124, width: 568, height: 56, rx: 10, fill: 'var(--surface-2)', stroke: 'var(--line)' });
  add('text', { x: 320, y: 148, 'text-anchor': 'middle', fill: 'var(--title)', 'font-size': 14.5, 'font-weight': 800 }).textContent = `${N} ÷ ${T} = ${q} 组 …… 余 ${rem}  ⇒  第 ${N} 面是「${names[pos-1]}旗」（第 ${pos} 个）`;
  add('text', { x: 320, y: 170, 'text-anchor': 'middle', fill: 'var(--d1)', 'font-size': 12, 'font-weight': 700 }).textContent = rem === 0 ? '★ 恰好整除（余 0），落在一组的最后一个！' : `★ 余数是 ${rem}，顺着数一组里的第 ${rem} 个！`;

  document.getElementById('lab-out').innerHTML = `周期定位：${N} ÷ ${T} = <strong>${q} 组余 ${rem}</strong> → ${rem===0?'没有余数看每组最后一个':'余几就看每组第几个'}，第 ${N} 面彩旗是<strong>第 ${pos} 个（${names[pos-1]}色）</strong>！`;
}

/* ---- SCROLL SPY (SAFE: container.scrollTo ONLY) ---- */
let spyLockUntil = 0;
function jumpToSection(id) {
  const el = document.getElementById(id); if (!el) return;
  spyLockUntil = Date.now() + 600; setActiveToc(id);
  window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - (window.innerWidth < 1024 ? 116 : 74), behavior: 'smooth' });
}
function setActiveToc(id) {
  const bar = document.getElementById('mobile-toc-bar');
  bar.querySelectorAll('.mtoc-pill').forEach(p => {
    const on = p.getAttribute('data-jump') === id;
    p.classList.toggle('active', on);
    if (on && window.innerWidth < 1024) bar.scrollTo({ left: Math.max(0, p.offsetLeft - (bar.clientWidth - p.clientWidth)/2), behavior: 'smooth' });
  });
  document.querySelectorAll('.dtoc-list a').forEach(a => a.classList.toggle('active', a.getAttribute('data-djump') === id));
}
function switchHomeTab(tab, opts = {}) {
  STATE.homeTab = tab;
  document.querySelectorAll('[data-home-tab]').forEach(b => {
    const on = b.getAttribute('data-home-tab') === tab;
    b.classList.toggle('active', on);
    b.setAttribute('aria-selected', on ? 'true' : 'false');
  });
  ['atlas','labs','wordprob','grade','domain'].forEach(t => document.getElementById('panel-'+t).hidden = t !== tab);
  if (!opts.skipHash) setHashSafe('#tab/' + tab);
  if (tab === 'grade') { renderVolPills(); renderVolGrid(); }
  if (tab === 'domain') renderDomainList();
  if (tab === 'labs') renderLabsHub();
  if (tab === 'wordprob') renderWordProbHub();
}

function coreQuery(q) {
  let s = q.replace(/^(请问|我想知道|想知道|什么是|怎么|如何|为什么)\s*/, '').replace(/(是什么意思|是什么|怎么算|怎么求|怎么做)\s*$/, '').trim();
  Object.entries(SEARCH_SYNONYMS).forEach(([k, v]) => { if (s.includes(k)) s = s.replace(k, v); });
  return s;
}
function openSearch() { document.getElementById('search-modal').hidden = false; document.body.style.overflow = 'hidden'; const inp = document.getElementById('search-input'); inp.focus(); inp.select(); runSearch(); }
function closeSearch() { document.getElementById('search-modal').hidden = true; document.body.style.overflow = ''; }
function runSearch() {
  const raw = document.getElementById('search-input').value.trim().toLowerCase(), q = coreQuery(raw) || raw, list = document.getElementById('search-list');
  const matches = !q ? POINTS.slice(0,10) : POINTS.filter(p => {
    const hay = (p.t+' '+p.kw.join(' ')+' '+p.pt+' '+p.s+' '+p.gn+' '+p.vl.join(' ')).toLowerCase();
    return hay.includes(q) || hay.includes(raw);
  }).slice(0,22);
  if (!matches.length) { list.innerHTML = '<li style="padding:18px;text-align:center;color:var(--text-faint);font-size:14px">未找到匹配知识点，试试「凑十」「分数」「涂色面积」「鸡兔同笼」</li>'; return; }
  list.innerHTML = matches.map(p => `<li><button data-sopen="${p.id}"><span class="sr-title">${p.t}${p.lab?' 🧪':''} <span style="font-size:12px;font-weight:600;color:${DOMAINS[p.d].color}">· ${DOMAINS[p.d].name} · ${p.vl.join('/')}</span></span><span class="sr-sub">${(p.pt||p.s).replace(/<[^>]+>/g,'').slice(0,68)}</span></button></li>`).join('');
  list.querySelectorAll('[data-sopen]').forEach(b => b.addEventListener('click', () => { closeSearch(); openDetail(b.getAttribute('data-sopen')); }));
}

document.addEventListener('DOMContentLoaded', () => {
  const gSel = document.getElementById('goal-vol-select');
  gSel.innerHTML = VOLS.map(([c,l]) => `<option value="${c}" ${c===STATE.goalVol?'selected':''}>人教版 ${l}</option>`).join('');
  gSel.addEventListener('change', () => {
    STATE.goalVol = gSel.value;
    STATE.focusGoalVol = true;
    try { localStorage.setItem('math_atlas_goal_vol', STATE.goalVol); } catch (e) {}
    const volPts = POINTS.filter(isInGoalVol);
    const firstTarget = volPts.find(p => STATE.progress[p.id] !== 'mastered') || volPts[0];
    if (firstTarget) STATE.selectedId = firstTarget.id;
    if (STATE.homeTab === 'grade') { STATE.activeVol = STATE.goalVol; renderVolPills(); renderVolGrid(); }
    updateStats(); renderAtlasSVG(); renderSwimlane(); renderInspector();
    const volLabel = (VOLS.find(([c]) => c === STATE.goalVol) || ['', ''])[1];
    showToast(`🎯 已在图谱点亮「人教版 ${volLabel}」共 ${volPts.length} 个知识点`);
  });
  document.getElementById('filter-goal-btn').addEventListener('click', () => {
    STATE.focusGoalVol = !STATE.focusGoalVol;
    if (STATE.focusGoalVol) {
      const volPts = POINTS.filter(isInGoalVol);
      if (volPts.length && !isInGoalVol(PMAP[STATE.selectedId])) {
        STATE.selectedId = (volPts.find(p => STATE.progress[p.id] !== 'mastered') || volPts[0]).id;
      }
    }
    updateGoalFilterPill(); renderAtlasSVG(); renderSwimlane(); renderInspector();
  });

  updateStats(); renderAtlasSVG(); renderSwimlane(); renderInspector();
  if (location.hash) applyHashRoute();
  window.addEventListener('hashchange', applyHashRoute);

  document.getElementById('toast-undo').addEventListener('click', () => { if (lastUndo) { const fn = lastUndo; lastUndo = null; fn(); } });
  document.getElementById('go-home-btn').addEventListener('click', () => goHome('atlas'));
  document.getElementById('back-to-atlas-btn').addEventListener('click', () => goHome('atlas'));
  document.getElementById('back-prev-point-btn').addEventListener('click', () => {
    const prev = STATE.history.pop();
    if (prev) openDetail(prev, { fromHistory: true });
  });
  document.getElementById('print-card-btn').addEventListener('click', () => window.print());

  document.getElementById('export-prog-btn').addEventListener('click', () => {
    const blob = new Blob([JSON.stringify({ app: 'primary-math-atlas-complete', exported: new Date().toISOString(), progress: STATE.progress }, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob), a = document.createElement('a');
    a.href = url; a.download = 'primary-math-progress.json'; document.body.appendChild(a); a.click(); document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(url), 1000); showToast('💾 学习进度已导出为 JSON');
  });
  const impInput = document.getElementById('import-file-input');
  document.getElementById('import-prog-btn').addEventListener('click', () => impInput.click());
  impInput.addEventListener('change', e => {
    const f = e.target.files?.[0]; if (!f) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const obj = JSON.parse(String(reader.result || '{}'));
        const p = obj.progress && typeof obj.progress === 'object' ? obj.progress : obj;
        const clean = {};
        Object.entries(p).forEach(([k, v]) => { if (PMAP[k] && (v === 'mastered' || v === 'review')) clean[k] = v; });
        STATE.progress = clean; saveProgress(); updateStats();
        renderAtlasSVG(); renderSwimlane(); renderInspector();
        showToast(`📥 已恢复 ${Object.keys(clean).length} 条学习进度`);
      } catch (err) { showToast('⚠️ JSON 文件格式无效，无法导入'); }
      impInput.value = '';
    };
    reader.readAsText(f);
  });

  const mobToggle = document.getElementById('mobile-atlas-toggle');
  mobToggle.addEventListener('click', () => {
    const panel = document.getElementById('atlas-panel');
    const next = panel.getAttribute('data-mobile-view') === 'swim' ? 'svg' : 'swim';
    panel.setAttribute('data-mobile-view', next);
    mobToggle.textContent = next === 'swim' ? '🗺️ 切到螺旋画布' : '📋 切回年级泳道';
  });

  document.querySelectorAll('[data-home-tab]').forEach(b => b.addEventListener('click', () => switchHomeTab(b.getAttribute('data-home-tab'))));
  document.querySelectorAll('#atlas-filters [data-df]').forEach(b => b.addEventListener('click', () => {
    STATE.domainFilter = b.getAttribute('data-df');
    document.querySelectorAll('#atlas-filters [data-df]').forEach(x => x.classList.toggle('active', x === b));
    renderAtlasSVG(); renderSwimlane();
  }));
  const revBtn = document.getElementById('filter-review-btn');
  revBtn.addEventListener('click', () => { STATE.onlyReview = !STATE.onlyReview; revBtn.classList.toggle('active', STATE.onlyReview); renderAtlasSVG(); renderSwimlane(); });
  document.querySelectorAll('[data-mode-set]').forEach(b => b.addEventListener('click', () => {
    const m = b.getAttribute('data-mode-set'); document.documentElement.setAttribute('data-mode', m);
    document.querySelectorAll('[data-mode-set]').forEach(x => x.classList.toggle('active', x === b));
    showToast(m==='kid'?'已切换至「孩子看」直观精简模式':'已切换至「家长备课」完整课标模式');
  }));
  const themeBtn = document.getElementById('theme-toggle-btn');
  themeBtn.addEventListener('click', () => {
    const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next); themeBtn.textContent = next === 'dark' ? '☀️' : '🌙';
  });
  document.querySelectorAll('#mobile-toc-bar .mtoc-pill').forEach(p => p.addEventListener('click', () => jumpToSection(p.getAttribute('data-jump'))));
  window.addEventListener('scroll', () => {
    if (STATE.view !== 'detail' || Date.now() < spyLockUntil) return;
    const ids = ['sec-cpa-1','sec-cpa-lab','sec-cpa-2','sec-cpa-3','sec-cpa-4'].filter(id => document.getElementById(id));
    let cur = ids[0]; for (const id of ids) { if (document.getElementById(id).getBoundingClientRect().top <= 140) cur = id; }
    if (cur) setActiveToc(cur);
  }, { passive: true });
  document.getElementById('open-search-btn').addEventListener('click', openSearch);
  document.getElementById('close-search-btn').addEventListener('click', closeSearch);
  document.getElementById('search-modal').addEventListener('click', e => { if (e.target.id === 'search-modal') closeSearch(); });
  document.getElementById('search-input').addEventListener('input', runSearch);
  document.getElementById('close-lightbox-btn').addEventListener('click', closeLightbox);
  document.getElementById('lightbox-modal').addEventListener('click', e => { if (e.target.id === 'lightbox-modal') closeLightbox(); });
  document.addEventListener('keydown', e => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); openSearch(); }
    if (e.key === 'Escape') {
      if (!document.getElementById('search-modal').hidden) closeSearch();
      if (!document.getElementById('lightbox-modal').hidden) closeLightbox();
    }
  });
});
