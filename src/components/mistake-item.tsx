"use client"
import { Card, CardContent } from '@/components/ui/card'
import { XCircle, CheckCircle } from 'lucide-react'
import type { Mistake } from '@/types'

interface MistakeItemProps {
  mistake: Mistake
}

export function MistakeItem({ mistake }: MistakeItemProps) {
  return (
    <Card className="border-red-500/20 bg-red-950/10">
      <CardContent className="p-4 space-y-2">
        <p className="text-sm font-medium text-slate-200">{mistake.question?.question_text || 'سؤال محذوف'}</p>
        <div className="flex items-center gap-2 text-sm">
          <XCircle className="h-4 w-4 text-red-400" />
          <span className="text-red-300">إجابتك: {mistake.user_answer}</span>
        </div>
        <div className="flex items-center gap-2 text-sm">
          <CheckCircle className="h-4 w-4 text-emerald-400" />
          <span className="text-emerald-300">الصحيحة: {mistake.correct_answer}</span>
        </div>
      </CardContent>
    </Card>
  )
}
