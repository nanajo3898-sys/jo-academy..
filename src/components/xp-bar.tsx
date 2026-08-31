"use client"
import { motion } from 'framer-motion'

interface XPBarProps {
  xp: number
  max?: number
}

export function XPBar({ xp, max = 1000 }: XPBarProps) {
  const pct = Math.min((xp / max) * 100, 100)
  return (
    <div className="w-full">
      <div className="flex justify-between text-xs text-slate-400 mb-1">
        <span>المستوى</span>
        <span>{xp} / {max} XP</span>
      </div>
      <div className="h-2 w-full rounded-full bg-slate-800 overflow-hidden">
        <motion.div initial={{ width: 0 }} animate={{ width: `${pct}%` }} transition={{ duration: 1 }} className="h-full rounded-full bg-gradient-to-r from-indigo-600 to-violet-500" />
      </div>
    </div>
  )
}
