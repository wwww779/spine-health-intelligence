import { BrainCircuit, ClipboardList, Home, Layers3, Radar, ScanLine, ScanSearch, Wifi } from "lucide-react";
import clsx from "clsx";
import { ReactNode } from "react";
import { caseProfile } from "../data/mockData";
import { StatusPill } from "./ui";

export type PageId =
  | "dashboard"
  | "clinical"
  | "xray"
  | "mri"
  | "bmd"
  | "lumbar-age"
  | "risk"
  | "monitoring";

export const navItems = [
  { id: "dashboard", label: "总控台", icon: Home },
  { id: "clinical", label: "病例总览", icon: ClipboardList },
  { id: "xray", label: "X线评估", icon: ScanLine },
  { id: "mri", label: "MRI分析", icon: ScanSearch },
  { id: "bmd", label: "骨密度分析", icon: Layers3 },
  { id: "lumbar-age", label: "腰龄评估", icon: BrainCircuit },
  { id: "risk", label: "风险分层与辅助诊疗", icon: Radar },
  { id: "monitoring", label: "治疗监测与闭环管理", icon: Wifi }
] as const satisfies { id: PageId; label: string; icon: typeof Home }[];

export function AppShell({
  activePage,
  setActivePage,
  children
}: {
  activePage: PageId;
  setActivePage: (page: PageId) => void;
  children: ReactNode;
}) {
  return (
    <div className="min-h-screen px-4 py-4 text-ink lg:px-6">
      <div className="app-grid min-h-[calc(100vh-2rem)] rounded-[36px] border border-white/70 shadow-soft">
        <div className="flex min-h-[calc(100vh-2rem)] flex-col lg:flex-row">
          <aside className="border-b border-white/70 bg-white/72 p-4 backdrop-blur-xl lg:min-h-full lg:w-[300px] lg:border-b-0 lg:border-r">
            <div className="flex items-center gap-3 px-2 pb-5">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-primary-600 to-cyan-500 text-xl font-semibold text-white">
                智
              </div>
              <div>
                <div className="text-lg font-semibold tracking-tight">智护脊梁</div>
                <div className="text-sm text-slate-500">医院-社区-家庭脊柱健康数智化管理</div>
              </div>
            </div>
            <div className="rounded-[28px] border border-primary-100 bg-gradient-to-br from-primary-600 to-cyan-600 p-4 text-white shadow-soft">
              <div className="text-xs uppercase tracking-[0.24em] text-white/70">Current Case</div>
              <div className="mt-3 text-xl font-semibold">{caseProfile.id}</div>
              <div className="mt-1 text-sm text-white/80">{caseProfile.name} · {caseProfile.age}岁 · {caseProfile.sex}</div>
              <div className="mt-4 flex flex-wrap gap-2">
                <StatusPill tone="neutral">{caseProfile.mriStatus}</StatusPill>
                <StatusPill tone="neutral">{caseProfile.bmdStatus}</StatusPill>
              </div>
            </div>
            <nav className="mt-5 grid gap-2">
              {navItems.map((item) => {
                const Icon = item.icon;
                const active = item.id === activePage;
                return (
                  <button
                    key={item.id}
                    onClick={() => setActivePage(item.id)}
                    className={clsx(
                      "flex items-center gap-3 rounded-[20px] px-4 py-3 text-left transition",
                      active
                        ? "bg-white text-primary-700 shadow-panel"
                        : "text-slate-500 hover:bg-white/70 hover:text-primary-700"
                    )}
                  >
                    <div
                      className={clsx(
                        "flex h-10 w-10 items-center justify-center rounded-2xl",
                        active ? "bg-primary-50 text-primary-700" : "bg-slate-100 text-slate-500"
                      )}
                    >
                      <Icon size={18} />
                    </div>
                    <div className="text-sm font-medium">{item.label}</div>
                  </button>
                );
              })}
            </nav>
          </aside>
          <main className="min-w-0 flex-1">
            <TopBar />
            <div className="p-4 lg:p-6">{children}</div>
          </main>
        </div>
      </div>
    </div>
  );
}

function TopBar() {
  return (
    <div className="sticky top-0 z-20 flex flex-col gap-4 border-b border-white/70 bg-white/72 px-4 py-4 backdrop-blur-xl lg:flex-row lg:items-center lg:justify-between lg:px-6">
      <div>
        <div className="text-xs font-semibold uppercase tracking-[0.26em] text-primary-500">Clinical AI Workspace</div>
        <div className="mt-1 text-2xl font-semibold tracking-tight text-ink">脊柱健康智能辅助诊疗系统</div>
      </div>
      <div className="flex flex-wrap items-center gap-3">
        <div className="rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-500">
          AI分析状态 <span className="font-semibold text-primary-700">已完成结构化报告</span>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-500">
          当前路径 <span className="font-semibold text-ink">风险分层后可进入强化干预</span>
        </div>
      </div>
    </div>
  );
}
