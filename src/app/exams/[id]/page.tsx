"use client"
import { useEffect, useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { motion } from 'framer-motion'
import { Clock, Trophy, CheckCircle, XCircle, FileBadge, Users } from 'lucide-react'
import { useParams } from 'next/navigation'
import { generateReference } from '@/lib/utils'

export default function ExamDetailPage() {
  const { id } = useParams()
  const [exam, setExam] = useState<any>(null)
  const [questions, setQuestions] = useState<any[]>([])
  const [answers, setAnswers] = useState<Record<string, string>>({})
  const [submitted, setSubmitted] = useState(false)
  const [result, setResult] = useState<any>(null)
  const [timeLeft, setTimeLeft] = useState(0)
  const [leaderboard, setLeaderboard] = useState<any[]>([])
  const supabase = createClient()

  useEffect(() => {
    async function load() {
      const { data: e } = await supabase.from('exams').select('*').eq('id', id).single()
      setExam(e)
      const { data: q } = await supabase.from('questions').select('*').eq('exam_id', id).order('order_index')
      setQuestions(q || [])
      if (e?.duration_minutes) setTimeLeft(e.duration_minutes * 60)
      const { data: l } = await supabase.from('exam_attempts').select('*, user:profiles(full_name, xp)').eq('exam_id', id).order('percentage', { ascending: false }).limit(10)
      setLeaderboard(l || [])
    }
    load()
  }, [id])

  useEffect(() => {
    if (submitted || timeLeft <= 0) return
    const timer = setInterval(() => setTimeLeft(t => t - 1), 1000)
    return () => clearInterval(timer)
  }, [submitted, timeLeft])

  async function submit() {
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) return
    let score = 0
    const mistakes: any[] = []
    questions.forEach(q => {
      if (answers[q.id] === q.correct_answer) score++
      else mistakes.push({ user_id: user.id, exam_id: id, question_id: q.id, user_answer: answers[q.id] || '', correct_answer: q.correct_answer })
    })
    const total = questions.length
    const percentage = total > 0 ? Math.round((score / total) * 100) : 0
    const { data: attempt } = await supabase.from('exam_attempts').insert({
      user_id: user.id, exam_id: id as string, score, total, percentage, answers
    }).select().single()
    if (mistakes.length > 0) await supabase.from('mistakes').insert(mistakes)
    if (percentage === 100) {
      await supabase.from('certificates').insert({
        user_id: user.id, exam_id: id as string, title: `شهادة ${exam?.title}`, reference_code: generateReference(), score: percentage
      })
    }
    await supabase.rpc('record_study', { user_id: user.id, minutes: exam?.duration_minutes || 0 })
    setResult({ score, total, percentage })
    setSubmitted(true)
  }

  const formatTime = (s: number) => `${Math.floor(s/60)}:${(s%60).toString().padStart(2,'0')}`

  if (submitted && result) {
    return (
      <div className="min-h-screen bg-slate-950 flex flex-col">
        <Navbar />
        <main className="flex-1 pt-20 pb-8 px-4">
          <div className="mx-auto max-w-2xl">
            <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="text-center space-y-6">
              <div className={`inline-flex h-24 w-24 items-center justify-center rounded-full ${result.percentage >= 80 ? 'bg-emerald-500/20' : result.percentage >= 50 ? 'bg-amber-500/20' : 'bg-red-500/20'}`}>
                <span className={`text-3xl font-bold ${result.percentage >= 80 ? 'text-emerald-400' : result.percentage >= 50 ? 'text-amber-400' : 'text-red-400'}`}>{result.percentage}%</span>
              </div>
              <h1 className="text-2xl font-bold text-white">نتيجة الامتحان</h1>
              <p className="text-slate-400">صحيحة: {result.score} من {result.total}</p>
              {result.percentage === 100 && (
                <div className="rounded-xl border border-amber-500/30 bg-amber-950/20 p-4">
                  <FileBadge className="mx-auto h-8 w-8 text-amber-400 mb-2" />
                  <p className="text-amber-300 font-bold">مبروك! حصلت على الشهادة!</p>
                </div>
              )}
              <Card>
                <CardHeader className="pb-2"><CardTitle className="text-base flex items-center gap-2"><Users className="h-4 w-4 text-indigo-400" /> ترتيب الطلاب في هذا الامتحان</CardTitle></CardHeader>
                <CardContent className="space-y-2">
                  {leaderboard.map((l, i) => (
                    <div key={l.id} className={`flex items-center gap-3 rounded-lg p-2 ${l.user_id === result.user_id ? 'bg-indigo-600/20' : 'bg-slate-900'}`}>
                      <span className="text-sm font-bold text-slate-500">#{i+1}</span>
                      <span className="text-sm flex-1">{l.user?.full_name || 'طالب'}</span>
                      <span className="text-sm font-bold text-indigo-400">{l.percentage}%</span>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </main>
        <Footer />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-slate-950 flex flex-col">
      <Navbar />
      <main className="flex-1 pt-20 pb-8 px-4">
        <div className="mx-auto max-w-3xl space-y-4">
          <div className="flex items-center justify-between">
            <h1 className="text-xl font-bold text-white">{exam?.title}</h1>
            <div className="flex items-center gap-2 text-amber-400">
              <Clock className="h-5 w-5" />
              <span className="font-mono text-lg">{formatTime(timeLeft)}</span>
            </div>
          </div>
          {questions.map((q, i) => (
            <motion.div key={q.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.03 }}>
              <Card>
                <CardHeader className="pb-2"><CardTitle className="text-sm font-medium">{i+1}. {q.question_text}</CardTitle></CardHeader>
                <CardContent className="space-y-2">
                  {q.options.map((opt: string, idx: number) => (
                    <button key={idx} onClick={() => setAnswers({...answers, [q.id]: opt})} className={`w-full rounded-lg border p-3 text-right text-sm transition-colors ${answers[q.id] === opt ? 'border-indigo-600 bg-indigo-600/20 text-indigo-300' : 'border-slate-700 bg-slate-900 text-slate-300 hover:bg-slate-800'}`}>
                      {opt}
                    </button>
                  ))}
                </CardContent>
              </Card>
            </motion.div>
          ))}
          <Button onClick={submit} className="w-full" size="lg">تسليم الامتحان</Button>
        </div>
      </main>
      <Footer />
    </div>
  )
}
