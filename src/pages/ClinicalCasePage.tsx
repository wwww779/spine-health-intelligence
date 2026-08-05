import { SectionCard, SectionTitle, StatusPill } from "../components/ui";
import { asset } from "../lib/assets";

const clinicalOverviewImage = asset("/assets/images/spine/clinical-fsu-overview.png");

const caseFacts = [
  { label: "病例编号", value: "SP-2024-04621" },
  { label: "姓名 / 性别", value: "张某 / 男" },
  { label: "年龄", value: "46岁" },
  { label: "主诉", value: "慢性腰痛3年" },
  { label: "职业", value: "久坐办公" },
  { label: "BMI", value: "27.3" },
  { label: "ODI", value: "32" },
  { label: "VAS", value: "6" },
  { label: "功能评估", value: "已完成" }
];

const timeline = [
  {
    date: "2026-03-05",
    title: "门诊初诊",
    detail: "主诉慢性腰痛 3 年，完成症状量表录入，开立腰椎 MRI 与骨密度检查。"
  },
  {
    date: "2026-03-06",
    title: "影像采集",
    detail: "完成腰椎 MRI 扫描与功能评估，系统自动进入影像识别与量化流程。"
  },
  {
    date: "2026-03-07",
    title: "骨密度回传",
    detail: "DXA 结果导入系统，自动生成骨量状态解释并联动腰龄模型。"
  },
  {
    date: "2026-03-08",
    title: "分层评估",
    detail: "完成腰龄评估与风险分层，生成结构化辅助诊疗建议。"
  }
];

const summaryLines = [
  { label: "责任节段", value: "L4/5" },
  { label: "主要表现", value: "椎间盘高度下降、后方局灶性突出" },
  { label: "合并表现", value: "椎旁肌脂肪浸润增多、骨量减少" },
  { label: "综合提示", value: "符合中高风险退变型脊柱健康状态" }
];

export function ClinicalCasePage() {
  return (
    <div className="grid gap-6 xl:grid-cols-[1.15fr_0.85fr]">
      <SectionCard>
        <SectionTitle
          eyebrow="Clinical Case"
          title="病例总览"
          description="整合当前病例基本信息、症状负荷、评估状态与结构摘要。"
        />
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {caseFacts.map((item) => (
            <Info key={item.label} label={item.label} value={item.value} />
          ))}
        </div>

        <div className="mt-6 rounded-[24px] border border-slate-100 bg-slate-50/80 p-5">
          <div className="flex flex-wrap gap-2">
            <StatusPill tone="warning">当前风险结论：中高风险</StatusPill>
            <StatusPill tone="primary">腰龄结果：58岁</StatusPill>
          </div>
          <p className="mt-4 text-sm leading-7 text-slate-600">
            反复腰骶部酸胀伴晨僵，久坐及弯腰后加重，无明确下肢肌力下降。近 6 个月疼痛频次增加，夜间翻身不适。
          </p>
          <p className="mt-3 text-sm leading-7 text-slate-600">
            系统识别当前病例以 L4/5 节段退变为主，伴椎旁肌脂肪浸润和骨量下降趋势，符合肌肉驱动型退变特征。
          </p>
        </div>

        <div className="mt-6 space-y-4">
          {timeline.map((item) => (
            <div key={item.date} className="flex gap-4 rounded-[22px] border border-slate-100 bg-white p-4">
              <div className="w-24 shrink-0 text-sm font-medium text-primary-700">{item.date}</div>
              <div>
                <div className="text-base font-semibold text-ink">{item.title}</div>
                <div className="mt-1 text-sm leading-6 text-slate-500">{item.detail}</div>
              </div>
            </div>
          ))}
        </div>
      </SectionCard>

      <div className="space-y-6">
        <SectionCard>
          <SectionTitle
            eyebrow="FSU Overview"
            title="脊柱功能单元退变概览"
            description="当前病例主要累及椎间盘、椎旁肌与椎体骨结构，用于辅助理解当前病例的 FSU 综合退变表现。"
          />
          <div className="flex h-[420px] items-center justify-center overflow-hidden rounded-[24px] bg-slate-50">
            <img
              src={clinicalOverviewImage}
              alt="脊柱功能单元退变概览"
              className="h-full w-full object-cover object-center"
            />
          </div>
        </SectionCard>

        <SectionCard>
          <SectionTitle eyebrow="Clinical Summary" title="当前摘要" />
          <div className="grid gap-4">
            {summaryLines.map((item) => (
              <div key={item.label} className="rounded-[20px] border border-slate-100 bg-slate-50/80 p-4">
                <div className="text-xs uppercase tracking-[0.2em] text-slate-400">{item.label}</div>
                <div className="mt-2 text-base font-semibold text-ink">{item.value}</div>
              </div>
            ))}
          </div>
        </SectionCard>
      </div>
    </div>
  );
}

function Info({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-[22px] border border-slate-100 bg-white p-4">
      <div className="text-xs uppercase tracking-[0.22em] text-slate-400">{label}</div>
      <div className="mt-3 text-lg font-semibold tracking-tight text-ink">{value}</div>
    </div>
  );
}
