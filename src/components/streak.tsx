"use client"
import { Flame } from 'lucide-react'
import { motion } from 'framer-motion'

interface StreakProps {
  days: number
}

export function Streak({ days }: StreakProps) {
  return (
    <motion.div initial={{ scale: 0.8 }} animate={{ scale: 1 }} className="flex items-center gap-2 rounded-lg bg-orange-500/10 px-3 py-2 border border-orange-500/20">
      <Flame className="h-5 w-5 text-orange-500" />
      <div>
        <p className="text-sm font-bold text-orange-400">{days} يوم</p>
        <p className="text-xs text-slate-500">سلسلة المذاكرة</p>
      </div>
    </motion.div>
  )
}
