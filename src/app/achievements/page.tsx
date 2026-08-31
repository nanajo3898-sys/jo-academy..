"use client"
import { useEffect, useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { motion } from 'framer-motion'
import { Trophy, Lock } from 'lucide-react'

export default function AchievementsPage() {
  const [badges, setBadges] = useState<any[]>([])
  const [userBadges, setUserBadges] = useState<string[]>([])
  const [profile, setProfile] = useState<any>(null)
  const supabase = createClient()

  useEffect(() => {
    async function load() {
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) return
      const { data: p } = await supabase.from('profiles').select('*').eq('id', user.id).single()
      setProfile(p)
      const { data: b } = await supabase.from('badges').select('*').order('required_xp')
      setBadges(b || [])
      const { data: ub } = await supabase.from('user_badges').select('badge_id').eq('user_id', user.id)
      setUserBadges((ub || []).map(x => x.badge_id))
    }
    load()
  }, [])

  return (
    <div className="min-h-screen bg-slate-950 flex flex-col">
      <Navbar />
      <main className="flex-1 pt-20 pb-8 px-4">
        <div className="mx-auto max-w-4xl">
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="mb-6">
            <h1 className="text-2xl font-bold text-white flex items-center gap-2"><Trophy className="h-6 w-6 text-amber-400" /> الإنجازات</h1>
            <p className="text-slate-400 mt-1">XP الحالي: {profile?.xp || 0}</p>
          </motion.div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {badges.map((b, i) => {
              const unlocked = userBadges.includes(b.id) || (profile?.xp || 0) >= b.required_xp
              return (
                <motion.div key={b.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}>
                  <Card className={`${unlocked ? 'border-amber-500/30 bg-amber-950/10' : 'border-slate-800 opacity-60'}`}>
                    <CardHeader className="pb-2">
                      <div className="flex items-center justify-between">
                        <CardTitle className="text-base">{b.title}</CardTitle>
                        {!unlocked && <Lock className="h-4 w-4 text-slate-600" />}
                      </div>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-slate-400">{b.description}</p>
                      <p className="text-xs text-amber-400 mt-2">مطلوب: {b.required_xp} XP</p>
                    </CardContent>
                  </Card>
                </motion.div>
              )
            })}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
