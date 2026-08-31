"use client"
import { useEffect, useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs'
import { motion } from 'framer-motion'
import { Play, ExternalLink, BookOpen } from 'lucide-react'
import { useParams } from 'next/navigation'

export default function SubjectDetailPage() {
  const { id } = useParams()
  const [subject, setSubject] = useState<any>(null)
  const [units, setUnits] = useState<any[]>([])
  const supabase = createClient()

  useEffect(() => {
    async function load() {
      const { data: s } = await supabase.from('subjects').select('*').eq('id', id).single()
      setSubject(s)
      const { data: u } = await supabase.from('units').select('*, lessons(*)').eq('subject_id', id).order('order_index')
      setUnits(u || [])
    }
    load()
  }, [id])

  return (
    <div className="min-h-screen bg-slate-950 flex flex-col">
      <Navbar />
      <main className="flex-1 pt-20 pb-8 px-4">
        <div className="mx-auto max-w-5xl space-y-6">
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
            <h1 className="text-2xl font-bold text-white flex items-center gap-2"><BookOpen className="h-6 w-6 text-indigo-400" /> {subject?.name}</h1>
            <p className="text-slate-400 mt-1">{subject?.description}</p>
          </motion.div>
          <div className="space-y-4">
            {units.map((unit, i) => (
              <motion.div key={unit.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}>
                <Card>
                  <CardHeader className="pb-2"><CardTitle className="text-base">{unit.title}</CardTitle></CardHeader>
                  <CardContent>
                    <div className="grid gap-3 sm:grid-cols-2">
                      {unit.lessons?.map((lesson: any) => (
                        <div key={lesson.id} className="rounded-lg border border-slate-800 bg-slate-900 p-3 space-y-2">
                          <p className="text-sm font-medium text-slate-200">{lesson.title}</p>
                          <div className="flex gap-2">
                            {lesson.video_url && (
                              <a href={lesson.video_url} target="_blank" rel="noopener noreferrer">
                                <Button size="sm" variant="outline"><Play className="h-3 w-3 ml-1" /> فيديو</Button>
                              </a>
                            )}
                            {lesson.drive_url && (
                              <a href={lesson.drive_url} target="_blank" rel="noopener noreferrer">
                                <Button size="sm" variant="outline"><ExternalLink className="h-3 w-3 ml-1" /> ملف</Button>
                              </a>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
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
