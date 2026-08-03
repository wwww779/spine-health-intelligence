import { AnimatePresence, motion } from "framer-motion";
import { Suspense, lazy, useState } from "react";
import { AppShell, PageId } from "./components/layout";

const DashboardPage = lazy(() => import("./pages/DashboardPage").then((module) => ({ default: module.DashboardPage })));
const ClinicalCasePage = lazy(() => import("./pages/ClinicalCasePage").then((module) => ({ default: module.ClinicalCasePage })));
const XrayPage = lazy(() => import("./pages/XrayPage").then((module) => ({ default: module.XrayPage })));
const MriAnalysisPage = lazy(() => import("./pages/MriAnalysisPage").then((module) => ({ default: module.MriAnalysisPage })));
const BmdPage = lazy(() => import("./pages/BmdPage").then((module) => ({ default: module.BmdPage })));
const LumbarAgePage = lazy(() => import("./pages/LumbarAgePage").then((module) => ({ default: module.LumbarAgePage })));
const RiskPage = lazy(() => import("./pages/RiskPage").then((module) => ({ default: module.RiskPage })));
const MonitoringPage = lazy(() => import("./pages/MonitoringPage").then((module) => ({ default: module.MonitoringPage })));

type MriTab = "disc" | "muscle" | "vertebra";

function App() {
  const [activePage, setActivePage] = useState<PageId>("dashboard");
  const [mriTab, setMriTab] = useState<MriTab>("disc");
  const [planConfirmed, setPlanConfirmed] = useState(false);

  return (
    <AppShell activePage={activePage} setActivePage={setActivePage}>
      <Suspense fallback={<LoadingState />}>
        <AnimatePresence mode="wait">
          <motion.div key={activePage} initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.28, ease: "easeOut" }}>
            {activePage === "dashboard" ? <DashboardPage /> : null}
            {activePage === "clinical" ? <ClinicalCasePage /> : null}
            {activePage === "xray" ? <XrayPage /> : null}
            {activePage === "mri" ? <MriAnalysisPage activeTab={mriTab} onTabChange={setMriTab} /> : null}
            {activePage === "bmd" ? <BmdPage /> : null}
            {activePage === "lumbar-age" ? <LumbarAgePage /> : null}
            {activePage === "risk" ? <RiskPage confirmed={planConfirmed} onConfirm={() => setPlanConfirmed((value) => !value)} /> : null}
            {activePage === "monitoring" ? <MonitoringPage onReassess={() => setActivePage("dashboard")} /> : null}
          </motion.div>
        </AnimatePresence>
      </Suspense>
    </AppShell>
  );
}

export default App;

function LoadingState() {
  return <div className="flex min-h-[320px] items-center justify-center rounded-[28px] border border-white/80 bg-white/80 shadow-panel"><div className="text-sm font-medium tracking-[0.2em] text-primary-600">模块加载中</div></div>;
}
