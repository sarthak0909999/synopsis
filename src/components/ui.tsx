import React from 'react';
import { Check, Loader2 } from 'lucide-react';

/* Shared UI primitives for the Synopsis editorial system.
   Tokens referenced here live in src/index.css (:root) and
   tailwind.config.js (brand.*). Keep values in one of those two files. */

/* ---------- BUTTON ---------- */
interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'sage';
  size?: 'sm' | 'md';
}

export const Button: React.FC<ButtonProps> = ({
  variant = 'secondary',
  size = 'md',
  className = '',
  children,
  ...props
}) => {
  const base =
    'inline-flex items-center justify-center gap-2 font-medium transition-all duration-150 active:scale-[0.99] disabled:opacity-50 disabled:pointer-events-none rounded-[6px] border';
  const sizes = {
    sm: 'h-8 px-3 text-xs',
    md: 'h-9 px-4 text-sm',
  };
  const variants = {
    primary: 'bg-[#141514] text-[#F7F5F0] border-[#141514] hover:bg-[#2A2C2A]',
    sage: 'bg-[#2F6B58] text-[#F7F5F0] border-[#2F6B58] hover:bg-[#245445]',
    secondary:
      'bg-[#FFFFFF] text-[#141514] border-[#E2DFD7] hover:bg-[#EFECE6] hover:border-[#C9C5BB]',
    ghost: 'bg-transparent text-[#5C5E5A] border-transparent hover:bg-[#EFECE6] hover:text-[#141514]',
  };

  return (
    <button className={`${base} ${sizes[size]} ${variants[variant]} ${className}`} {...props}>
      {children}
    </button>
  );
};

/* ---------- WIDGET CARD ---------- */
interface WidgetCardProps extends React.HTMLAttributes<HTMLElement> {
  children: React.ReactNode;
  className?: string;
  padded?: boolean;
}

export const WidgetCard: React.FC<WidgetCardProps> = ({
  children,
  className = '',
  padded = true,
  ...rest
}) => (
  <section
    className={`min-w-0 bg-[#FFFFFF] border border-[#E2DFD7] rounded-[8px] shadow-[0_1px_2px_rgba(20,21,20,0.03)] ${
      padded ? 'p-5' : ''
    } ${className}`}
    {...rest}
  >
    {children}
  </section>
);

/* ---------- SECTION HEADER ---------- */
interface SectionHeaderProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  action?: React.ReactNode;
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({
  eyebrow,
  title,
  subtitle,
  action,
}) => (
  <header className="flex flex-wrap items-end justify-between gap-3 pb-4 border-b border-[#E2DFD7]">
    <div className="min-w-0">
      {eyebrow && (
        <p className="font-mono-num text-[11px] uppercase tracking-[0.08em] text-[#2F6B58] mb-1">
          {eyebrow}
        </p>
      )}
      <h2 className="font-editorial text-2xl sm:text-[28px] leading-tight text-[#141514]">
        {title}
      </h2>
      {subtitle && <p className="text-sm text-[#5C5E5A] mt-1">{subtitle}</p>}
    </div>
    {action && <div className="shrink-0">{action}</div>}
  </header>
);

/* ---------- STAT DISPLAY & RESPONSIVE GRID (FIXES 830-843px OVERLAP) ---------- */
interface StatDisplayProps {
  label: string;
  value: string | number;
  meta?: string;
  accent?: 'sage' | 'ochre' | 'neutral';
}

export const StatDisplay: React.FC<StatDisplayProps> = ({
  label,
  value,
  meta,
  accent = 'neutral',
}) => {
  const dotColor = {
    sage: 'bg-[#2F6B58]',
    ochre: 'bg-[#C89B3C]',
    neutral: 'bg-[#8A8C87]',
  }[accent];

  return (
    <div className="min-w-0 bg-[#FFFFFF] border border-[#E2DFD7] rounded-[8px] px-4 py-3.5 flex flex-col justify-between">
      <div className="flex items-center gap-2 min-w-0">
        <span className={`h-1.5 w-1.5 rounded-full shrink-0 ${dotColor}`} />
        <span className="text-xs font-medium text-[#5C5E5A] truncate">{label}</span>
      </div>
      <div className="mt-2 flex items-baseline justify-between gap-2 min-w-0">
        <span className="font-mono-num text-xl sm:text-2xl font-semibold text-[#141514] truncate">
          {value}
        </span>
        {meta && (
          <span className="font-mono-num text-[11px] text-[#8A8C87] shrink-0">{meta}</span>
        )}
      </div>
    </div>
  );
};

export const StatStripGrid: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">{children}</div>
);

