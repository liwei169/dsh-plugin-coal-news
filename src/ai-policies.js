/**
 * Recent official documents on AI in coal mining.
 *
 * Only documents from the past year are kept, newest first. Every entry links
 * to the issuing ministry's original page; points are paraphrased excerpts.
 */

/** Hidden once a document is older than this. */
export const AI_POLICY_MAX_AGE_DAYS = 400;

/**
 * @typedef {object} AiPolicy
 * @property {string} id
 * @property {string} title
 * @property {string} issuer
 * @property {string} docNo
 * @property {string} date - issue date (YYYY-MM-DD)
 * @property {string} url - official page
 * @property {string} gist - one-line purpose
 * @property {string[]} points - key requirements, paraphrased from the document
 */

/** @type {AiPolicy[]} Newest first. */
export const AI_POLICIES = [
  {
    id: 'mine-safety-15th-plan-2026',
    title: '国家矿山安全生产“十五五”规划',
    issuer: '应急管理部、国家矿山安监局',
    docNo: '',
    date: '2026-12-23',
    url: 'https://www.chinamine-safety.gov.cn/zfxxgk/fdzdgknr/tzgg/202612/t20261223_743688.shtml',
    gist: '矿山安全生产领域“十五五”规划，专章部署“人工智能+矿山安全”行动。',
    points: [
      '实施“人工智能+矿山安全”行动，建设矿山安全高质量数据集和智能体群，拓展高价值应用场景',
      '建设矿山安全大模型智能辅助决策系统，具备重大灾害超前预警、安全风险智能研判、违法违规线索智能识别等功能',
      '新建灾害严重煤矿按采煤掘进智能化设计；推广智能综采、智能快掘、无人驾驶矿用卡车等智能装备，对险累苦脏岗位实施机器人替代',
      '加强入井人数、矿产量、用电量等关联信息智能分析，运用智能化手段打击非法违法行为',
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
    id: 'coal-safety-rule-2026',
    title: '新版《煤矿安全规程》施行：明确煤矿智能化建设要求',
    issuer: '国家矿山安全监察局',
    docNo: '',
    date: '2026-02-01',
    url: 'https://www.chinamine-safety.gov.cn/xw/zt/2018zt/mkjqryfyy/gzdt_01/202604/t20260423_601555.shtml',
    gist: '新版《煤矿安全规程》自 2026 年 2 月 1 日起施行，明确煤矿智能化建设要求。',
    points: [
      '第十一条：煤矿企业、煤矿应当积极推广使用自动化、智能化技术及设备',
      '鼓励和支持矿用产品研发和先进适用技术、工艺的应用',
    ],
  },
];

/**
 * Documents still inside the recency window, newest first.
 * @param now - current time in ms.
 * @param maxAgeDays - window length; a non-positive value disables it.
 */
export function getAiPolicies(now = Date.now(), maxAgeDays = AI_POLICY_MAX_AGE_DAYS) {
  const cutoff = maxAgeDays > 0 ? now - maxAgeDays * 86_400_000 : Number.NEGATIVE_INFINITY;
  return AI_POLICIES
    .filter((policy) => Date.parse(policy.date) >= cutoff)
    .slice()
    .sort((a, b) => Date.parse(b.date) - Date.parse(a.date));
}
