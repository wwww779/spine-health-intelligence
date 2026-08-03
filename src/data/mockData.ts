import { asset } from "../lib/assets";

export const imageMap = {
  heroMain: asset("/assets/images/spine/hero_main.png"),
  heroHeatBoost: asset("/assets/images/spine/hero_heat_boost.png"),
  fsuOverview: asset("/assets/images/spine/fsu_overview.png"),
  fsuBone: asset("/assets/images/spine/fsu_bone.png"),
  fsuDisc: asset("/assets/images/spine/fsu_disc.png"),
  fsuMuscle: asset("/assets/images/spine/fsu_muscle.png"),
  concept: asset("/assets/images/spine/spine-concept.png"),
  mriProcess1: asset("/assets/images/spine/mri-process-1.png"),
  mriProcess2: asset("/assets/images/spine/mri-process-2.png"),
  mriProcess3: asset("/assets/images/spine/mri-process-3.png"),
  mriProcess4: asset("/assets/images/spine/mri-process-4.png"),
  mriDiscHerniation: asset("/assets/images/spine/mri-disc-herniation.jpg"),
  mriMuscleFat: asset("/assets/images/spine/mri-muscle-fat.png"),
  mriLigamentThickness: asset("/assets/images/spine/mri-ligament-thickness.png")
};

export const caseProfile = {
  id: "SP-2024-04621",
  name: "张某",
  age: 46,
  sex: "男",
  complaint: "慢性腰痛3年",
  occupation: "久坐办公",
  bmi: 27.3,
  odi: 32,
  vas: 6,
  mriStatus: "已上传",
  bmdStatus: "已完成",
  functionStatus: "已完成",
  visitSummary:
    "反复腰骶部酸胀伴晨僵，久坐及弯腰后加重，无明确下肢肌力下降。近6个月疼痛频次增加，夜间翻身不适。",
  diagnosisSummary:
    "L4/5节段退变为主，伴椎旁肌脂肪浸润和骨量下降趋势，符合中高风险肌肉驱动型退变特征。"
};

export const headlineMetrics = [
  { label: "Actual Age", value: 46, unit: "岁", tone: "neutral" },
  { label: "Lumbar Age", value: 58, unit: "岁", tone: "primary" },
  { label: "LumbAgeGap", value: 12, unit: "岁", tone: "danger", prefix: "+" },
  { label: "Risk Level", value: "中高风险", unit: "", tone: "warning" }
];

export const flowSteps = [
  { label: "MRI分析完成", done: true },
  { label: "骨密度导入完成", done: true },
  { label: "腰龄评估完成", done: true },
  { label: "风险分层完成", done: true },
  { label: "干预建议待确认", done: false }
];

export const dashboardSummary = {
  mainDegeneration: "L4/5椎间盘高度下降，Pfirrmann IV级",
  dominantFactor: "椎旁肌退变主导，脂肪浸润高于同龄男性P80",
  recommendation: "建议进入强化干预路径，并同步治疗监测模块"
};

export const clinicalTimeline = [
  {
    date: "2026-03-05",
    title: "门诊初诊",
    detail: "主诉慢性腰痛3年，ODI 32，VAS 6，申请腰椎MRI与骨密度评估。"
  },
  {
    date: "2026-03-06",
    title: "影像采集",
    detail: "完成腰椎MRI检查与功能评估，系统自动触发AI影像分析。"
  },
  {
    date: "2026-03-07",
    title: "骨密度回传",
    detail: "DXA结果导入，系统同步更新骨量状态与腰龄模型。"
  },
  {
    date: "2026-03-08",
    title: "分层评估",
    detail: "完成腰龄评估与风险分层，生成结构化辅助诊疗建议。"
  }
];

export const mriTabs = [
  {
    id: "disc",
    label: "椎间盘",
    hero: imageMap.mriProcess3,
    overlay: imageMap.mriDiscHerniation,
    quantitative: [
      { label: "Pfirrmann等级", value: "IV级" },
      { label: "责任节段", value: "L4/5" },
      { label: "椎间盘高度", value: "-21%" }
    ],
    findings: [
      "L4/5椎间盘信号减低，伴后方局灶性突出",
      "L5/S1轻度退变，当前未构成主导节段",
      "黄韧带轻度增厚，尚无重度椎管狭窄表现"
    ],
    tag: "退变主节段"
  },
  {
    id: "muscle",
    label: "椎旁肌",
    hero: imageMap.mriMuscleFat,
    overlay: imageMap.mriProcess2,
    quantitative: [
      { label: "脂肪浸润比例", value: "31%" },
      { label: "多裂肌面积", value: "11.8 cm²" },
      { label: "人群分位", value: "P82" }
    ],
    findings: [
      "双侧多裂肌脂肪浸润增高，右侧稍重",
      "腰背伸肌耐力风险升高，与慢性疼痛持续相关",
      "提示肌肉驱动型退变模式"
    ],
    tag: "肌肉驱动型"
  },
  {
    id: "vertebra",
    label: "椎体",
    hero: imageMap.mriLigamentThickness,
    overlay: imageMap.mriProcess4,
    quantitative: [
      { label: "骨量下降风险", value: "中度" },
      { label: "终板改变", value: "Modic I" },
      { label: "黄韧带厚度", value: "3.4 mm" }
    ],
    findings: [
      "L4下终板可见炎性改变趋势，需结合骨代谢管理",
      "椎体骨量下降风险提示与BMD结果一致",
      "黄韧带厚度增厚提示节段稳定性受损"
    ],
    tag: "骨量联动"
  }
] as const;

