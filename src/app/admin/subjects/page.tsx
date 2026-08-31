"use client"
import { useEffect, useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { motion } from 'framer-motion'
import { Plus, Trash2, BookOpen } from 'lucide-react'

export default function AdminSubjectsPage() {
  const [subjects, setSubjects] = useState<any[]>([])
  const [name, setName] = useState('')
  const [desc, setDesc] = useState('')
  const supabase = createClient()

  async function load() {
    const { data } = await supabase.from('subjects').select('*').order('order_index')
    setSubjects(data || [])
  }

  useEffect(() => { load() }, [])

  async function add(e: React.FormEvent) {
    e.preventDefault()
    await supabase.from('subjects').insert({ name, description: desc })
    setName(''); setDesc('')
    load()
  }

  async function remove(id: string) {
    await supabase.from('subjects').delete().eq('id', id)
    load()
  }

  return (
    <div className="min-h-screen bg-slate-950 flex flex-col">
      <Navbar />
      <main className="flex-1 pt-20 pb-8 px-4">
        <div className="mx-auto max-w-4xl">
          <motion.h1 initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-2xl font-bold text-white mb-6 flex items-center gap-2"><BookOpen className="h-6 w-6 text-indigo-400" /> إدارة المواد</motion.h1>
          <Card className="mb-6">
            <CardContent className="p-4">
              <form onSubmit={add} className="flex gap-2">
                <Input placeholder="اسم المادة" value={name} onChange={e => setName(e.target.value)} required />
                <Input placeholder="وصف (اختياري)" value={desc} onChange={e => setDesc(e.target.value)} />
                <Button type="submit"><Plus className="h-4 w-4" /></Button>
              </form>
            </CardContent>
          </Card>
          <div className="space-y-2">
            {subjects.map(s => (
              <div key={s.id} className="flex items-center justify-between rounded-lg border border-slate-800 bg-slate-900 p-3">
                <span className="text-sm font-medium">{s.name}</span>
                <Button variant="ghost" size="icon" className="text-red-400" onClick={() => remove(s.id)}><Trash2 className="h-4 w-4" /></Button>
              </div>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
