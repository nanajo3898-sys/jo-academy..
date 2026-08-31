"use client"
import { useEffect, useState, useRef } from 'react'
import { createClient } from '@/lib/supabase/client'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { ChatMessage } from '@/components/chat-message'
import { motion } from 'framer-motion'
import { MessageCircle, Send, Lock, ShieldAlert } from 'lucide-react'

export default function CommunityPage() {
  const [messages, setMessages] = useState<any[]>([])
  const [content, setContent] = useState('')
  const [settings, setSettings] = useState<any>(null)
  const [profile, setProfile] = useState<any>(null)
  const scrollRef = useRef<HTMLDivElement>(null)
  const supabase = createClient()

  useEffect(() => {
    async function load() {
      const { data: { user } } = await supabase.auth.getUser()
      if (user) {
        const { data: p } = await supabase.from('profiles').select('*').eq('id', user.id).single()
        setProfile(p)
      }
      const { data: s } = await supabase.from('community_settings').select('*').single()
      setSettings(s)
      const { data: m } = await supabase.from('community_messages').select('*, user:profiles(full_name)').order('created_at', { ascending: true }).limit(100)
      setMessages(m || [])
    }
    load()
    const channel = supabase.channel('community').on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'community_messages' }, (payload: any) => {
      setMessages(prev => [...prev, payload.new])
    }).subscribe()
    return () => { supabase.removeChannel(channel) }
  }, [])

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' })
  }, [messages])

  async function send(e: React.FormEvent) {
    e.preventDefault()
    if (!content.trim()) return
    const urlRegex = /(https?:\/\/[^\s]+)/g
    if (urlRegex.test(content) && profile?.role !== 'supervisor') {
      alert('ممنوع إرسال الروابط في المجتمع')
      return
    }
    const { data: { user } } = await supabase.auth.getUser()
    await supabase.from('community_messages').insert({ user_id: user?.id, content })
    setContent('')
  }

  if (settings?.is_locked && profile?.role !== 'supervisor') {
    return (
      <div className="min-h-screen bg-slate-950 flex flex-col">
        <Navbar />
        <main className="flex-1 pt-20 pb-8 px-4 flex items-center justify-center">
          <div className="text-center">
            <Lock className="mx-auto h-12 w-12 text-slate-600 mb-4" />
            <h1 className="text-xl font-bold text-white">المجتمع مغلق حالياً</h1>
            <p className="text-slate-500">تم قفل الشات من قبل الإدارة.</p>
          </div>
        </main>
        <Footer />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-slate-950 flex flex-col">
      <Navbar />
      <main className="flex-1 pt-20 pb-8 px-4">
        <div className="mx-auto max-w-3xl h-[calc(100vh-8rem)] flex flex-col">
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="mb-4">
            <h1 className="text-2xl font-bold text-white flex items-center gap-2"><MessageCircle className="h-6 w-6 text-emerald-400" /> المجتمع الطلابي</h1>
          </motion.div>
          <Card className="flex-1 flex flex-col overflow-hidden">
            <CardContent className="flex-1 flex flex-col p-0">
              <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-3">
                {messages.map(m => (
                  <ChatMessage key={m.id} message={m} isMe={m.user_id === profile?.id} />
                ))}
              </div>
              <form onSubmit={send} className="border-t border-slate-800 p-3 flex gap-2">
                <Input placeholder="اكتب رسالتك..." value={content} onChange={e => setContent(e.target.value)} className="flex-1" />
                <Button type="submit" size="icon"><Send className="h-4 w-4" /></Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </main>
      <Footer />
    </div>
  )
}
