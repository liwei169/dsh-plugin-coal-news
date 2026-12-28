/**
 * Curated official documents on AI in coal mining.
 *
 * Every entry links to the issuing ministry's original page. The summaries are
 * excerpts of those documents, kept short so the panel can show why a mine or
 * an integrator should care about it.
 */

/**
 * @typedef {object} AiPolicy
 * @property {string} id
 * @property {string} title
 * @property {string} issuer
 * @property {string} docNo
 * @property {string} date - the document's issue date (YYYY-MM-DD)
 * @property {string} url - official page
 * @property {string} gist - one-line purpose
 * @property {string[]} points - key requirements, paraphrased from the document
 */

/** @type {AiPolicy[]} */
export const AI_POLICIES = [
  {
    id: 'coal-intelligent-2020',
    title: '关于加快煤矿智能化发展的指导意见',
    issuer: '国家发展改革委、国家能源局等八部门',
    docNo: '发改能源〔2020〕283号',
    date: '2020-02-25',
    url: 'https://www.gov.cn/zhengce/zhengceku/2020-03/05/content_5487081.htm',
    gist: '煤矿智能化的顶层设计文件，提出三阶段发展目标。',
    points: [
      '到 2021 年，建成一批不同模式、不同类型的智能化示范煤矿',
      '到 2025 年，大型煤矿基本实现智能化，形成技术规范与标准体系',
      '到 2035 年，基本实现煤矿智能化，构建多系统集成的智能化体系',
    ],
  },
  {
    id: 'coal-intelligent-guide-2021',
    title: '煤矿智能化建设指南（2021年版）',
    issuer: '国家能源局、国家矿山安全监察局',
    docNo: '国能发煤炭规〔2021〕29号',
    date: '2021-06-05',
    url: 'https://www.gov.cn/zhengce/zhengceku/2021-06/19/content_5619502.htm',
    gist: '明确智能化煤矿的建设内容、系统范围与技术要求。',
    points: [
      '覆盖信息基础设施、地质保障、开拓开采、主辅运输、通风、供电供排水、安全监控、洗选等系统',
      '要求各生产系统具备智能感知、智能决策、自动执行能力',
      '是煤矿智能化项目设计、建设与验收的重要依据',
    ],
  },
  {
    id: 'national-ai-plus-2025',
    title: '国务院关于深入实施“人工智能+”行动的意见',
    issuer: '国务院',
    docNo: '国发〔2025〕11号',
    date: '2025-08-21',
    url: 'https://www.gov.cn/zhengce/zhengceku/202508/content_7037862.htm',
    gist: '国家层面“人工智能+”的总体部署，是煤矿 AI 应用的上位政策依据。',
    points: [
      '推动人工智能与经济社会各领域深度融合',
      '部署“人工智能+”科学技术、产业发展、消费提质、民生福祉、治理能力、全球合作等重点行动',
      '强化模型、数据、算力等基础支撑',
    ],
  },
  {
    id: 'ai-energy-opinion-2025',
    title: '关于推进“人工智能+”能源高质量发展的实施意见',
    issuer: '国家发展改革委、国家能源局',
    docNo: '国能发科技〔2025〕73号',
    date: '2025-09-04',
    url: 'https://www.nea.gov.cn/20250908/8a90bf7f17b141038fe7be0988a2c603/c.html',
    gist: '首个专门部署“人工智能+能源”的实施意见，单列“人工智能+煤炭”重点场景。',
    points: [
      '到 2027 年：推动 5 个以上专业大模型在电网、发电、煤炭、油气等行业深度应用，培育 10 个以上重点示范项目，探索 100 个典型应用场景，制定完善 100 项技术标准',
      '人工智能+煤炭：聚焦地质勘探、煤矿采掘（剥）、煤炭洗选、生产调度、安全管控、设备管理',
      '目标是实现生产过程智能控制与自主决策，推动少人无人化作业常态化，实现减人、增安、提效',
      '典型场景：煤矿地质勘探数智赋能、井工煤矿采掘工艺优化与智能控制、露天煤矿自主采装与运输无人化、煤质快速检测与智能洗选、重大设备状态监测和智能运维',
    ],
  },
  {
    id: 'ai-energy-action-2026',
    title: '关于促进人工智能与能源双向赋能的行动方案',
    issuer: '国家发展改革委、国家能源局、工业和信息化部、国家数据局',
    docNo: '国能发科技〔2026〕34号',
    date: '2026-04-08',
    url: 'https://www.nea.gov.cn/20260508/4dae97ca01d348e4871bb8654be34b3a/c.html',
    gist: '统筹“AI 用能源”与“能源用 AI”，发布能源领域高价值场景清单。',
    points: [
      '到 2027 年：能源领域高价值场景逐步开放应用，高质量数据集共建共享机制初步建立',
      '到 2030 年：能源领域人工智能专用技术与应用达到世界领先水平',
      '煤炭智能高效开发场景：地质构造精准探测与透明建模、采掘工作面装备协同控制与无人化作业、矿井运输智能调度、露天矿采运排智能装备协同、煤矿设备状态监测与预测性维护、煤质快速检测与洗选工艺智能优化、开采安全智能预警防控',
      '强化能源领域大模型创新，推动 5 个以上专业大模型在电网、发电、煤炭、油气等行业深度应用',
    ],
  },
  {
    id: 'coal-15th-plan-2026',
    title: '煤炭工业发展“十五五”规划',
    issuer: '国家发展改革委、国家能源局',
    docNo: '发改能源〔2026〕979号',
    date: '2026-07-06',
    url: 'https://www.nea.gov.cn/20260810/78279aaa5a884a5fbdcf771fccbdf417/c.html',
    gist: '“十五五”煤炭工业的顶层规划，把“人工智能+”列为智能化建设重点任务。',
    points: [
      '深入实施“人工智能+”行动，推进人工智能在勘探设计、建设生产、运营维护、安全管理等重点场景系统化应用',
      '加快研发推广煤炭领域专用大模型，重点突破智能感知、自主决策、智能控制等关键技术',
      '培育建设一批人工智能融合应用试点煤矿',
      '到 2030 年，智能化煤矿产能比例提升至 75%',
    ],
  },
  {
    id: 'coal-safety-rule-2026',
    title: '新版《煤矿安全规程》施行：明确煤矿智能化建设要求',
    issuer: '国家矿山安全监察局',
    docNo: '',
    date: '2026-02-01',
    url: 'https://www.chinamine-safety.gov.cn/xw/zt/2018zt/mkjqryfyy/gzdt_01/202604/t20260423_601555.shtml',
    gist: '新版《煤矿安全规程》自 2026 年 2 月 1 日起施行，首次把煤矿智能化要求写进规程。',
    points: [
      '第十一条：煤矿企业、煤矿应当积极推广使用自动化、智能化技术及设备',
      '鼓励和支持矿用产品研发和先进适用技术、工艺的应用',
    ],
  },
];
