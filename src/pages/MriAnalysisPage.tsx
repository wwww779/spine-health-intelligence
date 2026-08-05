import { motion } from "framer-motion";
import { useState } from "react";
import { SectionCard, SectionTitle, StatusPill } from "../components/ui";
import { asset } from "../lib/assets";

type MriTab = "disc" | "muscle" | "vertebra";

const primaryImage = asset("/assets/images/spine/mri-process-3.png");
const overlayImage = asset("/assets/images/spine/mri-muscle-fat.png");

const workflowSteps = [
  {
    id: "raw",
    label: "原始序列",
    src: asset("/assets/images/spine/mri-process-1.png"),
    note: "导入腰椎 MRI 原始序列"
  },
  {
    id: "segmentation",
    label: "分割流程",
    src: asset("/assets/images/spine/mri-process-2.png"),
    note: "自动完成结构分割与区域识别"
  },
  {
    id: "level",
    label: "结构勾画",
    src: asset("/assets/images/spine/mri-disc-herniation.jpg"),
    note: "定位责任节段与异常突出位置"
  },
  {
    id: "heatmap",
    label: "结构热图",
    src: asset("/assets/images/spine/mri-process-4.png"),
    note: "输出结构关注区域与异常热区"
  }
] as const;

const quantitativeItems = [
  { label: "Pfirrmann等级", value: "IV级" },
  { label: "责任节段", value: "L4/5" },
  { label: "椎间盘高度变化", value: "-21%" },
  { label: "椎旁肌脂肪浸润", value: "31%" }
];

const findings = [
  "L4/5椎间盘信号减低，Pfirrmann IV级",
  "L4/5后方局灶性突出，后方硬膜囊受压",
  "双侧椎旁肌脂肪浸润增多，提示肌肉质量下降",
  "建议进入腰龄综合评估与风险分层"
];

