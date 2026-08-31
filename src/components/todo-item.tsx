"use client"
import { useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import { Button } from '@/components/ui/button'
import { Trash2 } from 'lucide-react'
import type { Task } from '@/types'

function CheckboxSimple({ checked, onChange }: { checked: boolean; onChange: (v: boolean) => void }) {
  return (
    <button onClick={() => onChange(!checked)} className={`flex h-5 w-5 items-center justify-center rounded border ${checked ? 'bg-indigo-600 border-indigo-600' : 'border-slate-600 bg-transparent'}`}>
      {checked && <svg className="h-3 w-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" /></svg>}
    </button>
  )
}

interface TodoItemProps {
  task: Task
  onUpdate: () => void
}

export function TodoItem({ task, onUpdate }: TodoItemProps) {
  const [loading, setLoading] = useState(false)
  const supabase = createClient()

  async function toggle() {
    setLoading(true)
    await supabase.from('tasks').update({ completed: !task.completed }).eq('id', task.id)
    setLoading(false)
    onUpdate()
  }

  async function remove() {
    setLoading(true)
    await supabase.from('tasks').delete().eq('id', task.id)
    setLoading(false)
    onUpdate()
  }

  return (
    <div className={`flex items-center gap-3 rounded-lg border p-3 transition-colors ${task.completed ? 'border-slate-800 bg-slate-900/30' : 'border-slate-700 bg-slate-900'}`}>
      <CheckboxSimple checked={task.completed} onChange={toggle} />
      <span className={`flex-1 text-sm ${task.completed ? 'text-slate-500 line-through' : 'text-slate-200'}`}>{task.title}</span>
      <Button variant="ghost" size="icon" className="h-8 w-8 text-slate-500 hover:text-red-400" onClick={remove} disabled={loading}>
        <Trash2 className="h-4 w-4" />
      </Button>
    </div>
  )
}
