import { motion } from 'motion/react';
import { cn } from '../lib/utils';

interface GaugeProps {
  value: number;
  label: string;
  unit?: string;
  className?: string;
  color?: string;
}

export default function Gauge({ value, label, unit = '%', className, color = '#3b82f6' }: GaugeProps) {
  const radius = 40;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (value / 100) * circumference;

  return (
    <div className={cn("flex flex-col items-center justify-center relative", className)}>
      <svg className="w-32 h-32 transform -rotate-90">
        <circle
          cx="64"
          cy="64"
          r={radius}
          stroke="currentColor"
          strokeWidth="8"
          fill="transparent"
          className="text-slate-100 dark:text-slate-800"
        />
        <motion.circle
          cx="64"
          cy="64"
          r={radius}
          stroke={color}
          strokeWidth="8"
          fill="transparent"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset: offset }}
          transition={{ duration: 1, ease: "easeOut" }}
          strokeLinecap="round"
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center pt-2">
        <span className="text-2xl font-bold text-slate-900 dark:text-white">{value}{unit}</span>
        <span className="text-[10px] uppercase tracking-wider font-semibold text-slate-500">{label}</span>
      </div>
    </div>
  );
}
