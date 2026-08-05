import { motion } from "framer-motion";
import { AlertTriangle, CheckCircle2, Ruler, ScanLine } from "lucide-react";
import { SectionCard, SectionTitle, StatusPill } from "../components/ui";
import { asset } from "../lib/assets";

const radiographImage = asset("/assets/images/spine/lumbar-xray-demo-deidentified.png");

const metrics = [
  { label: "腰椎前凸角", value: "38°", note: "参考范围 40–60°", tone: "warning" as const },
  { label: "L4/5椎间隙高度", value: "8.2 mm", note: "较参考值降低 18%", tone: "warning" as const },
  { label: "椎体滑移", value: "未见", note: "Meyerding 0级", tone: "primary" as const },
  { label: "冠状位侧弯", value: "6°", note: "轻度代偿性改变", tone: "primary" as const }
];

const findings = [
  "腰椎生理前凸轻度变直，提示疼痛相关保护性姿势改变。",
  "L4/5 椎间隙轻度变窄，终板边缘可见早期骨赘形成。",
  "椎体序列连续，未见明确滑脱或压缩性骨折征象。",
  "建议与 MRI 的椎间盘退变、椎旁肌定量结果联合解读。"
];

const views = [
  { label: "正位片", detail: "冠状位序列与侧弯评估" },
  { label: "侧位片", detail: "曲度、椎间隙与滑移评估" },
  { label: "动态位", detail: "节段稳定性补充评估" }
];

export function XrayPage() {
  return (
    <div className="space-y-5">
      <SectionCard>
        <SectionTitle
          eyebrow="X-ray Assessment"
          title="X线结构评估与自动测量"
          description="导入腰椎正侧位片后，系统自动完成曲度、椎间隙、序列与滑移风险的结构化判读。"
          action={<StatusPill tone="primary">检查已导入 · 自动判读完成</StatusPill>}
        />

        <div className="grid gap-5 xl:grid-cols-[1.08fr_0.92fr]">
          <RadiographPanel />
          <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-2">
            {metrics.map((metric, index) => (
              <motion.div
                key={metric.label}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.28, delay: index * 0.06 }}
                className="rounded-[24px] border border-slate-100 bg-gradient-to-br from-slate-50 to-white p-4 shadow-sm"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">{metric.label}</div>
                  <StatusPill tone={metric.tone}>{metric.tone === "warning" ? "需关注" : "正常"}</StatusPill>
                </div>
                <div className="mt-4 text-3xl font-semibold tracking-tight text-ink">{metric.value}</div>
                <div className="mt-2 text-sm leading-5 text-slate-500">{metric.note}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </SectionCard>

      <div className="grid gap-5 xl:grid-cols-[0.95fr_1.05fr]">
        <SectionCard>
          <SectionTitle eyebrow="View Protocol" title="检查视图与质控" description="当前展示为系统演示病例的模拟评估结果。" />
          <div className="grid gap-3">
            {views.map((view, index) => (
              <div key={view.label} className="flex items-center gap-4 rounded-[20px] border border-slate-100 bg-slate-50/80 p-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-primary-50 text-primary-700"><ScanLine size={19} /></div>
                <div className="min-w-0 flex-1">
                  <div className="font-semibold text-ink">{view.label}</div>
                  <div className="mt-1 text-sm text-slate-500">{view.detail}</div>
                </div>
                {index < 2 ? <CheckCircle2 size={20} className="text-emerald-500" /> : <Ruler size={20} className="text-slate-400" />}
              </div>
            ))}
          </div>
        </SectionCard>

        <SectionCard>
          <SectionTitle eyebrow="AI Structured Report" title="自动结构化结论" />
          <div className="grid gap-3">
            {findings.map((finding, index) => (
              <motion.div
                key={finding}
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.28, delay: 0.1 + index * 0.06 }}
                className="flex gap-3 rounded-[20px] border border-slate-100 bg-slate-50/80 p-4 text-sm leading-6 text-slate-600"
              >
                {index < 2 ? <AlertTriangle size={18} className="mt-1 shrink-0 text-orange-500" /> : <CheckCircle2 size={18} className="mt-1 shrink-0 text-primary-600" />}
                <span>{finding}</span>
              </motion.div>
            ))}
          </div>
        </SectionCard>
      </div>
    </div>
  );
}

function RadiographPanel() {
  return (
    <div className="rounded-[28px] border border-slate-100 bg-slate-950 p-4 shadow-panel">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="text-xs uppercase tracking-[0.22em] text-cyan-300">Lateral Lumbar Radiograph</div>
          <div className="mt-1 text-lg font-semibold text-white">腰椎侧位片｜AI测量叠加</div>
        </div>
        <div className="flex gap-2"><StatusPill tone="neutral">L1–S1</StatusPill><StatusPill tone="warning">L4/5关注</StatusPill></div>
      </div>
      <div className="relative mt-4 h-[390px] overflow-hidden rounded-[22px] border border-white/10 bg-black">
        <img src={radiographImage} alt="经脱敏处理的腰椎正侧位X线展示图" className="h-full w-full object-contain" />
        <div className="absolute left-[12%] top-[15%] rounded-full border border-cyan-300/50 bg-slate-950/75 px-3 py-1 text-xs font-semibold text-cyan-100 backdrop-blur">正位片</div>
        <div className="absolute right-[12%] top-[15%] rounded-full border border-cyan-300/50 bg-slate-950/75 px-3 py-1 text-xs font-semibold text-cyan-100 backdrop-blur">侧位片</div>
        <div className="absolute bottom-3 left-3 rounded-lg bg-slate-950/80 px-2.5 py-1.5 text-[10px] tracking-[0.12em] text-white/65">DE-IDENTIFIED DEMO IMAGE · NOT FOR CLINICAL USE</div>
      </div>
      <div className="mt-3 text-xs leading-5 text-slate-400">展示图已移除患者与机构标识。页面中的测量指标为系统演示数据，不构成对该影像的临床解读；临床使用需由专业人员复核。</div>
    </div>
  );
}
