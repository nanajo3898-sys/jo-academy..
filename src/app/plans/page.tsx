"use client"
import { useEffect, useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { PlanCard } from '@/components/plan-card'
import { motion } from 'framer-motion'
import { Target, Plus } from 'lucide-react'

export default function PlansPage() {
  const [plans, setPlans] = useState<any[]>([])
  const [title, setTitle] = useState('')
  const [target, setTarget] = useState('60')
  const supabase = createClient()

  async function load() {
    const { data: { user } } = await supabase.auth.getUser()
    const { data } = await supabase.from('study_plans').select('*').eq('user_id', user?.id).order('created_at', { ascending: false })
    setPlans(data || [])
  }

  useEffect(() => { load() }, [])

  async function add(e: React.FormEvent) {
    e.preventDefault()
    const { data: { user } } = await supabase.auth.getUser()
    await supabase.from('study_plans').insert({ user_id: user?.id, title, target_minutes: parseInt(target) })
    setTitle('')
    load()
  }

  return (
    <div className="min-h-screen bg-slate-950 flex flex-col">
      <Navbar />
      <main className="flex-1 pt-20 pb-8 px-4">
        <div className="mx-auto max-w-4xl">
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="mb-6">
            <h1 className="text-2xl font-bold text-white flex items-center gap-2"><Target className="h-6 w-6 text-indigo-400" /> خطط المذاكرة</h1>
          </motion.div>
          <Card className="mb-6">
            <CardContent className="p-4">
              <form onSubmit={add} className="flex gap-2">
                <Input placeholder="عنوان الخطة" value={title} onChange={e => setTitle(e.target.value)} className="flex-1" required />
                <Input type="number" placeholder="الدقائق المستهدفة" value={target} onChange={e => setTarget(e.target.value)} className="w-32" />
                <Button type="submit"><Plus className="h-4 w-4 ml-1" /> إضافة</Button>
              </form>
            </CardContent>
          </Card>
          <div className="grid gap-4 sm:grid-cols-2">
            {plans.map(p => <PlanCard key={p.id} plan={p} />)}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
