"use client"
import { useEffect, useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Select } from '@/components/ui/select'
import { motion } from 'framer-motion'
import { Plus, Trash2, GraduationCap, Lock, Unlock } from 'lucide-react'

export default function AdminCampsPage() {
  const [camps, setCamps] = useState<any[]>([])
  const [subjects, setSubjects] = useState<any[]>([])
  const [title, setTitle] = useState('')
  const [subjectId, setSubjectId] = useState('')
  const supabase = createClient()

  async function load() {
    const { data: c } = await supabase.from('camps').select('*, subject:subjects(name)').order('created_at', { ascending: false })
    setCamps(c || [])
    const { data: s } = await supabase.from('subjects').select('*')
    setSubjects(s || [])
  }

  useEffect(() => { load() }, [])

  async function add(e: React.FormEvent) {
    e.preventDefault()
    await supabase.from('camps').insert({ title, subject_id: subjectId || null })
    setTitle(''); setSubjectId('')
    load()
  }

  async function toggle(id: string, current: boolean) {
    await supabase.from('camps').update({ is_open: !current }).eq('id', id)
    load()
  }

  async function remove(id: string) {
    await supabase.from('camps').delete().eq('id', id)
    load()
  }

  return (
    <div className="min-h-screen bg-slate-950 flex flex-col">
      <Navbar />
      <main className="flex-1 pt-20 pb-8 px-4">
        <div className="mx-auto max-w-4xl">
          <motion.h1 initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-2xl font-bold text-white mb-6 flex items-center gap-2"><GraduationCap className="h-6 w-6 text-amber-400" /> إدارة المعسكرات</motion.h1>
          <Card className="mb-6">
            <CardContent className="p-4">
              <form onSubmit={add} className="flex gap-2">
                <Input placeholder="اسم المعسكر" value={title} onChange={e => setTitle(e.target.value)} className="flex-1" required />
                <Select value={subjectId} onChange={e => setSubjectId(e.target.value)}>
                  <option value="">بدون مادة</option>
                  {subjects.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
                </Select>
                <Button type="submit"><Plus className="h-4 w-4" /></Button>
              </form>
            </CardContent>
          </Card>
          <div className="space-y-2">
            {camps.map(c => (
              <div key={c.id} className="flex items-center justify-between rounded-lg border border-slate-800 bg-slate-900 p-3">
                <span className="text-sm font-medium">{c.title} <span className="text-xs text-slate-500">{c.subject?.name}</span></span>
                <div className="flex items-center gap-2">
                  <Button variant="ghost" size="icon" onClick={() => toggle(c.id, c.is_open)}>
                    {c.is_open ? <Unlock className="h-4 w-4 text-emerald-400" /> : <Lock className="h-4 w-4 text-slate-500" />}
                  </Button>
                  <Button variant="ghost" size="icon" className="text-red-400" onClick={() => remove(c.id)}><Trash2 className="h-4 w-4" /></Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