/* ---------- PROGRESS BAR ---------- */
interface ProgressBarProps {
  value: number;
  max?: number;
  tone?: 'sage' | 'ochre' | 'ink';
}

export const ProgressBar: React.FC<ProgressBarProps> = ({
  value,
  max = 100,
  tone = 'sage',
}) => {
  const pct = Math.min(100, Math.max(0, max > 0 ? (value / max) * 100 : 0));
  const fill = {
    sage: 'bg-[#2F6B58]',
    ochre: 'bg-[#C89B3C]',
    ink: 'bg-[#141514]',
  }[tone];

  return (
    <div
      role="progressbar"
      aria-valuenow={Math.round(pct)}
      aria-valuemin={0}
      aria-valuemax={100}
      className="w-full h-1.5 bg-[#EFECE6] rounded-full overflow-hidden"
    >
      <div
        className={`h-full rounded-full transition-all duration-300 ease-out ${fill}`}
        style={{ width: `${pct}%` }}
      />
    </div>
  );
};

/* ---------- TASK / HABIT ROW ---------- */
interface TaskRowProps {
  title: string;
  completed: boolean;
  onToggle: () => void;
  category?: string;
  durationMeta?: string;
  streak?: number;
  trailing?: React.ReactNode;
}

export const TaskRow: React.FC<TaskRowProps> = ({
  title,
  completed,
  onToggle,
  category,
  durationMeta,
  streak,
  trailing,
}) => (
  <div
    className={`group flex items-center justify-between gap-3 px-3.5 py-3 border-b last:border-b-0 border-[#E2DFD7] transition-colors ${
      completed ? 'bg-[#FAF9F6]' : 'hover:bg-[#FAF9F6]'
    }`}
  >
    <div className="flex items-center gap-3 min-w-0">
      <button
        type="button"
        onClick={onToggle}
        aria-pressed={completed}
        className={`h-5 w-5 rounded-[4px] border flex items-center justify-center shrink-0 transition-colors ${
          completed
            ? 'bg-[#2F6B58] border-[#2F6B58] text-[#F7F5F0]'
            : 'bg-[#FFFFFF] border-[#C9C5BB] hover:border-[#2F6B58]'
        }`}
      >
        {completed && <Check className="h-3.5 w-3.5 stroke-[2.5]" />}
      </button>
      <div className="min-w-0">
        <p
          className={`text-sm font-medium truncate transition-colors ${
            completed ? 'line-through text-[#8A8C87]' : 'text-[#141514]'
          }`}
        >
          {title}
        </p>
        {(category || durationMeta) && (
          <div className="flex flex-wrap items-center gap-2 mt-0.5 text-xs text-[#5C5E5A]">
            {category && (
              <span className="px-1.5 py-0.5 bg-[#EFECE6] rounded-[4px] text-[11px]">
                {category}
              </span>
            )}
            {durationMeta && <span className="font-mono-num text-[11px]">{durationMeta}</span>}
          </div>
        )}
      </div>
    </div>

    <div className="flex items-center gap-2.5 shrink-0">
      {typeof streak === 'number' && (
        <span className="font-mono-num text-xs px-2 py-0.5 rounded-[4px] bg-[#E3EDE8] text-[#2F6B58]">
          {streak}d
        </span>
      )}
      {trailing}
    </div>
  </div>
);

/* ---------- EMPTY & LOADING STATES ---------- */
interface EmptyStateProps {
  badge?: string;
  title: string;
  description: string;
  action?: React.ReactNode;
}

export const EmptyState: React.FC<EmptyStateProps> = ({
  badge,
  title,
  description,
  action,
}) => (
  <div className="border border-dashed border-[#C9C5BB] bg-[#FFFFFF] rounded-[8px] px-6 py-12 text-center max-w-lg mx-auto my-8">
    {badge && (
      <span className="inline-block font-mono-num text-[11px] uppercase tracking-wider px-2.5 py-1 rounded-[4px] bg-[#F6EEDB] text-[#7D5E1B] mb-3">
        {badge}
      </span>
    )}
    <h3 className="font-editorial text-2xl text-[#141514]">{title}</h3>
    <p className="text-sm text-[#5C5E5A] mt-2 leading-relaxed">{description}</p>
    {action && <div className="mt-5 flex justify-center">{action}</div>}
  </div>
);

export const LoadingState: React.FC<{ label?: string }> = ({ label = 'Loading workspace...' }) => (
  <div className="flex items-center justify-center gap-2.5 py-12 text-sm text-[#5C5E5A]">
    <Loader2 className="h-4 w-4 animate-spin text-[#2F6B58]" />
    <span>{label}</span>
  </div>
);
