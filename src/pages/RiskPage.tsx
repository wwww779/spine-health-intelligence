import { motion } from "framer-motion";
import { PolarAngleAxis, PolarGrid, PolarRadiusAxis, Radar, RadarChart } from "recharts";
import { ActionButton, SectionCard, SectionTitle, StatusPill } from "../components/ui";
import { riskRadar as riskRadarData } from "../data/mockData";

const riskItems = [
  { label: "当前病例", value: "中高风险" },
  { label: "主导退变类型", value: "肌肉驱动型退变" },
  { label: "推荐管理强度", value: "强化干预" },
  { label: "再评估建议", value: "4周内进入再评估" }
];

const prescriptionCards = [
  {
    title: "运动康复",
    emphasis: "每周5次",
    lines: [
      "核心稳定训练，每次20分钟",
      "腰背伸肌耐力训练，从低负荷递进",
      "社区康复师随访监督"
    ]
  },
  {
    title: "磁热治疗",
    emphasis: "每日1次",
    lines: [
      "每次30分钟，连续14天",
      "用于缓解夜间疼痛与肌痉挛",
      "数据自动回传治疗监测模块"
    ]
  },
  {
    title: "低频脉冲超声",
    emphasis: "隔日使用",
    lines: [
      "低频脉冲超声用于局部物理干预",
      "建议与运动训练错峰4小时",
      "治疗反馈同步纳入居家监测与疗效评估"
    ]
  },
  {
    title: "生活方式管理",
    emphasis: "持续行为管理",
    lines: [
      "连续久坐每45分钟起身活动",
      "控制BMI至25以下，减少腰椎负荷",
      "建立睡眠与疼痛日记，作为再评估输入"
    ]
  }
];

function RiskRadarPanel() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.32, delay: 0.12 }}
      className="rounded-[24px] border border-slate-100 bg-white px-4 py-4"
    >
      <div className="text-xs uppercase tracking-[0.22em] text-primary-500">Risk Matrix</div>
      <div className="mt-1.5 text-lg font-semibold tracking-tight text-ink">风险因素雷达图</div>
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4, delay: 0.18 }}
        className="mt-2.5 flex justify-center rounded-[20px] border border-slate-100 bg-slate-50/70 px-1.5 py-2.5"
      >
        <RadarChart width={388} height={268} data={riskRadarData} cx="50%" cy="52%" outerRadius={90}>
          <PolarGrid stroke="#dbe7f3" />
          <PolarRadiusAxis axisLine={false} tick={false} domain={[0, 100]} />
          <PolarAngleAxis dataKey="subject" tick={{ fill: "#64748b", fontSize: 12 }} />
          <Radar
            name="风险评分"
            dataKey="value"
            stroke="#1567c6"
            fill="#2381e7"
            fillOpacity={0.36}
            strokeWidth={2}
            isAnimationActive
            animationDuration={700}
          />
        </RadarChart>
      </motion.div>
      <div className="border-t border-slate-100 pt-2.5 text-xs leading-5 text-slate-500">
        主导风险：肌肉退变；次要风险：椎间盘退变、骨量下降。
      </div>
    </motion.div>
  );
}

export function RiskPage({
  confirmed,
  onConfirm
}: {
  confirmed: boolean;
  onConfirm: () => void;
}) {
  return (
    <div className="space-y-5">
      <SectionCard className="p-4 lg:p-5">
        <SectionTitle
          eyebrow="Decision Workspace"
          title="风险分层与辅助诊疗建议"
          description="系统先完成当前病例风险分层，再基于结构化结果生成个体化干预建议。"
        />

        <div className="grid grid-cols-1 gap-4 min-[900px]:grid-cols-[minmax(0,1.55fr)_minmax(0,1fr)] min-[900px]:items-start">
          <div className="min-w-0">
            <div className="mb-4 flex flex-wrap gap-2">
              <StatusPill tone="warning">当前病例：中高风险</StatusPill>
              <StatusPill tone="primary">建议进入强化干预</StatusPill>
            </div>

            <div className="grid gap-3">
              {riskItems.map((item, index) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.28, delay: index * 0.05 }}
                  className="rounded-[20px] border border-slate-100 bg-slate-50/80 px-3.5 py-3"
                >
                  <div className="flex items-center gap-3">
                    <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-primary-50 text-xs font-semibold text-primary-700">
                      {index + 1}
                    </span>
                    <div className="min-w-0">
                      <div className="text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-400">
                        {item.label}
                      </div>
                      <div className="mt-0.5 text-sm font-medium text-ink">{item.value}</div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          <div className="min-w-0 self-start">
            <RiskRadarPanel />
          </div>
        </div>

        <div className="mt-5 rounded-[22px] border border-orange-100 bg-orange-50/80 p-4 text-sm leading-6 text-slate-600">
          <span className="font-medium text-orange-700">结论提示：</span>
          当前病例以肌肉驱动型退变为主要特征，暂无明确手术治疗指征，建议进入强化保守干预路径，并于4周内完成再评估。
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          <ActionButton variant={confirmed ? "secondary" : "primary"} onClick={onConfirm}>
            {confirmed ? "方案已确认" : "确认方案"}
          </ActionButton>
          <ActionButton variant="secondary">修改方案</ActionButton>
          <ActionButton variant="ghost">生成报告</ActionButton>
          <ActionButton variant="ghost">下发随访计划</ActionButton>
        </div>

        <div className="my-6 h-px bg-gradient-to-r from-transparent via-slate-200 to-transparent" />

        <div className="mb-4 flex flex-wrap gap-2">
          <StatusPill tone="primary">系统用于辅助诊疗</StatusPill>
          <StatusPill tone="warning">最终方案由医生确认</StatusPill>
        </div>

        <div className="grid gap-4 xl:grid-cols-2">
          {prescriptionCards.map((card, index) => (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: 0.12 + index * 0.06 }}
              className="rounded-[26px] border border-slate-100 bg-slate-50/80 p-5"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="text-sm font-semibold tracking-tight text-ink">{card.title}</div>
                  <div className="mt-1 text-[11px] uppercase tracking-[0.2em] text-primary-500">{card.emphasis}</div>
                </div>
                <span className="rounded-full border border-slate-200 bg-white px-2.5 py-1 text-[10px] font-medium text-slate-500">
                  个体化建议
                </span>
              </div>
              <div className="mt-3 space-y-2">
                {card.lines.map((line) => (
                  <div key={line} className="flex gap-2 text-sm leading-5 text-slate-600">
                    <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-primary-500/80" />
                    <span>{line}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </SectionCard>
    </div>
  );
}
