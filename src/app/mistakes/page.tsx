"use client"
import { useEffect, useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { MistakeItem } from '@/components/mistake-item'
import { motion } from 'framer-motion'
import { XCircle } from 'lucide-react'

export default function MistakesPage() {
  const [mistakes, setMistakes] = useState<any[]>([])
  const supabase = createClient()

  useEffect(() => {
    async function load() {
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) return
      const { data } = await supabase.from('mistakes').select('*, question:questions(*)').eq('user_id', user.id).order('created_at', { ascending: false })
      setMistakes(data || [])
    }
    load()
  }, [])

  return (
    <div className="min-h-screen bg-slate-950 flex flex-col">
      <Navbar />
      <main className="flex-1 pt-20 pb-8 px-4">
        <div className="mx-auto max-w-3xl">
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="mb-6">
            <h1 className="text-2xl font-bold text-white flex items-center gap-2"><XCircle className="h-6 w-6 text-red-400" /> سجل الأخطاء</h1>
            <p className="text-slate-400 mt-1">راجع أخطاءك لتتحسن في الامتحانات القادمة</p>
          </motion.div>
          <div className="space-y-3">
            {mistakes.map((m, i) => (
              <motion.div key={m.id} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.05 }}>
                <MistakeItem mistake={m} />
              </motion.div>
            ))}
          </div>
          {mistakes.length === 0 && <p className="text-center text-slate-500 py-12">لا توجد أخطاء مسجلة. أحسنت!</p>}
        </div>
      </main>
      <Footer />
    </div>
  )
}
