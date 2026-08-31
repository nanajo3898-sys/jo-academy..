"use client"
import { useEffect, useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Select } from '@/components/ui/select'
import { Dialog, DialogTrigger, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { motion } from 'framer-motion'
import { Plus, Trash2, FileText, Eye, EyeOff, Sparkles } from 'lucide-react'
import Link from 'next/link'
import { generateExamQuestions } from '@/lib/groq'

export default function AdminExamsPage() {
  const [exams, setExams] = useState<any[]>([])
  const [subjects, setSubjects] = useState<any[]>([])
  const [title, setTitle] = useState('')
  const [subjectId, setSubjectId] = useState('')
  const [duration, setDuration] = useState('30')
  const [aiCount, setAiCount] = useState('5')
  const [aiLevel, setAiLevel] = useState('ثانوي')
  const [aiOpen, setAiOpen] = useState(false)
  const [generating, setGenerating] = useState(false)
  const supabase = createClient()

  async function load() {
    const { data: e } = await supabase.from('exams').select('*, subject:subjects(name)').order('created_at', { ascending: false })
    setExams(e || [])
    const { data: s } = await supabase.from('subjects').select('*')
    setSubjects(s || [])
  }

  useEffect(() => { load() }, [])

  async function add(e: React.FormEvent) {
    e.preventDefault()
    await supabase.from('exams').insert({ title, subject_id: subjectId, duration_minutes: parseInt(duration) })
    setTitle(''); setSubjectId(''); setDuration('30')
    load()
  }

  async function togglePublish(id: string, current: boolean) {
    await supabase.from('exams').update({ is_published: !current }).eq('id', id)
    load()
  }

  async function remove(id: string) {
    await supabase.from('exams').delete().eq('id', id)
    load()
  }

  async function generateAI() {
    if (!subjectId) return
    setGenerating(true)
    const subject = subjects.find(s => s.id === subjectId)
    const questions = await generateExamQuestions(subject?.name || 'عام', parseInt(aiCount), aiLevel)
    const { data: exam } = await supabase.from('exams').insert({ title: `${subject?.name} - توليد AI`, subject_id: subjectId, duration_minutes: parseInt(duration) }).select().single()
    if (exam && questions.length > 0) {
      await supabase.from('questions').insert(questions.map((q: any, i: number) => ({
        exam_id: exam.id,
        question_text: q.question_text,
        options: q.options,
        correct_answer: q.correct_answer,
        explanation: q.explanation,
        order_index: i
      })))
    }
    setGenerating(false)
    setAiOpen(false)
    load()
  }

  return (
    <div className="min-h-screen bg-slate-950 flex flex-col">
      <Navbar />
      <main className="flex-1 pt-20 pb-8 px-4">
        <div className="mx-auto max-w-5xl">
          <motion.h1 initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-2xl font-bold text-white mb-6 flex items-center gap-2"><FileText className="h-6 w-6 text-rose-400" /> إدارة الامتحانات</motion.h1>
          <Card className="mb-6">
            <CardContent className="p-4 space-y-3">
              <form onSubmit={add} className="flex gap-2 flex-wrap">
                <Input placeholder="عنوان الامتحان" value={title} onChange={e => setTitle(e.target.value)} className="flex-1" required />
                <Select value={subjectId} onChange={e => setSubjectId(e.target.value)} required>
                  <option value="">اختر المادة</option>
                  {subjects.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
                </Select>
                <Input type="number" placeholder="الدقائق" value={duration} onChange={e => setDuration(e.target.value)} className="w-24" />
                <Button type="submit"><Plus className="h-4 w-4" /></Button>
              </form>
              <Button variant="outline" onClick={() => setAiOpen(true)} className="w-full"><Sparkles className="h-4 w-4 ml-2" /> توليد أسئلة بالذكاء الاصطناعي</Button>
            </CardContent>
          </Card>
          <Dialog open={aiOpen} onOpenChange={setAiOpen}>
            <DialogContent>
              <DialogHeader><DialogTitle>توليد أسئلة بالAI</DialogTitle></DialogHeader>
              <div className="space-y-3">
                <Select value={subjectId} onChange={e => setSubjectId(e.target.value)}>
                  <option value="">اختر المادة</option>
                  {subjects.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
                </Select>
                <Input type="number" placeholder="عدد الأسئلة" value={aiCount} onChange={e => setAiCount(e.target.value)} />
                <Input placeholder="المستوى" value={aiLevel} onChange={e => setAiLevel(e.target.value)} />
                <Button onClick={generateAI} disabled={generating} className="w-full">
                  {generating ? 'جاري التوليد...' : 'توليد'}
                </Button>
              </div>
            </DialogContent>
          </Dialog>
          <div className="space-y-2">
            {exams.map(e => (
              <div key={e.id} className="flex items-center justify-between rounded-lg border border-slate-800 bg-slate-900 p-3">
                <div>
                  <span className="text-sm font-medium">{e.title}</span>
                  <span className="text-xs text-slate-500 mr-2">{e.subject?.name}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Button variant="ghost" size="icon" onClick={() => togglePublish(e.id, e.is_published)}>
                    {e.is_published ? <Eye className="h-4 w-4 text-emerald-400" /> : <EyeOff className="h-4 w-4 text-slate-500" />}
                  </Button>
                  <Link href={`/admin/exams/${e.id}`}><Button variant="ghost" size="sm">الأسئلة</Button></Link>
                  <Button variant="ghost" size="icon" className="text-red-400" onClick={() => remove(e.id)}><Trash2 className="h-4 w-4" /></Button>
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
