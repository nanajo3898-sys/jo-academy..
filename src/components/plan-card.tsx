"use client"
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { ProgressBar } from '@/components/progress-bar'
import { Target, Calendar } from 'lucide-react'
import { formatDate } from '@/lib/utils'
import type { StudyPlan } from '@/types'

interface PlanCardProps {
  plan: StudyPlan
}

export function PlanCard({ plan }: PlanCardProps) {
  const pct = Math.round((plan.completed_minutes / plan.target_minutes) * 100)
  return (
    <Card>
      <CardHeader className="pb-2">
        <CardTitle className="text-base flex items-center gap-2">
          <Target className="h-4 w-4 text-indigo-400" /> {plan.title}
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        <p className="text-sm text-slate-400">{plan.description || 'خطة مذاكرة'}</p>
        <ProgressBar current={plan.completed_minutes} max={plan.target_minutes} label="الدقائق" />
        {plan.deadline && <p className="text-xs text-slate-500 flex items-center gap-1"><Calendar className="h-3 w-3" /> ينتهي: {formatDate(plan.deadline)}</p>}
      </CardContent>
    </Card>
  )
}
