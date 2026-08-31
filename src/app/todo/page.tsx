"use client"
import { useEffect, useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { TodoItem } from '@/components/todo-item'
import { motion } from 'framer-motion'
import { CheckSquare, Plus } from 'lucide-react'

export default function TodoPage() {
  const [tasks, setTasks] = useState<any[]>([])
  const [newTask, setNewTask] = useState('')
  const supabase = createClient()

  async function load() {
    const { data: { user } } = await supabase.auth.getUser()
    const { data } = await supabase.from('tasks').select('*').eq('user_id', user?.id).order('created_at', { ascending: false })
    setTasks(data || [])
  }

  useEffect(() => { load() }, [])

  async function add(e: React.FormEvent) {
    e.preventDefault()
    if (!newTask.trim()) return
    const { data: { user } } = await supabase.auth.getUser()
    await supabase.from('tasks').insert({ user_id: user?.id, title: newTask })
    setNewTask('')
    load()
  }

  return (
    <div className="min-h-screen bg-slate-950 flex flex-col">
      <Navbar />
      <main className="flex-1 pt-20 pb-8 px-4">
        <div className="mx-auto max-w-2xl">
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="mb-6">
            <h1 className="text-2xl font-bold text-white flex items-center gap-2"><CheckSquare className="h-6 w-6 text-indigo-400" /> قائمة المهام</h1>
          </motion.div>
          <Card>
            <CardContent className="p-4 space-y-3">
              <form onSubmit={add} className="flex gap-2">
                <Input placeholder="مهمة جديدة..." value={newTask} onChange={e => setNewTask(e.target.value)} className="flex-1" />
                <Button type="submit"><Plus className="h-4 w-4 ml-1" /> إضافة</Button>
              </form>
              <div className="space-y-2">
                {tasks.map(t => <TodoItem key={t.id} task={t} onUpdate={load} />)}
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
      <Footer />
    </div>
  )
}
