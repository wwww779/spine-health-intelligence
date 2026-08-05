import { motion } from "framer-motion";
import { Cell, Line, LineChart, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { ActionButton, SectionCard, SectionTitle, StatusPill } from "../components/ui";
import { monitoringSeries, monitoringStats } from "../data/mockData";
import { asset } from "../lib/assets";

const magneticThermalSuitImage = asset("/assets/images/spine/magnetic-thermal-suit.png");
const ultrasoundTherapyImage = asset("/assets/images/spine/ultrasound-therapy.png");
const microwaveStimulationDeviceImage = asset("/assets/images/spine/lxh-wb101d-device.png");

const therapyCards = [
  {
    title: "磁热治疗服",
    detail: "磁热治疗按计划执行，用于缓解局部疼痛与肌肉紧张，治疗数据同步纳入居家监测与疗效评估。",
    image: magneticThermalSuitImage,
    status: "运行稳定",
    imagePosition: "object-[center_56%]"
  },
  {
    title: "低频脉冲超声",
    detail: "低频脉冲超声按计划执行，用于缓解局部疼痛与软组织不适，治疗数据同步纳入居家监测与疗效评估。",
    image: ultrasoundTherapyImage,
    status: "已接入",
    imagePosition: "object-[center_48%]"
  },
  {
    title: "穴位微波刺激设备 LXH-WB101D",
    detail: "院内治疗设备已接入。系统可记录治疗方案、执行时间与随访反馈，并纳入闭环管理；具体使用由专业人员按适应证和规范确认。",
    image: microwaveStimulationDeviceImage,
    status: "院内接入",
    imagePosition: "object-contain"
  }
];

const adherenceData = [
  { name: "已完成", value: 90, color: "#2381e7" },
  { name: "待完成", value: 10, color: "#dbeafe" }
];

const loopStages = [
  {
    title: "医院端",
    detail: "完成 MRI、骨密度、腰龄评估与风险分层，由医生确认诊疗策略。"
  },
  {
    title: "社区端",
    detail: "负责训练指导、动作校正与治疗计划执行反馈。"
  },
  {
    title: "家庭端",
    detail: "设备自动回传治疗数据与疼痛日记，形成持续监测闭环。"
  }
];

const triggerRules = [
  "MRI与功能评估结果回传 → 自动进入再评估池",
  "疼痛连续7天无改善 → 自动触发医生复核",
  "依从性低于80% → 社区端接收重点干预提醒"
];

export function MonitoringPage({
  onReassess
}: {
  onReassess: () => void;
}) {
  return (
    <div className="space-y-4">
      <SectionCard className="p-4">
        <SectionTitle
          eyebrow="Therapy Loop"
          title="治疗监测与闭环管理"
          description="围绕当前病例持续追踪治疗执行、疗效变化与再评估触发，形成监测、反馈与闭环管理的连续工作路径。"
        />

        <div className="space-y-4">
          <div className="grid gap-3.5 xl:grid-cols-[1.05fr_0.95fr] xl:items-start">
            <div className="grid items-start gap-4 md:grid-cols-2 xl:grid-cols-3">
              {therapyCards.map((item, index) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.06 }}
                  className="grid self-start overflow-hidden rounded-[22px] border border-slate-100 bg-white [grid-template-rows:250px_auto]"
                >
                  <div className="overflow-hidden rounded-none border-0 bg-slate-100">
                    <img src={item.image} alt={item.title} className={`h-full w-full object-cover ${item.imagePosition}`} />
                  </div>
                  <div className="p-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <div className="text-[15px] font-semibold tracking-tight text-ink">{item.title}</div>
                      <StatusPill tone="primary">{item.status}</StatusPill>
                    </div>
                    <div className="mt-0 text-sm leading-5 text-slate-600">{item.detail}</div>
                  </div>
                </motion.div>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.32, delay: 0.08 }}
              className="self-start rounded-[22px] border border-slate-100 bg-slate-50/70 p-3"
            >
              <div className="text-xs uppercase tracking-[0.22em] text-primary-500">Execution Status</div>
              <div className="mt-1 text-lg font-semibold tracking-tight text-ink">治疗执行与依从性监测</div>

              <div className="mt-2.5 grid gap-2 sm:grid-cols-2">
                {monitoringStats.map((item) => (
                  <div key={item.label} className="rounded-[15px] border border-slate-100 bg-white px-2.5 py-2 shadow-sm">
                    <div className="text-[11px] uppercase tracking-[0.22em] text-slate-400">{item.label}</div>
                    <div className="mt-0.5 text-[20px] font-semibold tracking-tight text-ink">{item.value}</div>
                  </div>
                ))}
              </div>

              <div className="mt-2.5 rounded-[15px] border border-slate-100 bg-white px-2.5 py-2">
                <div className="text-xs uppercase tracking-[0.2em] text-slate-400">Adherence</div>
                <div className="mt-1.5 flex items-center gap-2.5">
                  <div className="h-[102px] w-[102px] shrink-0">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie data={adherenceData} innerRadius={26} outerRadius={40} dataKey="value" stroke="none">
                          {adherenceData.map((entry) => (
                            <Cell key={entry.name} fill={entry.color} />
                          ))}
                        </Pie>
                      </PieChart>
                    </ResponsiveContainer>
                  </div>
                  <div className="space-y-1 text-sm leading-5 text-slate-600">
                    <div className="font-medium text-ink">居家依从性维持在高水平</div>
                    <div>治疗数据已连续回传，可继续进入趋势观察与再评估准备</div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          <div className="grid gap-3.5 xl:grid-cols-2 xl:items-start">
            <TrendPanel
              eyebrow="Pain Trend"
              title="VAS 疼痛评分趋势"
              note="分数下降提示疼痛缓解"
              data={monitoringSeries.pain}
              stroke="#f97316"
            />
            <TrendPanel
              eyebrow="Function Trend"
              title="ODI 功能障碍评分趋势"
              note="分数下降提示功能障碍减轻"
              data={monitoringSeries.function}
              stroke="#2381e7"
            />
          </div>

          <div className="grid gap-3.5 xl:grid-cols-[1.18fr_0.82fr] xl:items-start">
            <div className="rounded-[22px] border border-slate-100 bg-slate-50/70 p-2.5">
              <div className="text-xs uppercase tracking-[0.22em] text-primary-500">Closed-loop Care</div>
              <div className="mt-1 text-lg font-semibold tracking-tight text-ink">闭环管理摘要</div>
              <div className="mt-2.5 grid gap-2 md:grid-cols-3">
                {loopStages.map((item, index) => (
                  <motion.div
                    key={item.title}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.28, delay: 0.08 + index * 0.05 }}
                    className="rounded-[15px] border border-slate-100 bg-white px-2.5 py-1.5"
                  >
                    <div className="text-sm font-semibold tracking-tight text-ink">{item.title}</div>
                    <div className="mt-0.5 text-sm leading-5 text-slate-600">{item.detail}</div>
                  </motion.div>
                ))}
              </div>
            </div>

            <div className="rounded-[22px] border border-slate-100 bg-white p-3">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="text-xs uppercase tracking-[0.22em] text-primary-500">Reassessment Trigger</div>
                  <div className="mt-1 text-lg font-semibold tracking-tight text-ink">再评估触发规则</div>
                </div>
                <div className="pt-0.5">
                  <ActionButton onClick={onReassess}>重新评估</ActionButton>
                </div>
              </div>
              <div className="mt-2 flex flex-wrap gap-1.5">
                <StatusPill tone="primary">评估</StatusPill>
                <StatusPill tone="primary">干预</StatusPill>
                <StatusPill tone="primary">监测</StatusPill>
                <StatusPill tone="warning">再评估</StatusPill>
              </div>
              <div className="mt-2 space-y-1.5">
                {triggerRules.map((rule, index) => (
                  <motion.div
                    key={rule}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.28, delay: 0.1 + index * 0.05 }}
                    className="rounded-[14px] border border-slate-100 bg-slate-50/80 px-3 py-1.5 text-sm leading-5 text-slate-600"
                  >
                    {rule}
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </SectionCard>
    </div>
  );
}

function TrendPanel({
  eyebrow,
  title,
  note,
  data,
  stroke
}: {
  eyebrow: string;
  title: string;
  note?: string;
  data: { day: string; score: number }[];
  stroke: string;
}) {
  return (
    <SectionCard className="p-3.5">
      <SectionTitle eyebrow={eyebrow} title={title} />
      {note ? <div className="-mt-2 mb-2 text-sm text-slate-500">{note}</div> : null}
      <div className="h-[170px]">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data}>
            <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fill: "#64748b" }} />
            <YAxis axisLine={false} tickLine={false} tick={{ fill: "#64748b" }} />
            <Tooltip />
            <Line type="monotone" dataKey="score" stroke={stroke} strokeWidth={3} dot={{ r: 4 }} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </SectionCard>
  );
}
