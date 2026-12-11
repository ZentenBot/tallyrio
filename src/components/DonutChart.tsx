"use client";

export interface ChartSegment {
  label: string;
  value: number;
  color: string;
}

interface DonutChartProps {
  segments: ChartSegment[];
  centerLabel: string;
  centerValue: string;
  currency?: string;
}

export default function DonutChart({
  segments,
  centerLabel,
  centerValue,
  currency = "$",
}: DonutChartProps) {
  const safeSegments = segments.filter((s) => s.value > 0);
  const total = safeSegments.reduce((acc, s) => acc + s.value, 0) || 1;

  const radius = 52;
  const circumference = 2 * Math.PI * radius;
  let cumulative = 0;

  return (
    <div className="flex flex-col items-center gap-6 sm:flex-row sm:items-center">
      <div className="relative h-36 w-36 shrink-0">
        <svg viewBox="0 0 132 132" className="h-full w-full -rotate-90">
          <circle cx="66" cy="66" r={radius} fill="none" stroke="#eff3f7" strokeWidth="16" />
          {safeSegments.map((seg) => {
            const pct = seg.value / total;
            const dash = pct * circumference;
            const offset = -cumulative * circumference;
            cumulative += pct;
            return (
              <circle
                key={seg.label}
                cx="66"
                cy="66"
                r={radius}
                fill="none"
                stroke={seg.color}
                strokeWidth="16"
                strokeDasharray={`${dash} ${circumference - dash}`}
                strokeDashoffset={offset}
                className="transition-all duration-300"
              />
            );
          })}
        </svg>
        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center">
          <span className="text-lg font-bold text-[#2c3e50]">{centerValue}</span>
          <span className="text-[11px] font-medium text-[#5a6272]">{centerLabel}</span>
        </div>
      </div>

      <div className="w-full space-y-2.5">
        {safeSegments.map((seg) => {
          const pct = Math.round((seg.value / total) * 100);
          return (
            <div key={seg.label} className="space-y-1">
              <div className="flex items-center justify-between text-xs">
                <span className="flex items-center gap-2 font-medium text-[#2c3e50]">
                  <span className="h-2.5 w-2.5 rounded-sm" style={{ backgroundColor: seg.color }} />
                  {seg.label}
                </span>
                <span className="font-bold text-[#2c3e50]">
                  {currency}
                  {Math.round(seg.value).toLocaleString("en-US")} ({pct}%)
                </span>
              </div>
              <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#eff3f7]">
                <div
                  className="h-full rounded-full transition-all duration-300"
                  style={{ width: `${pct}%`, backgroundColor: seg.color }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
