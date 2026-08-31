"use client"
import { useEffect, useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Trophy } from 'lucide-react'
import { motion } from 'framer-motion'

export function Leaderboard() {
  const [users, setUsers] = useState<any[]>([])
  const supabase = createClient()

  useEffect(() => {
    async function load() {
      const { data } = await supabase.from('profiles').select('id, full_name, xp, streak').eq('role', 'student').order('xp', { ascending: false }).limit(10)
      setUsers(data || [])
    }
    load()
  }, [])

  return (
    <Card>
      <CardHeader className="pb-2">
        <CardTitle className="flex items-center gap-2 text-base">
          <Trophy className="h-5 w-5 text-amber-400" /> ترتيب الطلاب
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        {users.map((u, i) => (
          <motion.div key={u.id} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.05 }} className="flex items-center gap-3 rounded-lg bg-slate-900/50 p-2">
            <span className={`flex h-6 w-6 items-center justify-center rounded-full text-xs font-bold ${i < 3 ? 'bg-amber-500/20 text-amber-400' : 'bg-slate-800 text-slate-500'}`}>{i + 1}</span>
            <Avatar className="h-8 w-8"><AvatarFallback className="bg-indigo-600 text-xs text-white">{u.full_name?.substring(0,2) || 'JO'}</AvatarFallback></Avatar>
            <div className="flex-1 min-w-0"><p className="text-sm font-medium text-slate-200 truncate">{u.full_name || 'طالب'}</p></div>
            <span className="text-xs font-bold text-indigo-400">{u.xp} XP</span>
          </motion.div>
        ))}
      </CardContent>
    </Card>
  )
}
