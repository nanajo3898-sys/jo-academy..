"use client"
import { useEffect, useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { motion } from 'framer-motion'
import { User, Phone, Save } from 'lucide-react'

export default function ProfilePage() {
  const [profile, setProfile] = useState<any>(null)
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [saving, setSaving] = useState(false)
  const supabase = createClient()

  useEffect(() => {
    async function load() {
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) return
      const { data } = await supabase.from('profiles').select('*').eq('id', user.id).single()
      setProfile(data)
      setName(data?.full_name || '')
      setPhone(data?.phone_number || '')
    }
    load()
  }, [])

  async function save() {
    setSaving(true)
    const { data: { user } } = await supabase.auth.getUser()
    await supabase.from('profiles').update({ full_name: name, phone_number: phone }).eq('id', user?.id)
    setSaving(false)
  }

  return (
    <div className="min-h-screen bg-slate-950 flex flex-col">
      <Navbar />
      <main className="flex-1 pt-20 pb-8 px-4">
        <div className="mx-auto max-w-2xl">
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="mb-6 text-center">
            <Avatar className="mx-auto h-20 w-20 mb-4"><AvatarFallback className="bg-indigo-600 text-2xl text-white">{name?.substring(0,2) || 'JO'}</AvatarFallback></Avatar>
            <h1 className="text-2xl font-bold text-white">{profile?.full_name || 'طالب'}</h1>
            <p className="text-slate-500">{profile?.xp || 0} XP | {profile?.streak || 0} يوم متتالي</p>
          </motion.div>
          <Card>
            <CardHeader className="pb-2"><CardTitle className="text-base flex items-center gap-2"><User className="h-4 w-4 text-indigo-400" /> تعديل البيانات</CardTitle></CardHeader>
            <CardContent className="space-y-4">
              <div>
                <label className="text-sm text-slate-400 mb-1 block">الاسم</label>
                <Input value={name} onChange={e => setName(e.target.value)} />
              </div>
              <div>
                <label className="text-sm text-slate-400 mb-1 block flex items-center gap-1"><Phone className="h-3 w-3" /> رقم الهاتف</label>
                <Input value={phone} onChange={e => setPhone(e.target.value)} placeholder="01xxxxxxxxx" />
              </div>
              <Button onClick={save} disabled={saving} className="w-full"><Save className="h-4 w-4 ml-2" /> {saving ? 'جاري الحفظ...' : 'حفظ التغييرات'}</Button>
            </CardContent>
          </Card>
        </div>
      </main>
      <Footer />
    </div>
  )
}
