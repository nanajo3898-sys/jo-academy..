"use client"
import { useEffect, useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Select } from '@/components/ui/select'
import { ScheduleItem } from '@/components/schedule-item'
import { motion } from 'framer-motion'
import { Calendar, Plus } from 'lucide-react'

export default function SchedulePage() {
  const [items, setItems] = useState<any[]>([])
  const [title, setTitle] = useState('')
  const [day, setDay] = useState('0')
  const [start, setStart] = useState('08:00')
  const [end, setEnd] = useState('09:00')
  const supabase = createClient()

  async function load() {
    const { data: { user } } = await supabase.auth.getUser()
    const { data } = await supabase.from('study_schedule').select('*').eq('user_id', user?.id).order('day_of_week')
    setItems(data || [])
  }

  useEffect(() => { load() }, [])

  async function add(e: React.FormEvent) {
    e.preventDefault()
    const { data: { user } } = await supabase.auth.getUser()
    await supabase.from('study_schedule').insert({
      user_id: user?.id, title, day_of_week: parseInt(day), start_time: start, end_time: end
    })
    setTitle('')
    load()
  }

  const days = ['الأحد', 'الإثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت']

  return (
    <div className="min-h-screen bg-slate-950 flex flex-col">
      <Navbar />
      <main className="flex-1 pt-20 pb-8 px-4">
        <div className="mx-auto max-w-3xl">
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="mb-6">
            <h1 className="text-2xl font-bold text-white flex items-center gap-2"><Calendar className="h-6 w-6 text-indigo-400" /> جدول المذاكرة</h1>
          </motion.div>
          <Card className="mb-6">
            <CardContent className="p-4">
              <form onSubmit={add} className="grid gap-3 sm:grid-cols-5 items-end">
                <div className="sm:col-span-2"><Input placeholder="عنوان المذاكرة" value={title} onChange={e => setTitle(e.target.value)} required /></div>
                <Select value={day} onChange={e => setDay(e.target.value)}>
                  {days.map((d, i) => <option key={i} value={i}>{d}</option>)}
                </Select>
                <Input type="time" value={start} onChange={e => setStart(e.target.value)} />
                <Input type="time" value={end} onChange={e => setEnd(e.target.value)} />
                <Button type="submit" className="sm:col-span-5"><Plus className="h-4 w-4 ml-1" /> إضافة</Button>
              </form>
            </CardContent>
          </Card>
          <div className="space-y-2">
            {items.map(item => <ScheduleItem key={item.id} item={item} onUpdate={load} />)}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
