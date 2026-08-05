import { Area, AreaChart, CartesianGrid, ReferenceLine, ResponsiveContainer, XAxis, YAxis } from "recharts";
import { ImageFrame, MetricCard, SectionCard, SectionTitle, StatusPill } from "../components/ui";
import { asset } from "../lib/assets";

const ageDistribution = [
  { age: "40岁人群", lower: 38, median: 41, upper: 46 },
  { age: "45岁人群", lower: 42, median: 46, upper: 50 },
  { age: "50岁人群", lower: 46, median: 51, upper: 56 },
  { age: "55岁人群", lower: 50, median: 56, upper: 60 }
];

const driverCards = [
  {
    label: "椎旁肌退变",
    value: 36,
    detail: "脂肪浸润 31%，位于P82",
    image: asset("/assets/images/spine/fsu_muscle.png")
  },
  {
    label: "椎间盘退变",
    value: 34,
    detail: "L4/5 Pfirrmann IV级",
    image: asset("/assets/images/spine/fsu_disc.png")
  },
  {
    label: "骨密度下降",
    value: 24,
    detail: "T-score -1.9",
    image: asset("/assets/images/spine/fsu_bone.png")
  }
];

const explanationLines = [
  "当前腰龄为 58岁",
  "较实际年龄提前 12年",
  "已接近 55岁以上人群上界",
  "当前主要由椎旁肌退变、椎间盘退变及骨密度下降共同驱动"
];

const resultSummary = [
  { label: "人群对照", value: "已接近55岁以上人群上界" },
  { label: "年龄偏移", value: "腰龄较实际年龄提前12年" },
  { label: "系统建议", value: "建议进入风险分层与干预建议模块" }
];

export function LumbarAgePage() {
  return (
    <div className="space-y-5">
      <SectionCard className="overflow-hidden p-0">
        <div className="grid lg:grid-cols-[1.18fr_0.82fr]">
          <div className="bg-white p-6 lg:p-7">
            <SectionTitle
              eyebrow="Core Result"
              title="Lumbar Age 腰龄评估"
              description="以脊柱生物学退变程度量化腰椎真实状态，输出可解释的核心结果与驱动因素。"
            />

            <div className="grid gap-4 md:grid-cols-3">
              <MetricCard label="Actual Age" value={46} unit="岁" tone="neutral" detail="实际年龄" />
              <MetricCard label="Lumbar Age" value={58} unit="岁" tone="primary" detail="核心结果" />
              <MetricCard label="LumbAgeGap" value={12} prefix="+" unit="岁" tone="danger" detail="提前年数" />
            </div>

            <div className="mt-5 rounded-[22px] border border-primary-100 bg-primary-50/80 p-4">
              <div className="mb-3 flex flex-wrap gap-2">
                <StatusPill tone="warning">中高风险</StatusPill>
                <StatusPill tone="primary">高于同龄男性 87%</StatusPill>
              </div>
              <div className="text-xs font-semibold uppercase tracking-[0.24em] text-primary-500">系统自动解释</div>
              <div className="mt-3 grid gap-2">
                {explanationLines.map((line, index) => (
                  <div
                    key={line}
                    className="rounded-[14px] bg-white/78 px-3.5 py-2 text-sm leading-5 text-slate-600 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.7)]"
                  >
                    <span className="mr-2 inline-flex h-5 w-5 items-center justify-center rounded-full bg-primary-50 text-[11px] font-semibold text-primary-700">
                      {index + 1}
                    </span>
                    {line}
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="grid gap-3 self-start p-3 lg:p-4">
            <div className="overflow-hidden rounded-[26px] border border-primary-500/10 bg-gradient-to-br from-primary-700 via-primary-600 to-cyan-600 p-5 text-white shadow-panel">
              <div className="text-xs uppercase tracking-[0.22em] text-white/70">Interpretation View</div>
              <div className="mt-1 text-lg font-semibold tracking-tight">腰龄结果位置图</div>
              <div className="mt-3 h-[136px] overflow-hidden rounded-[18px] bg-white/6">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={ageDistribution} margin={{ top: 8, right: 8, left: -18, bottom: 0 }}>
                    <defs>
                      <linearGradient id="ageBand" x1="0" x2="0" y1="0" y2="1">
                        <stop offset="0%" stopColor="#bfdbfe" stopOpacity={0.8} />
                        <stop offset="100%" stopColor="#22d3ee" stopOpacity={0.1} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.15)" vertical={false} />
                    <XAxis dataKey="age" tick={{ fill: "rgba(255,255,255,0.72)", fontSize: 11 }} tickLine={false} axisLine={false} />
                    <YAxis tick={{ fill: "rgba(255,255,255,0.72)", fontSize: 11 }} tickLine={false} axisLine={false} />
                    <Area type="monotone" dataKey="upper" stroke="#bfdbfe" fill="url(#ageBand)" />
                    <Area type="monotone" dataKey="lower" stroke="#7dd3fc" fillOpacity={0} />
                    <Area type="monotone" dataKey="median" stroke="#f8fafc" fillOpacity={0} />
                    <ReferenceLine y={58} stroke="#fb923c" strokeWidth={2} strokeDasharray="7 5" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
              <div className="mt-3 border-t border-white/12 pt-3 text-sm leading-5 text-white/82">
                当前结果已接近 55岁以上人群上界，用于辅助解释当前腰龄升高程度。
              </div>
            </div>

            <div className="rounded-[22px] border border-slate-100 bg-white/92 p-4 shadow-panel">
              <div className="text-xs font-semibold uppercase tracking-[0.22em] text-primary-500">结果说明</div>
              <div className="mt-3 grid gap-2.5">
                {resultSummary.map((item) => (
                  <div key={item.label} className="grid gap-1 border-b border-slate-100 pb-2 last:border-b-0 last:pb-0">
                    <div className="text-[11px] font-semibold uppercase tracking-[0.2em] text-slate-400">{item.label}</div>
                    <div className="text-sm leading-5 text-slate-600">{item.value}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </SectionCard>

      <SectionCard>
        <SectionTitle
          eyebrow="Core Drivers"
          title="关键驱动因素"
          description="页面聚焦三大核心结构性驱动因素，用于解释当前腰龄为何较实际年龄提前。"
        />
        <div className="grid gap-4 xl:grid-cols-3">
          {driverCards.map((item) => (
            <div key={item.label} className="overflow-hidden rounded-[22px] border border-slate-100 bg-white">
              <ImageFrame src={item.image} alt={item.label} className="h-36 rounded-none border-0" />
              <div className="p-3.5">
                <div className="text-xs uppercase tracking-[0.22em] text-slate-400">{item.label}</div>
                <div className="mt-1.5 flex items-end gap-2">
                  <div className="text-3xl font-semibold tracking-tight text-ink">{item.value}</div>
                  <div className="pb-1 text-sm text-slate-400">权重</div>
                </div>
                <div className="mt-1.5 text-sm leading-5 text-slate-500">{item.detail}</div>
              </div>
            </div>
          ))}
        </div>
      </SectionCard>
    </div>
  );
}
