"use client"
import { useEffect, useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { motion } from 'framer-motion'
import { MessageCircle, Lock, Unlock, Ban, UserCheck } from 'lucide-react'

export default function AdminCommunityPage() {
  const [settings, setSettings] = useState<any>(null)
  const [bans, setBans] = useState<any[]>([])
  const supabase = createClient()

  async function load() {
    const { data: s } = await supabase.from('community_settings').select('*').single()
    setSettings(s)
    const { data: b } = await supabase.from('community_bans').select('*, user:profiles(full_name)').order('created_at', { ascending: false })
    setBans(b || [])
  }

  useEffect(() => { load() }, [])

  async function toggleLock() {
    await supabase.from('community_settings').update({ is_locked: !settings?.is_locked }).eq('id', settings.id)
    load()
  }

  async function unban(userId: string) {
    await supabase.from('community_bans').delete().eq('user_id', userId)
    await supabase.from('profiles').update({ is_banned: false }).eq('id', userId)
    load()
  }

  return (
    <div className="min-h-screen bg-slate-950 flex flex-col">
      <Navbar />
      <main className="flex-1 pt-20 pb-8 px-4">
        <div className="mx-auto max-w-4xl">
          <motion.h1 initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-2xl font-bold text-white mb-6 flex items-center gap-2"><MessageCircle className="h-6 w-6 text-emerald-400" /> إدارة المجتمع</motion.h1>
          <Card className="mb-6">
            <CardContent className="p-4 flex items-center justify-between">
              <div>
                <p className="font-medium">حالة الشات</p>
                <p className="text-sm text-slate-500">{settings?.is_locked ? 'مغلق' : 'مفتوح'}</p>
              </div>
              <Button onClick={toggleLock} variant={settings?.is_locked ? 'default' : 'destructive'}>
                {settings?.is_locked ? <Unlock className="h-4 w-4 ml-2" /> : <Lock className="h-4 w-4 ml-2" />}
                {settings?.is_locked ? 'فتح الشات' : 'قفل الشات'}
              </Button>
            </CardContent>
          </Card>
          <h2 className="text-lg font-bold text-white mb-3">المحظورين</h2>
          <div className="space-y-2">
            {bans.map(b => (
              <div key={b.id} className="flex items-center justify-between rounded-lg border border-slate-800 bg-slate-900 p-3">
                <span className="text-sm font-medium">{b.user?.full_name || b.user_id}</span>
                <Button variant="ghost" size="sm" className="text-emerald-400" onClick={() => unban(b.user_id)}><UserCheck className="h-4 w-4 ml-1" /> فك الحظر</Button>
              </div>
            ))}
            {bans.length === 0 && <p className="text-slate-500 text-sm">لا يوجد محظورين</p>}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
