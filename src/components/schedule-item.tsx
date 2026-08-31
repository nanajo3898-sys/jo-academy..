"use client"
import { useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import { Button } from '@/components/ui/button'
import { CheckCircle2, Circle, Clock } from 'lucide-react'
import type { StudySchedule } from '@/types'

interface ScheduleItemProps {
  item: StudySchedule
  onUpdate: () => void
}

export function ScheduleItem({ item, onUpdate }: ScheduleItemProps) {
  const [loading, setLoading] = useState(false)
  const supabase = createClient()

  async function toggle() {
    setLoading(true)
    await supabase.from('study_schedule').update({ completed: !item.completed }).eq('id', item.id)
    setLoading(false)
    onUpdate()
  }

  const days = ['الأحد', 'الإثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت']

  return (
    <div className={`flex items-center gap-3 rounded-lg border p-3 ${item.completed ? 'border-emerald-800 bg-emerald-950/20' : 'border-slate-700 bg-slate-900'}`}>
      <Button variant="ghost" size="icon" className="h-8 w-8" onClick={toggle} disabled={loading}>
        {item.completed ? <CheckCircle2 className="h-5 w-5 text-emerald-400" /> : <Circle className="h-5 w-5 text-slate-500" />}
      </Button>
      <div className="flex-1">
        <p className={`text-sm font-medium ${item.completed ? 'text-emerald-300 line-through' : 'text-slate-200'}`}>{item.title}</p>
        <p className="text-xs text-slate-500 flex items-center gap-1"><Clock className="h-3 w-3" /> {days[item.day_of_week]} | {item.start_time} - {item.end_time}</p>
      </div>
    </div>
  )
}
