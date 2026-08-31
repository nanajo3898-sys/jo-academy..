"use client"
import { useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { motion } from 'framer-motion'
import { BookOpen, Trophy, Users, Zap, GraduationCap, Shield } from 'lucide-react'

export default function LandingPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [name, setName] = useState('')
  const [mode, setMode] = useState<'login' | 'register'>('login')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const supabase = createClient()

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    setError('')
    if (mode === 'login') {
      const { error } = await supabase.auth.signInWithPassword({ email, password })
      if (error) setError(error.message)
      else window.location.href = '/dashboard'
    } else {
      const { error } = await supabase.auth.signUp({ email, password, options: { data: { full_name: name } } })
      if (error) setError(error.message)
      else window.location.href = '/dashboard'
    }
    setLoading(false)
  }

  return (
    <div className="min-h-screen bg-slate-950">
      <header className="border-b border-slate-800 bg-slate-950/80 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-600 font-bold text-white">JO</div>
            <span className="text-lg font-bold text-white">JO Academy</span>
          </div>
          <a href="https://whatsapp.com/channel/0029VbBz2Zb8vd1Velf6gm35" target="_blank" rel="noopener noreferrer" className="text-sm text-emerald-400 hover:text-emerald-300 flex items-center gap-1">
            <Users className="h-4 w-4" /> قناة الواتساب
          </a>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-12">
        <div className="grid gap-12 lg:grid-cols-2 items-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <div className="inline-flex items-center gap-2 rounded-full bg-indigo-600/20 px-4 py-1.5 text-sm font-medium text-indigo-400 mb-6">
              <Zap className="h-4 w-4" /> منصة التعليم الذكي
            </div>
            <h1 className="text-4xl font-bold text-white leading-tight mb-4">
              تعلم بذكاء،<br />احصل على <span className="text-indigo-400">JO</span> شهادتك
            </h1>
            <p className="text-lg text-slate-400 mb-8">منصة متكاملة للثانوية العامة مع امتحانات ذكية، معسكرات مذاكرة، مجتمع طلابي، وتصحيح تلقائي فوري.</p>
            <div className="grid grid-cols-2 gap-4">
              {[
                { icon: BookOpen, text: 'مواد دراسية متكاملة' },
                { icon: Trophy, text: 'نظام نقاط وإنجازات' },
                { icon: Users, text: 'مجتمع طلابي تفاعلي' },
                { icon: Shield, text: 'حماية وأمان قوي' },
              ].map((f, i) => (
                <motion.div key={i} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.1 }} className="flex items-center gap-2 text-slate-300">
                  <f.icon className="h-5 w-5 text-indigo-400" /> {f.text}
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="rounded-2xl border border-slate-800 bg-slate-900/50 p-8">
            <div className="mb-6 flex gap-2">
              <button onClick={() => setMode('login')} className={`flex-1 rounded-lg py-2 text-sm font-medium transition-colors ${mode === 'login' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:bg-slate-800'}`}>تسجيل الدخول</button>
              <button onClick={() => setMode('register')} className={`flex-1 rounded-lg py-2 text-sm font-medium transition-colors ${mode === 'register' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:bg-slate-800'}`}>حساب جديد</button>
            </div>
            <form onSubmit={handleSubmit} className="space-y-4">
              {mode === 'register' && <Input placeholder="الاسم الكامل" value={name} onChange={e => setName(e.target.value)} required />}
              <Input type="email" placeholder="البريد الإلكتروني" value={email} onChange={e => setEmail(e.target.value)} required />
              <Input type="password" placeholder="كلمة المرور" value={password} onChange={e => setPassword(e.target.value)} required />
              {error && <p className="text-sm text-red-400">{error}</p>}
              <Button type="submit" className="w-full" disabled={loading}>
                {loading ? 'جاري التحميل...' : mode === 'login' ? 'دخول' : 'إنشاء حساب'}
              </Button>
            </form>
          </motion.div>
        </div>
      </main>
    </div>
  )
}
