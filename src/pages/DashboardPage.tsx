import { MetricCard, ProgressRail, SectionCard, SectionTitle, StatusPill } from "../components/ui";
import { asset } from "../lib/assets";

const heroImage = asset("/assets/images/spine/hero_main.png");
const dashboardOverviewImage = asset("/assets/images/spine/dashboard-overview-2.png");

const metrics: {
  label: string;
  value: number | string;
  unit: string;
  tone: "neutral" | "primary" | "danger" | "warning";
  prefix?: string;
}[] = [
  { label: "Actual Age", value: 46, unit: "岁", tone: "neutral" },
  { label: "Lumbar Age", value: 58, unit: "岁", tone: "primary" },
  { label: "LumbAgeGap", value: 12, unit: "岁", tone: "danger", prefix: "+" },
  { label: "Risk Level", value: "中高风险", unit: "", tone: "warning" }
];

const flowSteps = [
  { label: "MRI分析完成", done: true },
  { label: "骨密度导入完成", done: true },
  { label: "腰龄评估完成", done: true },
  { label: "风险分层完成", done: true },
  { label: "干预建议待确认", done: false }
];

export function DashboardPage() {
  return (
    <div className="space-y-6">
      <SectionCard className="overflow-hidden p-0">
        <div className="grid gap-0 lg:grid-cols-[1.2fr_0.9fr]">
          <div className="relative overflow-hidden bg-gradient-to-br from-primary-700 via-primary-600 to-cyan-600 p-8 text-white">
            <div className="relative z-10 max-w-xl">
              <div className="inline-flex rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-medium tracking-[0.2em] text-white/80">
                LUMBAR AGE WORKSPACE
              </div>
              <h1 className="mt-5 max-w-lg text-4xl font-semibold tracking-tight">腰龄驱动的脊柱健康综合评估</h1>
              <p className="mt-4 text-sm leading-7 text-white/78">
                系统整合 MRI、骨密度与功能评估结果，完成当前病例腰龄计算与风险识别。
              </p>
              <div className="mt-8 grid max-w-lg gap-3 sm:grid-cols-3">
                <div className="rounded-2xl bg-white/10 p-4 backdrop-blur">
                  <div className="text-xs uppercase tracking-[0.2em] text-white/70">Case</div>
                  <div className="mt-2 font-semibold">SP-2024-04621</div>
                </div>
                <div className="rounded-2xl bg-white/10 p-4 backdrop-blur">
                  <div className="text-xs uppercase tracking-[0.2em] text-white/70">Primary Level</div>
                  <div className="mt-2 font-semibold">L4/5</div>
                </div>
                <div className="rounded-2xl bg-white/10 p-4 backdrop-blur">
                  <div className="text-xs uppercase tracking-[0.2em] text-white/70">Next Action</div>
                  <div className="mt-2 font-semibold">医生确认方案</div>
                </div>
              </div>
            </div>
            <img
              src={heroImage}
              alt="spine hero"
              className="absolute inset-y-0 right-0 h-full w-full object-cover opacity-35 mix-blend-screen"
            />
          </div>
          <div className="grid gap-4 bg-white/86 p-6">
            <div className="grid gap-4 sm:grid-cols-2">
              {metrics.map((item) => (
                <MetricCard
                  key={item.label}
                  label={item.label}
                  value={item.value}
                  unit={item.unit}
                  prefix={item.prefix}
                  tone={item.tone}
                />
              ))}
            </div>
          </div>
        </div>
      </SectionCard>

      <SectionCard>
        <SectionTitle
          eyebrow="Pathway Status"
          title="流程进度与当前结论"
          description="系统已完成当前病例的核心评估流程，可继续进入方案确认与治疗监测。"
        />
        <ProgressRail steps={flowSteps} />
        <div className="mt-6 grid gap-4 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="rounded-[24px] border border-slate-100 bg-slate-50/80 p-5">
            <div className="flex flex-wrap gap-2">
              <StatusPill tone="primary">当前病例已完成风险分层</StatusPill>
              <StatusPill tone="warning">推荐进入强化干预</StatusPill>
            </div>
            <div className="mt-5">
              <div className="text-lg font-semibold tracking-tight text-ink">当前结论摘要</div>
              <div className="mt-4 grid gap-4">
                <div>
                  <div className="text-xs uppercase tracking-[0.2em] text-slate-400">主要异常部位</div>
                  <div className="mt-2 text-lg font-semibold text-ink">L4/5 椎间盘高度下降，Pfirrmann IV级</div>
                </div>
                <div>
                  <div className="text-xs uppercase tracking-[0.2em] text-slate-400">主导因素</div>
                  <div className="mt-2 text-lg font-semibold text-ink">椎旁肌退变主导，脂肪浸润高于同龄男性 P80</div>
                </div>
                <div>
                  <div className="text-xs uppercase tracking-[0.2em] text-slate-400">系统建议</div>
                  <div className="mt-2 text-lg font-semibold text-ink">建议进入强化干预路径，并同步治疗监测模块</div>
                </div>
              </div>
            </div>
          </div>

          <div className="self-start overflow-hidden rounded-[24px] border border-slate-100 bg-white shadow-panel">
            <div className="border-b border-slate-100 px-5 pb-2 pt-4">
              <div className="text-xs uppercase tracking-[0.2em] text-slate-400">Assessment Pathway</div>
              <div className="mt-1.5 text-xl font-semibold tracking-tight text-ink">多模态评估路径</div>
            </div>
            <div className="px-3 pb-3 pt-2.5">
              <div className="overflow-hidden rounded-[20px] border border-primary-100/80 bg-gradient-to-br from-slate-50 via-primary-50/45 to-cyan-50/35 shadow-inner ring-1 ring-inset ring-white/70">
                <div className="h-[208px] overflow-hidden">
                  <img
                    src={dashboardOverviewImage}
                    alt="多模态评估路径"
                    className="h-full w-[109%] max-w-none object-cover [object-position:54%_50%]"
                  />
                </div>
              </div>
              <div className="mt-4 px-1 text-[11px] leading-5 text-slate-400">
                系统整合 MRI、骨密度与功能评估结果，形成腰龄计算与风险分层的统一输入路径。
              </div>
            </div>
          </div>
        </div>
      </SectionCard>
    </div>
  );
}