export const mriGallery = [
  { label: "原始序列", src: imageMap.mriProcess1 },
  { label: "分割流程", src: imageMap.mriProcess2 },
  { label: "责任节段", src: imageMap.mriProcess3 },
  { label: "结构勾画", src: imageMap.mriProcess4 }
];

export const bmdResult = {
  tScore: -1.9,
  zScore: -1.2,
  status: "骨量减少",
  explanation:
    "L1-L4骨密度低于同龄参考区间，尚未达骨质疏松阈值，但已构成腰龄升高的重要驱动因素。",
  linkage:
    "骨量下降与终板炎性改变、椎体负荷耐受性下降相关，模型对腰龄贡献权重为 0.24。"
};

export const lumbarAge = {
  actualAge: 46,
  lumbarAge: 58,
  gap: 12,
  risk: "中高风险",
  percentile: "高于同龄男性 87%",
  narrative:
    "系统综合椎间盘退变、椎旁肌脂肪浸润、骨密度与症状评分后，判定当前腰椎生物学年龄较实际年龄提前 12 年。"
};

export const ageDrivers = [
  { label: "椎旁肌退变", value: 36, image: imageMap.fsuMuscle, detail: "脂肪浸润 31%，位于P82" },
  { label: "椎间盘退变", value: 34, image: imageMap.fsuDisc, detail: "L4/5 Pfirrmann IV级" },
  { label: "骨密度下降", value: 24, image: imageMap.fsuBone, detail: "T-score -1.9" },
  { label: "症状负荷", value: 18, image: imageMap.fsuOverview, detail: "ODI 32 / VAS 6" }
];

export const ageDistribution = [
  { age: "40岁人群", lower: 38, median: 41, upper: 46, patient: 58 },
  { age: "45岁人群", lower: 42, median: 46, upper: 50, patient: 58 },
  { age: "50岁人群", lower: 46, median: 51, upper: 56, patient: 58 },
  { age: "55岁人群", lower: 50, median: 56, upper: 60, patient: 58 }
];

export const riskRadar = [
  { subject: "椎间盘", value: 78 },
  { subject: "肌肉退变", value: 86 },
  { subject: "骨量", value: 68 },
  { subject: "疼痛负荷", value: 72 },
  { subject: "功能受限", value: 70 },
  { subject: "依从性风险", value: 52 }
];

export const riskBadges = [
  "当前病例：中高风险",
  "主导退变类型：肌肉驱动型退变",
  "推荐管理强度：强化干预",
  "建议4周内进入再评估"
];

export const cdssBlocks = [
  {
    title: "风险摘要",
    lines: [
      "L4/5节段退变主导，腰龄提前 12 年",
      "椎旁肌脂肪浸润与骨量下降共同驱动疼痛持续",
      "当前适合启动强化康复与设备辅助治疗"
    ]
  },
  {
    title: "运动康复",
    lines: [
      "核心稳定训练，每周 5 次，每次 20 分钟",
      "腰背伸肌耐力训练，从低负荷递进",
      "结合社区康复师动作质控"
    ]
  },
  {
    title: "磁热治疗",
    lines: [
      "治疗服每日 1 次，每次 30 分钟，连续 14 天",
      "对夜间疼痛与肌痉挛进行阶段性缓解",
      "设备数据自动回传治疗监测模块"
    ]
  },
  {
    title: "电刺激",
    lines: [
      "低频电刺激隔日使用，重点覆盖腰背伸肌群",
      "建议与运动训练错峰 4 小时",
      "治疗耐受异常时提醒医生复核"
    ]
  },
  {
    title: "生活方式管理",
    lines: [
      "连续久坐每 45 分钟起身活动",
      "控制 BMI 至 25 以下，减少腰椎负荷",
      "建立睡眠与疼痛日记，作为再评估输入"
    ]
  }
];

export const monitoringSeries = {
  pain: [
    { day: "W1", score: 6.0 },
    { day: "W2", score: 5.4 },
    { day: "W3", score: 4.8 },
    { day: "W4", score: 4.2 }
  ],
  function: [
    { day: "W1", score: 32 },
    { day: "W2", score: 28 },
    { day: "W3", score: 24 },
    { day: "W4", score: 20 }
  ]
};

export const monitoringStats = [
  { label: "磁热治疗次数", value: "18/20" },
  { label: "累计治疗时长", value: "540 分钟" },
  { label: "居家依从性", value: "90%" },
  { label: "复评提醒", value: "3天后" }
];

export const deviceCards = [
  {
    title: "磁热治疗服",
    detail: "热疗与磁场协同，缓解腰背肌张力，提升夜间舒适度。",
    image: imageMap.heroHeatBoost,
    status: "运行稳定"
  },
  {
    title: "电刺激设备",
    detail: "低频脉冲用于激活腰背伸肌，改善肌肉招募与功能恢复。",
    image: imageMap.concept,
    status: "已接入"
  }
];

export const closedLoopStages = [
  {
    title: "医院端",
    subtitle: "评估与决策",
    detail: "完成MRI、骨密度、腰龄评估与风险分层，由医生确认诊疗策略。"
  },
  {
    title: "社区端",
    subtitle: "执行与质控",
    detail: "社区康复师负责训练指导、动作校正与治疗计划执行反馈。"
  },
  {
    title: "家庭端",
    subtitle: "设备治疗与随访",
    detail: "居家设备自动回传治疗数据与疼痛日记，形成持续监测闭环。"
  }
];

export const reassessmentItems = [
  "MRI与功能评估结果已同步进入再评估池",
  "若连续7天疼痛评分无改善，自动触发医生复核",
  "依从性低于80%时，社区端接收重点干预提醒"
];
