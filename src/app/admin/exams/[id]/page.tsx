"use client"
import { useEffect, useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { motion } from 'framer-motion'
import { Plus, Trash2 } from 'lucide-react'
import { useParams } from 'next/navigation'

export default function AdminExamQuestionsPage() {
  const { id } = useParams()
  const [questions, setQuestions] = useState<any[]>([])
  const [text, setText] = useState('')
  const [opts, setOpts] = useState(['', '', '', ''])
  const [correct, setCorrect] = useState('')
  const supabase = createClient()

  async function load() {
    const { data } = await supabase.from('questions').select('*').eq('exam_id', id).order('order_index')
    setQuestions(data || [])
  }

  useEffect(() => { load() }, [id])

  async function add(e: React.FormEvent) {
    e.preventDefault()
    await supabase.from('questions').insert({
      exam_id: id as string, question_text: text, options: opts, correct_answer: correct, order_index: questions.length
    })
    setText(''); setOpts(['', '', '', '']); setCorrect('')
    load()
  }

  async function remove(qid: string) {
    await supabase.from('questions').delete().eq('id', qid)
    load()
  }

  return (
    <div className="min-h-screen bg-slate-950 flex flex-col">
      <Navbar />
      <main className="flex-1 pt-20 pb-8 px-4">
        <div className="mx-auto max-w-4xl">
          <motion.h1 initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-2xl font-bold text-white mb-6">إدارة الأسئلة</motion.h1>
          <Card className="mb-6">
            <CardContent className="p-4 space-y-3">
              <form onSubmit={add}>
                <Input placeholder="نص السؤال" value={text} onChange={e => setText(e.target.value)} className="mb-2" required />
                <div className="grid grid-cols-2 gap-2 mb-2">
                  {opts.map((o, i) => (
                    <Input key={i} placeholder={`الاختيار ${i+1}`} value={o} onChange={e => {
                      const newOpts = [...opts]; newOpts[i] = e.target.value; setOpts(newOpts)
                    }} required />
                  ))}
                </div>
                <Input placeholder="الإجابة الصحيحة (يجب تطابق واحد من الاختيارات)" value={correct} onChange={e => setCorrect(e.target.value)} className="mb-2" required />
                <Button type="submit"><Plus className="h-4 w-4 ml-1" /> إضافة سؤال</Button>
              </form>
            </CardContent>
          </Card>
          <div className="space-y-2">
            {questions.map((q, i) => (
              <div key={q.id} className="rounded-lg border border-slate-800 bg-slate-900 p-3">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium">{i+1}. {q.question_text}</span>
                  <Button variant="ghost" size="icon" className="text-red-400" onClick={() => remove(q.id)}><Trash2 className="h-4 w-4" /></Button>
                </div>
                <div className="text-xs text-slate-500">{q.options?.join(' | ')}</div>
              </div>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
