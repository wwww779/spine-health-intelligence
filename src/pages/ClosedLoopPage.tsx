import { motion } from "framer-motion";
import { ActionButton, SectionCard, SectionTitle, StatusPill } from "../components/ui";
import { closedLoopStages, reassessmentItems } from "../data/mockData";

export function ClosedLoopPage({
  onReassess
}: {
  onReassess: () => void;
}) {
  return (
    <div className="space-y-6">
      <SectionCard>
        <SectionTitle eyebrow="Closed-loop Care" title="医院-社区-家庭闭环管理" description="从评估、干预、监测到再评估形成连续路径，让脊柱健康管理真正进入长期可追踪状态。" action={<ActionButton onClick={onReassess}>重新评估</ActionButton>} />
        <div className="grid gap-5 xl:grid-cols-3">
          {closedLoopStages.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.08 }}
              className="relative rounded-[28px] border border-slate-100 bg-gradient-to-br from-white to-slate-50/80 p-6"
            >
              <div className="text-xs uppercase tracking-[0.22em] text-primary-500">{item.subtitle}</div>
              <div className="mt-3 text-2xl font-semibold tracking-tight text-ink">{item.title}</div>
              <div className="mt-3 text-sm leading-7 text-slate-600">{item.detail}</div>
              {index < closedLoopStages.length - 1 ? (
                <div className="pointer-events-none absolute -right-3 top-1/2 hidden h-px w-6 bg-gradient-to-r from-primary-300 to-cyan-400 xl:block" />
              ) : null}
            </motion.div>
          ))}
        </div>
      </SectionCard>

      <SectionCard>
        <SectionTitle eyebrow="Loop Status" title="再评估触发规则" />
        <div className="mb-5 flex flex-wrap gap-2">
          <StatusPill tone="primary">评估</StatusPill>
          <StatusPill tone="primary">干预</StatusPill>
          <StatusPill tone="primary">监测</StatusPill>
          <StatusPill tone="warning">再评估</StatusPill>
        </div>
        <div className="grid gap-4">
          {reassessmentItems.map((item) => (
            <div key={item} className="rounded-[22px] border border-slate-100 bg-slate-50/80 p-4 text-sm leading-6 text-slate-600">
              {item}
            </div>
          ))}
        </div>
      </SectionCard>
    </div>
  );
}
