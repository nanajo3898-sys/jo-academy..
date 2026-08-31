"use client"
import { useEffect, useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { XPBar } from '@/components/xp-bar'
import { Streak } from '@/components/streak'
import { Leaderboard } from '@/components/leaderboard'
import { TodoItem } from '@/components/todo-item'
import { motion } from 'framer-motion'
import { BookOpen, Clock, Trophy, Zap, Plus, FileText, GraduationCap } from 'lucide-react'
import Link from 'next/link'

export default function DashboardPage() {
  const [profile, setProfile] = useState<any>(null)
  const [tasks, setTasks] = useState<any[]>([])
  const [exams, setExams] = useState<any[]>([])
  const [newTask, setNewTask] = useState('')
  const supabase = createClient()

  useEffect(() => {
    async function load() {
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) return
      const { data: p } = await supabase.from('profiles').select('*').eq('id', user.id).single()
      setProfile(p)
      const { data: t } = await supabase.from('tasks').select('*').eq('user_id', user.id).order('created_at', { ascending: false }).limit(5)
      setTasks(t || [])
      const { data: e } = await supabase.from('exam_attempts').select('*, exam:exams(title)').eq('user_id', user.id).order('created_at', { ascending: false }).limit(3)
      setExams(e || [])
    }
    load()
  }, [])

  async function addTask(e: React.FormEvent) {
    e.preventDefault()
    if (!newTask.trim()) return
    const { data: { user } } = await supabase.auth.getUser()
    await supabase.from('tasks').insert({ user_id: user?.id, title: newTask })
    setNewTask('')
    loadTasks()
  }

  async function loadTasks() {
    const { data: { user } } = await supabase.auth.getUser()
    const { data } = await supabase.from('tasks').select('*').eq('user_id', user?.id).order('created_at', { ascending: false }).limit(5)
    setTasks(data || [])
  }

  return (
    <div className="min-h-screen bg-slate-950 flex flex-col">
      <Navbar />
      <main className="flex-1 pt-20 pb-8 px-4">
        <div className="mx-auto max-w-7xl space-y-6">
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="grid gap-4 md:grid-cols-4">
            <Card><CardContent className="p-4 flex items-center gap-3"><Zap className="h-8 w-8 text-amber-400" /><div><p className="text-2xl font-bold text-white">{profile?.xp || 0}</p><p className="text-xs text-slate-500">نقطة خبرة</p></div></CardContent></Card>
            <Card><CardContent className="p-4 flex items-center gap-3"><BookOpen className="h-8 w-8 text-indigo-400" /><div><p className="text-2xl font-bold text-white">{profile?.study_hours || 0}</p><p className="text-xs text-slate-500">ساعة مذاكرة</p></div></CardContent></Card>
            <Card><CardContent className="p-4 flex items-center gap-3"><Trophy className="h-8 w-8 text-emerald-400" /><div><p className="text-2xl font-bold text-white">{profile?.streak || 0}</p><p className="text-xs text-slate-500">أيام متتالية</p></div></CardContent></Card>
            <Card><CardContent className="p-4 flex items-center gap-3"><FileText className="h-8 w-8 text-rose-400" /><div><p className="text-2xl font-bold text-white">{exams.length}</p><p className="text-xs text-slate-500">امتحانات</p></div></CardContent></Card>
          </motion.div>

          <div className="grid gap-6 lg:grid-cols-3">
            <div className="lg:col-span-2 space-y-6">
              <Card><CardContent className="p-4"><XPBar xp={profile?.xp || 0} /></CardContent></Card>
              <div className="grid gap-4 sm:grid-cols-2">
                <Link href="/subjects"><Card className="cursor-pointer hover:border-indigo-500/50"><CardContent className="p-4 flex items-center gap-3"><BookOpen className="h-6 w-6 text-indigo-400" /><span className="font-medium">المواد الدراسية</span></CardContent></Card></Link>
                <Link href="/exams"><Card className="cursor-pointer hover:border-indigo-500/50"><CardContent className="p-4 flex items-center gap-3"><FileText className="h-6 w-6 text-rose-400" /><span className="font-medium">الامتحانات</span></CardContent></Card></Link>
                <Link href="/camps"><Card className="cursor-pointer hover:border-indigo-500/50"><CardContent className="p-4 flex items-center gap-3"><GraduationCap className="h-6 w-6 text-amber-400" /><span className="font-medium">المعسكرات</span></CardContent></Card></Link>
                <Link href="/community"><Card className="cursor-pointer hover:border-indigo-500/50"><CardContent className="p-4 flex items-center gap-3"><Zap className="h-6 w-6 text-emerald-400" /><span className="font-medium">المجتمع</span></CardContent></Card></Link>
              </div>
              <Card>
                <CardHeader className="pb-2"><CardTitle className="text-base">آخر الامتحانات</CardTitle></CardHeader>
                <CardContent className="space-y-2">
                  {exams.length === 0 && <p className="text-sm text-slate-500">لا توجد امتحانات بعد</p>}
                  {exams.map(e => (
                    <div key={e.id} className="flex items-center justify-between rounded-lg bg-slate-900 p-3">
                      <span className="text-sm font-medium">{e.exam?.title}</span>
                      <span className={`text-sm font-bold ${e.percentage >= 80 ? 'text-emerald-400' : e.percentage >= 50 ? 'text-amber-400' : 'text-red-400'}`}>{e.percentage}%</span>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>
            <div className="space-y-6">
              <Streak days={profile?.streak || 0} />
              <Leaderboard />
              <Card>
                <CardHeader className="pb-2"><CardTitle className="text-base">المهام السريعة</CardTitle></CardHeader>
                <CardContent className="space-y-3">
                  <form onSubmit={addTask} className="flex gap-2">
                    <Input placeholder="مهمة جديدة..." value={newTask} onChange={e => setNewTask(e.target.value)} className="flex-1" />
                    <Button type="submit" size="icon"><Plus className="h-4 w-4" /></Button>
                  </form>
                  {tasks.map(t => <TodoItem key={t.id} task={t} onUpdate={loadTasks} />)}
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
