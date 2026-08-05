import { motion } from "framer-motion";
import { Bar, BarChart, CartesianGrid, Cell, ResponsiveContainer, XAxis, YAxis } from "recharts";
import { SectionCard, SectionTitle, StatusPill } from "../components/ui";
import { asset } from "../lib/assets";

const sourceImage = asset("/assets/images/spine/bmd-source.jpeg");
const interpretationImage = asset("/assets/images/spine/bmd-interpretation.jpeg");

const coreMetrics = [
  { label: "T-score", value: "-1.9" },
  { label: "Z-score", value: "-1.2" },
  { label: "骨量状态", value: "骨量减少" }
];

const interpretationLines = [
  "当前骨量状态为骨量减少",
  "T-score = -1.9，尚未达到骨质疏松阈值",
  "骨量下降与椎体负荷能力降低相关",
  "已同步纳入腰龄综合评估与风险分层模型"
];

const syncStates = [
  { title: "检查接入", value: "已导入原始结果", detail: "腰椎骨密度检查图已接入系统" },
  { title: "参数解析", value: "T/Z-score 已提取", detail: "完成关键指标自动识别与结构化录入" },
  { title: "骨量判读", value: "骨量判读完成", detail: "系统已完成骨量减少风险判读" },
  { title: "模型联动", value: "已同步腰龄模块", detail: "结果已进入腰龄综合评估与风险分层路径" }
];

const bmdChart = [
  { name: "T-score", value: -1.9, color: "#2381e7" },
  { name: "Z-score", value: -1.2, color: "#06b6d4" }
];

const panelVariants = {
  hidden: { opacity: 0, y: 16 },
  visible: (index: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.32, delay: index * 0.06, ease: "easeOut" }
  })
};

export function BmdPage() {
  return (
    <div className="space-y-5">
      <SectionCard>
        <SectionTitle
          eyebrow="BMD Analysis"
          title="骨密度自动解析"
          description="系统自动读取骨密度检查结果，完成骨量状态判读并同步进入腰龄综合评估。"
        />

        <div className="grid gap-3 md:grid-cols-3">
          {coreMetrics.map((item, index) => (
            <Metric key={item.label} label={item.label} value={item.value} index={index} />
          ))}
        </div>

        <div className="mt-5 grid gap-4 xl:grid-cols-[0.88fr_0.88fr_1.04fr]">
          <ImageResultCard
            eyebrow="Source Study"
            title="原始骨密度检查图"
            image={sourceImage}
            imageClassName="object-contain object-center scale-[1.08]"
            footer="系统读取腰椎骨密度原始检查结果，提取节段骨量状态并完成结构化输入。"
            index={0}
          />

          <ImageResultCard
            eyebrow="Interpretation View"
            title="骨量状态判读图"
            image={interpretationImage}
            imageClassName="object-contain object-center scale-[1.06]"
            footer="基于 T-score 与 Z-score 结果，系统完成骨量减少风险判读。"
            index={1}
          />

          <ChartCard />
        </div>
      </SectionCard>

      <div className="grid gap-5 xl:grid-cols-[0.94fr_1.06fr]">
        <motion.div custom={0} initial="hidden" animate="visible" variants={panelVariants}>
          <SectionCard>
            <SectionTitle eyebrow="Auto Interpretation" title="自动解释结果" />
            <div className="mb-3 flex flex-wrap gap-2">
              <StatusPill tone="warning">自动解释结果</StatusPill>
              <StatusPill tone="primary">已同步进入腰龄评估</StatusPill>
            </div>
            <div className="grid gap-2.5">
              {interpretationLines.map((line, index) => (
                <motion.div
                  key={line}
                  custom={index}
                  initial="hidden"
                  animate="visible"
                  variants={panelVariants}
                  className="rounded-[18px] border border-slate-100 bg-slate-50/80 p-3 text-sm leading-6 text-slate-600"
                >
                  <span className="mr-2 inline-flex h-6 w-6 items-center justify-center rounded-full bg-primary-50 text-xs font-semibold text-primary-700">
                    {index + 1}
                  </span>
                  {line}
                </motion.div>
              ))}
            </div>
          </SectionCard>
        </motion.div>

        <motion.div custom={1} initial="hidden" animate="visible" variants={panelVariants}>
          <SectionCard>
            <SectionTitle
              eyebrow="Risk Linkage"
              title="结果同步状态"
              description="骨密度检查结果已完成结构化读取，并作为腰龄评估与风险分层模型输入。"
            />
            <div className="grid gap-3 sm:grid-cols-2">
              {syncStates.map((item, index) => (
                <motion.div
                  key={item.title}
                  custom={index}
                  initial="hidden"
                  animate="visible"
                  variants={panelVariants}
                  className="rounded-[20px] border border-slate-100 bg-gradient-to-br from-slate-50 to-white p-3.5 shadow-sm"
                >
                  <div className="text-[11px] font-semibold uppercase tracking-[0.24em] text-slate-400">{item.title}</div>
                  <div className="mt-2 rounded-[14px] bg-white px-3 py-2 text-lg font-semibold tracking-tight text-ink shadow-sm">
                    {item.value}
                  </div>
                  <div className="mt-2 text-sm leading-5 text-slate-500">{item.detail}</div>
                </motion.div>
              ))}
            </div>
          </SectionCard>
        </motion.div>
      </div>
    </div>
  );
}

