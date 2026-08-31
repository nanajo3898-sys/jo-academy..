"use client"
import { ShieldAlert } from 'lucide-react'
import { motion } from 'framer-motion'

export default function BannedPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-950 px-4">
      <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="max-w-md text-center">
        <ShieldAlert className="mx-auto h-16 w-16 text-red-500 mb-4" />
        <h1 className="text-2xl font-bold text-white mb-2">تم حظر حسابك</h1>
        <p className="text-slate-400">تم تعليق حسابك من قبل الإدارة. إذا كنت تعتقد أن هذا خطأ، تواصل مع المشرف.</p>
      </motion.div>
    </div>
  )
}
