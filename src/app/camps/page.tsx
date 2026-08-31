"use client"
import { useEffect, useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { motion } from 'framer-motion'
import { GraduationCap, Users, Lock } from 'lucide-react'
import Link from 'next/link'

export default function CampsPage() {
  const [camps, setCamps] = useState<any[]>([])
  const supabase = createClient()

  useEffect(() => {
    async function load() {
      const { data } = await supabase.from('camps').select('*, subject:subjects(name)').eq('is_open', true).order('created_at', { ascending: false })
      setCamps(data || [])
    }
    load()
  }, [])

  return (
    <div className="min-h-screen bg-slate-950 flex flex-col">
      <Navbar />
      <main className="flex-1 pt-20 pb-8 px-4">
        <div className="mx-auto max-w-7xl">
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="mb-6">
            <h1 className="text-2xl font-bold text-white flex items-center gap-2"><GraduationCap className="h-6 w-6 text-amber-400" /> المعسكرات</h1>
          </motion.div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {camps.map((c, i) => (
              <motion.div key={c.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}>
                <Card className="h-full">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-base">{c.title}</CardTitle>
                    <p className="text-xs text-slate-500">{c.subject?.name}</p>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <p className="text-sm text-slate-400">{c.description}</p>
                    <Link href={`/camps/${c.id}`}><Button className="w-full"><Users className="h-4 w-4 ml-2" /> انضمام</Button></Link>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