function Metric({
  label,
  value,
  index
}: {
  label: string;
  value: string;
  index: number;
}) {
  return (
    <motion.div
      custom={index}
      initial="hidden"
      animate="visible"
      variants={panelVariants}
      className="rounded-[20px] border border-slate-100 bg-white p-4 shadow-sm"
    >
      <div className="text-xs uppercase tracking-[0.22em] text-slate-400">{label}</div>
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.28, delay: 0.12 + index * 0.06 }}
        className="mt-2.5 text-3xl font-semibold tracking-tight text-ink"
      >
        {value}
      </motion.div>
    </motion.div>
  );
}

function ImageResultCard({
  eyebrow,
  title,
  image,
  imageClassName,
  footer,
  index
}: {
  eyebrow: string;
  title: string;
  image: string;
  imageClassName: string;
  footer: string;
  index: number;
}) {
  return (
    <motion.div custom={index} initial="hidden" animate="visible" variants={panelVariants}>
      <div className="grid h-full rounded-[24px] border border-slate-100 bg-white p-3 shadow-panel [grid-template-rows:auto_1fr_auto]">
        <div className="min-h-[40px]">
          <div className="text-xs uppercase tracking-[0.22em] text-primary-500">{eyebrow}</div>
          <div className="mt-1 text-base font-semibold tracking-tight text-ink">{title}</div>
        </div>
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.34, delay: 0.12 + index * 0.08 }}
          className="mt-2.5 overflow-hidden rounded-[20px] border border-slate-100 bg-slate-50"
        >
          <img src={image} alt={title} className={`h-[320px] w-full ${imageClassName}`} />
        </motion.div>
        <div className="mt-2.5 text-[11px] leading-5 text-slate-500">{footer}</div>
      </div>
    </motion.div>
  );
}

function ChartCard() {
  return (
    <motion.div custom={2} initial="hidden" animate="visible" variants={panelVariants}>
      <div className="grid h-full rounded-[24px] border border-slate-100 bg-white p-4 shadow-panel [grid-template-rows:auto_1fr_auto]">
        <div className="min-h-[46px]">
          <div className="text-xs uppercase tracking-[0.22em] text-primary-500">Result Summary</div>
          <div className="mt-1.5 text-base font-semibold tracking-tight text-ink">结果位置图</div>
        </div>
        <div className="mt-3 h-[290px] rounded-[20px] border border-slate-100 bg-slate-50/70 p-3">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={bmdChart} margin={{ top: 12, right: 12, left: -8, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#dbe7f3" vertical={false} />
              <XAxis dataKey="name" tickLine={false} axisLine={false} tick={{ fill: "#64748b" }} />
              <YAxis domain={[-3, 1]} tickLine={false} axisLine={false} tick={{ fill: "#64748b" }} />
              <Bar dataKey="value" radius={[16, 16, 0, 0]} animationDuration={700}>
                {bmdChart.map((entry) => (
                  <Cell key={entry.name} fill={entry.color} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
        <div className="mt-3 text-[12px] leading-5 text-slate-500">当前结果位于骨量减少区间，尚未达到骨质疏松阈值。</div>
      </div>
    </motion.div>
  );
}
