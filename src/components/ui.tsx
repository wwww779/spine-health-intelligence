import { ReactNode, useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import clsx from "clsx";

export function SectionCard({
  children,
  className
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={clsx(
        "rounded-[28px] border border-white/90 bg-white/88 p-5 shadow-panel backdrop-blur-xl",
        className
      )}
    >
      {children}
    </div>
  );
}

export function SectionTitle({
  eyebrow,
  title,
  description,
  action
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  action?: ReactNode;
}) {
  return (
    <div className="mb-5 flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
      <div>
        {eyebrow ? (
          <div className="mb-2 text-xs font-semibold uppercase tracking-[0.28em] text-primary-500">
            {eyebrow}
          </div>
        ) : null}
        <h2 className="text-[28px] font-semibold tracking-tight text-ink">{title}</h2>
        {description ? <p className="mt-2 max-w-3xl text-sm leading-6 text-slate-500">{description}</p> : null}
      </div>
      {action}
    </div>
  );
}

export function StatusPill({
  children,
  tone = "primary"
}: {
  children: ReactNode;
  tone?: "primary" | "warning" | "neutral";
}) {
  const toneClass = {
    primary: "border-primary-100 bg-primary-50 text-primary-700",
    warning: "border-orange-100 bg-orange-50 text-orange-700",
    neutral: "border-slate-200 bg-slate-50 text-slate-600"
  }[tone];

  return <span className={clsx("inline-flex items-center rounded-full border px-3 py-1 text-xs font-medium", toneClass)}>{children}</span>;
}

export function MetricCard({
  label,
  value,
  unit,
  prefix,
  tone = "neutral",
  detail
}: {
  label: string;
  value: number | string;
  unit?: string;
  prefix?: string;
  tone?: "neutral" | "primary" | "danger" | "warning";
  detail?: string;
}) {
  const toneClass = {
    neutral: "from-white to-slate-50/80 text-ink",
    primary: "from-primary-600 to-cyan-600 text-white",
    danger: "from-orange-500 to-red-500 text-white",
    warning: "from-orange-100 to-orange-50 text-orange-800"
  }[tone];

  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ type: "spring", stiffness: 260, damping: 24 }}
      className={clsx("rounded-[24px] border border-white/80 bg-gradient-to-br p-5 shadow-soft", toneClass)}
    >
      <div className="text-xs font-medium uppercase tracking-[0.22em] opacity-80">{label}</div>
      <div className="mt-4 flex items-end gap-2">
        {typeof value === "number" ? (
          <AnimatedNumber value={value} prefix={prefix} className="text-4xl font-semibold tracking-tight" />
        ) : (
          <div className="text-3xl font-semibold tracking-tight">{value}</div>
        )}
        {unit ? <div className="pb-1 text-sm opacity-80">{unit}</div> : null}
      </div>
      {detail ? <div className="mt-3 text-sm opacity-80">{detail}</div> : null}
    </motion.div>
  );
}

export function ProgressRail({
  steps
}: {
  steps: { label: string; done: boolean }[];
}) {
  return (
    <div className="grid gap-4 lg:grid-cols-5">
      {steps.map((step, index) => (
        <div key={step.label} className="relative">
          <div
            className={clsx(
              "rounded-[20px] border px-4 py-4",
              step.done ? "border-primary-100 bg-primary-50" : "border-orange-100 bg-orange-50"
            )}
          >
            <div className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">
              Step {index + 1}
            </div>
            <div className="text-sm font-medium text-ink">{step.label}</div>
          </div>
        </div>
      ))}
    </div>
  );
}

export function ToggleTabs<T extends string>({
  value,
  items,
  onChange
}: {
  value: T;
  items: { id: T; label: string }[];
  onChange: (value: T) => void;
}) {
  return (
    <div className="inline-flex rounded-full border border-slate-200 bg-slate-50 p-1">
      {items.map((item) => (
        <button
          key={item.id}
          className={clsx(
            "rounded-full px-4 py-2 text-sm font-medium transition",
            value === item.id ? "bg-white text-primary-700 shadow-sm" : "text-slate-500 hover:text-primary-700"
          )}
          onClick={() => onChange(item.id)}
        >
          {item.label}
        </button>
      ))}
    </div>
  );
}

export function ImageFrame({
  src,
  alt,
  badge,
  className
}: {
  src: string;
  alt: string;
  badge?: string;
  className?: string;
}) {
  return (
    <div className={clsx("relative overflow-hidden rounded-[28px] border border-slate-100 bg-slate-100", className)}>
      <img src={src} alt={alt} className="h-full w-full object-cover" />
      {badge ? (
        <div className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold tracking-[0.18em] text-primary-700 shadow">
          {badge}
        </div>
      ) : null}
    </div>
  );
}

export function ActionButton({
  children,
  variant = "primary",
  onClick
}: {
  children: ReactNode;
  variant?: "primary" | "secondary" | "ghost";
  onClick?: () => void;
}) {
  const variants = {
    primary: "bg-primary-600 text-white hover:bg-primary-700",
    secondary: "border border-primary-100 bg-white text-primary-700 hover:bg-primary-50",
    ghost: "bg-slate-50 text-slate-600 hover:bg-slate-100"
  };
  return (
    <button
      onClick={onClick}
      className={clsx(
        "rounded-2xl px-4 py-3 text-sm font-medium transition duration-200",
        variants[variant]
      )}
    >
      {children}
    </button>
  );
}

function AnimatedNumber({
  value,
  prefix,
  className
}: {
  value: number;
  prefix?: string;
  className?: string;
}) {
  const [displayValue, setDisplayValue] = useState(0);
  const target = useMemo(() => value, [value]);

  useEffect(() => {
    const duration = 700;
    const started = performance.now();
    let frame = 0;

    const tick = (time: number) => {
      const progress = Math.min((time - started) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayValue(Number((target * eased).toFixed(target % 1 === 0 ? 0 : 1)));
      if (progress < 1) {
        frame = requestAnimationFrame(tick);
      }
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [target]);

  return <div className={className}>{prefix}{displayValue}</div>;
}
