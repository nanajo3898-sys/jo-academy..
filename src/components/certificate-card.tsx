"use client"
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { FileBadge, Calendar } from 'lucide-react'
import { formatDate } from '@/lib/utils'
import type { Certificate } from '@/types'

interface CertificateCardProps {
  certificate: Certificate
}

export function CertificateCard({ certificate }: CertificateCardProps) {
  return (
    <Card className="border-amber-500/30 bg-amber-950/10">
      <CardHeader className="pb-2">
        <div className="flex items-center gap-2">
          <FileBadge className="h-5 w-5 text-amber-400" />
          <CardTitle className="text-base text-amber-100">{certificate.title}</CardTitle>
        </div>
      </CardHeader>
      <CardContent className="space-y-2">
        <p className="text-sm text-slate-400">الرقم المرجعي: <span className="font-mono text-slate-300">{certificate.reference_code}</span></p>
        <p className="text-sm text-slate-400">الدرجة: <span className="font-bold text-indigo-400">{certificate.score}%</span></p>
        <p className="flex items-center gap-1 text-xs text-slate-500"><Calendar className="h-3 w-3" /> {formatDate(certificate.issued_at)}</p>
      </CardContent>
    </Card>
  )
}
