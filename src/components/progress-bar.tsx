"use client"
import { motion } from 'framer-motion'

interface ProgressBarProps {
  current: number
  max: number
  label?: string
}

export function ProgressBar({ current, max, label }: ProgressBarProps) {
  const pct = Math.min((current / max) * 100, 100)
  return (
    <div>
      <div className="flex justify-between text-xs text-slate-400 mb-1">
        <span>{label || 'التقدم'}</span>
        <span>{current} / {max}</span>
      </div>
      <div className="h-2 w-full rounded-full bg-slate-800 overflow-hidden">
        <motion.div initial={{ width: 0 }} animate={{ width: `${pct}%` }} className="h-full rounded-full bg-emerald-500" />
      </div>
    </div>
  )
}
