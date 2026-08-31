"use client"
import { useEffect, useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { motion } from 'framer-motion'
import { Users, Ban, UserCheck, Search } from 'lucide-react'

export default function AdminUsersPage() {
  const [users, setUsers] = useState<any[]>([])
  const [search, setSearch] = useState('')
  const supabase = createClient()

  async function load() {
    const { data } = await supabase.from('profiles').select('*').eq('role', 'student').order('created_at', { ascending: false })
    setUsers(data || [])
  }

  useEffect(() => { load() }, [])

  async function toggleBan(id: string, current: boolean) {
    await supabase.from('profiles').update({ is_banned: !current }).eq('id', id)
    if (!current) {
      const { data: { user } } = await supabase.auth.getUser()
      await supabase.from('community_bans').insert({ user_id: id, banned_by: user?.id, reason: 'تعليق من الأدمن' })
    } else {
      await supabase.from('community_bans').delete().eq('user_id', id)
    }
    load()
  }

  const filtered = users.filter(u => (u.full_name || '').toLowerCase().includes(search.toLowerCase()))

  return (
    <div className="min-h-screen bg-slate-950 flex flex-col">
      <Navbar />
      <main className="flex-1 pt-20 pb-8 px-4">
        <div className="mx-auto max-w-4xl">
          <motion.h1 initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-2xl font-bold text-white mb-6 flex items-center gap-2"><Users className="h-6 w-6 text-indigo-400" /> إدارة المستخدمين</motion.h1>
          <Card className="mb-6">
            <CardContent className="p-4">
              <div className="flex gap-2">
                <Search className="h-5 w-5 text-slate-500 mt-2.5" />
                <Input placeholder="بحث بالاسم..." value={search} onChange={e => setSearch(e.target.value)} className="flex-1" />
              </div>
            </CardContent>
          </Card>
          <div className="space-y-2">
            {filtered.map(u => (
              <div key={u.id} className={`flex items-center justify-between rounded-lg border p-3 ${u.is_banned ? 'border-red-800 bg-red-950/10' : 'border-slate-800 bg-slate-900'}`}>
                <div>
                  <span className="text-sm font-medium">{u.full_name || 'بدون اسم'}</span>
                  <p className="text-xs text-slate-500">{u.xp} XP | {u.phone_number || 'لا يوجد رقم'}</p>
                </div>
                <Button variant="ghost" size="sm" className={u.is_banned ? 'text-emerald-400' : 'text-red-400'} onClick={() => toggleBan(u.id, u.is_banned)}>
                  {u.is_banned ? <UserCheck className="h-4 w-4 ml-1" /> : <Ban className="h-4 w-4 ml-1" />}
                  {u.is_banned ? 'فك الحظر' : 'حظر'}
                </Button>
              </div>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