export function MriAnalysisPage(_props: {
  activeTab: MriTab;
  onTabChange: (tab: MriTab) => void;
}) {
  const [activeStep, setActiveStep] = useState<(typeof workflowSteps)[number]["id"]>("raw");

  return (
    <div className="space-y-6">
      <SectionCard>
        <SectionTitle
          eyebrow="MRI Workstation"
          title="MRI智能识别与结构化分析"
          description="系统自动完成责任节段、椎间盘及椎旁肌识别，生成定量指标与结构化影像结论。"
        />

        <div className="grid gap-5 xl:grid-cols-[1.05fr_0.78fr_0.9fr]">
          <div className="space-y-4 xl:col-span-2">
            <div className="grid gap-4 xl:grid-cols-[1.08fr_0.72fr]">
              <MainImageCard
                eyebrow="Primary View"
                title="原始影像｜AI标注责任节段"
                pills={["原始影像", "责任节段", "L4/5"]}
                image={primaryImage}
                imageClassName="object-contain"
                panelTone="bg-slate-900"
                footer="系统定位 L4/5 为当前病例主要异常节段，框选区域用于提示责任节段位置。"
              />

              <MainImageCard
                eyebrow="AI Overlay"
                title="AI Overlay｜椎旁肌自动分割"
                pills={["AI Overlay", "椎旁肌结构分割"]}
                image={overlayImage}
                imageClassName="object-contain"
                panelTone="bg-slate-900"
                footer="系统自动完成椎旁肌轮廓勾画与脂肪浸润识别，输出用于结构化分析的 AI overlay 结果。"
              />
            </div>

            <div className="rounded-[28px] border border-slate-100 bg-slate-50/80 p-5">
              <div className="flex items-end justify-between gap-3">
                <div>
                  <div className="text-xs uppercase tracking-[0.22em] text-primary-500">Analysis Workflow</div>
                  <div className="mt-2 text-lg font-semibold tracking-tight text-ink">分析流程缩略区</div>
                </div>
                <div className="text-sm text-slate-500">
                  {workflowSteps.find((step) => step.id === activeStep)?.note}
                </div>
              </div>

              <div className="mt-4 grid gap-3 md:grid-cols-4">
                {workflowSteps.map((step, index) => {
                  const active = step.id === activeStep;
                  return (
                    <motion.button
                      key={step.id}
                      whileHover={{ y: -3 }}
                      transition={{ type: "spring", stiffness: 280, damping: 22 }}
                      onMouseEnter={() => setActiveStep(step.id)}
                      onClick={() => setActiveStep(step.id)}
                      className={`overflow-hidden rounded-[22px] border text-left transition ${
                        active
                          ? "border-primary-200 bg-white shadow-panel"
                          : "border-slate-100 bg-white/80 hover:border-primary-100"
                      }`}
                    >
                      <div className="flex items-center justify-between border-b border-slate-100 px-3 py-2">
                        <div className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">
                          Step {index + 1}
                        </div>
                        <StatusPill tone={active ? "primary" : "neutral"}>{step.label}</StatusPill>
                      </div>
                      <div className="bg-slate-100 p-2">
                        <div className="overflow-hidden rounded-[16px] border border-slate-100 bg-slate-950">
                          <img src={step.src} alt={step.label} className="h-24 w-full object-cover object-center" />
                        </div>
                      </div>
                    </motion.button>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="grid gap-4 self-start">
            <div className="rounded-[28px] border border-slate-100 bg-slate-50/85 p-5">
              <div className="text-xs uppercase tracking-[0.22em] text-primary-500">Quantitative Analysis</div>
              <div className="mt-4 grid gap-3">
                {quantitativeItems.map((item) => (
                  <div key={item.label} className="rounded-[20px] border border-white bg-white p-4 shadow-sm">
                    <div className="text-xs uppercase tracking-[0.2em] text-slate-400">{item.label}</div>
                    <div className="mt-2 text-[30px] font-semibold tracking-tight text-ink">{item.value}</div>
                  </div>
                ))}
              </div>
              <div className="mt-4 text-xs tracking-[0.18em] text-slate-400">分析状态：已完成</div>
            </div>

            <div className="rounded-[28px] border border-slate-100 bg-white p-5">
              <div className="text-xs uppercase tracking-[0.22em] text-primary-500">Structured Findings</div>
              <div className="mt-4 space-y-3">
                {findings.map((item, index) => (
                  <div
                    key={item}
                    className="rounded-[20px] border border-slate-100 bg-slate-50/80 p-4 text-sm leading-6 text-slate-600"
                  >
                    <span className="mr-2 inline-flex h-6 w-6 items-center justify-center rounded-full bg-primary-50 text-xs font-semibold text-primary-700">
                      {index + 1}
                    </span>
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </SectionCard>
    </div>
  );
}

function MainImageCard({
  eyebrow,
  title,
  pills,
  image,
  imageClassName,
  panelTone,
  footer
}: {
  eyebrow: string;
  title: string;
  pills: string[];
  image: string;
  imageClassName: string;
  panelTone: string;
  footer: string;
}) {
  return (
    <div className="grid rounded-[28px] border border-slate-100 bg-white p-4 shadow-panel [grid-template-rows:auto_auto_1fr_auto]">
      <div className="flex min-h-[52px] items-start justify-between gap-4">
        <div>
          <div className="text-xs uppercase tracking-[0.22em] text-primary-500">{eyebrow}</div>
          <div className="mt-2 text-lg font-semibold tracking-tight text-ink">{title}</div>
        </div>
      </div>

      <div className="mt-4 flex min-h-[32px] flex-wrap gap-2">
        {pills.map((pill, index) => (
          <StatusPill key={pill} tone={index === pills.length - 1 ? "warning" : "neutral"}>
            {pill}
          </StatusPill>
        ))}
      </div>

      <div className={`mt-4 overflow-hidden rounded-[24px] border border-slate-100 ${panelTone}`}>
        <motion.img
          src={image}
          alt={title}
          className={`h-[420px] w-full ${imageClassName}`}
          initial={{ opacity: 0.3, scale: 1.02 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.35 }}
        />
      </div>

      <div className="mt-4 min-h-[96px] rounded-[20px] border border-slate-100 bg-slate-50/80 p-4 text-sm leading-6 text-slate-600">
        {footer}
      </div>
    </div>
  );
}
