import { ActionButton, SectionCard, SectionTitle, StatusPill } from "../components/ui";
import { cdssBlocks } from "../data/mockData";

export function CdssPage({
  confirmed,
  onConfirm
}: {
  confirmed: boolean;
  onConfirm: () => void;
}) {
  return (
    <div className="space-y-6">
      <SectionCard>
        <SectionTitle
          eyebrow="AI CDSS"
          title="辅助诊疗建议"
          description="系统生成结构化AI报告，输出个体化干预建议；最终方案由医生确认后执行。"
          action={
            <div className="flex flex-wrap gap-3">
              <ActionButton variant={confirmed ? "secondary" : "primary"} onClick={onConfirm}>
                {confirmed ? "方案已确认" : "确认方案"}
              </ActionButton>
              <ActionButton variant="secondary">修改方案</ActionButton>
              <ActionButton variant="ghost">生成报告</ActionButton>
              <ActionButton variant="ghost">下发随访计划</ActionButton>
            </div>
          }
        />
        <div className="mb-5 flex flex-wrap gap-2">
          <StatusPill tone="primary">系统用于辅助诊疗</StatusPill>
          <StatusPill tone="warning">最终方案由医生确认</StatusPill>
        </div>
        <div className="grid gap-4 xl:grid-cols-2">
          {cdssBlocks.map((block) => (
            <div key={block.title} className="rounded-[26px] border border-slate-100 bg-slate-50/80 p-5">
              <div className="text-xs uppercase tracking-[0.22em] text-primary-500">{block.title}</div>
              <div className="mt-4 space-y-3">
                {block.lines.map((line) => (
                  <div key={line} className="rounded-[18px] bg-white p-4 text-sm leading-6 text-slate-600">
                    {line}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </SectionCard>
    </div>
  );
}
