"use client"
import { useEffect, useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { CertificateCard } from '@/components/certificate-card'
import { motion } from 'framer-motion'
import { FileBadge } from 'lucide-react'

export default function CertificatesPage() {
  const [certificates, setCertificates] = useState<any[]>([])
  const supabase = createClient()

  useEffect(() => {
    async function load() {
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) return
      const { data } = await supabase.from('certificates').select('*').eq('user_id', user.id).order('issued_at', { ascending: false })
      setCertificates(data || [])
    }
    load()
  }, [])

  return (
    <div className="min-h-screen bg-slate-950 flex flex-col">
      <Navbar />
      <main className="flex-1 pt-20 pb-8 px-4">
        <div className="mx-auto max-w-5xl">
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="mb-6">
            <h1 className="text-2xl font-bold text-white flex items-center gap-2"><FileBadge className="h-6 w-6 text-amber-400" /> الشهادات</h1>
          </motion.div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {certificates.map((c, i) => (
              <motion.div key={c.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}>
                <CertificateCard certificate={c} />
              </motion.div>
            ))}
          </div>
          {certificates.length === 0 && (
            <div className="text-center py-20">
              <FileBadge className="mx-auto h-12 w-12 text-slate-600 mb-4" />
              <p className="text-slate-500">لا توجد شهادات بعد. حصل على 100% في امتحان للحصول على شهادة!</p>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  )
}
