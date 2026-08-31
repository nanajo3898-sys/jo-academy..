"use client"
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import Link from 'next/link'
import { Clock, FileText, Play } from 'lucide-react'
import type { Exam } from '@/types'

interface ExamCardProps {
  exam: Exam
  subjectName?: string
}

export function ExamCard({ exam, subjectName }: ExamCardProps) {
  const now = new Date()
  const start = exam.start_time ? new Date(exam.start_time) : null
  const end = exam.end_time ? new Date(exam.end_time) : null
  const isOpen = !start || !end || (now >= start && now <= end)
  const status = !exam.is_published ? 'مخفي' : isOpen ? 'متاح' : 'مغلق'
  const statusColor = !exam.is_published ? 'secondary' : isOpen ? 'default' : 'destructive'

  return (
    <Card className="hover:border-indigo-500/50 transition-colors">
      <CardHeader className="pb-2">
        <div className="flex items-center justify-between">
          <CardTitle className="text-base">{exam.title}</CardTitle>
          <Badge variant={statusColor as any}>{status}</Badge>
        </div>
        {subjectName && <p className="text-xs text-slate-500">{subjectName}</p>}
      </CardHeader>
      <CardContent className="space-y-3">
        <p className="text-sm text-slate-400 line-clamp-2">{exam.description || 'لا يوجد وصف'}</p>
        <div className="flex items-center gap-4 text-xs text-slate-500">
          <span className="flex items-center gap-1"><Clock className="h-3 w-3" /> {exam.duration_minutes} دقيقة</span>
        </div>
        <Link href={`/exams/${exam.id}`}>
          <Button className="w-full" disabled={!isOpen || !exam.is_published}>
            <Play className="h-4 w-4 ml-2" /> بدء الامتحان
          </Button>
        </Link>
      </CardContent>
    </Card>
  )
}
