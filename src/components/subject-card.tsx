"use client"
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import Link from 'next/link'
import { BookOpen } from 'lucide-react'
import type { Subject } from '@/types'

interface SubjectCardProps {
  subject: Subject
}

export function SubjectCard({ subject }: SubjectCardProps) {
  return (
    <Link href={`/subjects/${subject.id}`}>
      <Card className="hover:border-indigo-500/50 transition-colors cursor-pointer h-full">
        <CardHeader className="pb-2">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-indigo-600/20 text-indigo-400">
              <BookOpen className="h-5 w-5" />
            </div>
            <CardTitle className="text-base">{subject.name}</CardTitle>
          </div>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-slate-400 line-clamp-2">{subject.description || 'استكشف الدروس والامتحانات'}</p>
        </CardContent>
      </Card>
    </Link>
  )
}
