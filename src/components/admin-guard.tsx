"use client"
import { useEffect, useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import { useRouter } from 'next/navigation'

export function AdminGuard({ children }: { children: React.ReactNode }) {
  const [ok, setOk] = useState(false)
  const router = useRouter()
  const supabase = createClient()

  useEffect(() => {
    async function check() {
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) { router.push('/'); return }
      const { data } = await supabase.from('profiles').select('role').eq('id', user.id).single()
      if (data?.role !== 'supervisor') { router.push('/dashboard'); return }
      setOk(true)
    }
    check()
  }, [])

  if (!ok) return <div className="flex h-screen items-center justify-center text-slate-500">جاري التحقق...</div>
  return <>{children}</>
}
