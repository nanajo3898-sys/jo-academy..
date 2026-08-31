"use client"
import { useEffect, useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { ProgressBar } from '@/components/progress-bar'
import { motion } from 'framer-motion'
import { GraduationCap } from 'lucide-react'
import { useParams } from 'next/navigation'

export default function CampDetailPage() {
  const { id } = useParams()
  const [camp, setCamp] = useState<any>(null)
  const [enrollment, setEnrollment] = useState<any>(null)
  const [progress, setProgress] = useState(0)
  const supabase = createClient()

  useEffect(() => {
    async function load() {
      const { data: c } = await supabase.from('camps').select('*, subject:subjects(name)').eq('id', id).single()
      setCamp(c)
      const { data: { user } } = await supabase.auth.getUser()
      if (user) {
        const { data: e } = await supabase.from('camp_enrollments').select('*').eq('camp_id', id).eq('user_id', user.id).single()
        setEnrollment(e)
        if (e) setProgress(e.progress)
      }
    }
    load()
  }, [id])

  async function join() {
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) return
    await supabase.from('camp_enrollments').insert({ camp_id: id as string, user_id: user.id, progress: 0 })
    setEnrollment({ progress: 0 })
  }

  async function updateProgress() {
    if (!enrollment) return
    const newProg = Math.min(progress + 10, 100)
    await supabase.from('camp_enrollments').update({ progress: newProg }).eq('id', enrollment.id)
    setProgress(newProg)
    setEnrollment({ ...enrollment, progress: newProg })
  }

  return (
    <div className="min-h-screen bg-slate-950 flex flex-col">
      <Navbar />
      <main className="flex-1 pt-20 pb-8 px-4">
        <div className="mx-auto max-w-3xl space-y-6">
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
            <h1 className="text-2xl font-bold text-white flex items-center gap-2"><GraduationCap className="h-6 w-6 text-amber-400" /> {camp?.title}</h1>
            <p className="text-slate-400 mt-1">{camp?.description}</p>
          </motion.div>
          {!enrollment ? (
            <Button onClick={join} size="lg" className="w-full">انضم للمعسكر</Button>
          ) : (
            <Card>
              <CardContent className="p-4 space-y-4">
                <ProgressBar current={progress} max={100} label="تقدمك" />
                <Button onClick={updateProgress} disabled={progress >= 100} className="w-full">تحديث التقدم (+10%)</Button>
              </CardContent>
            </Card>
          )}
        </div>
      </main>
      <Footer />
    </div>
  )
}
