"use client"
import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
import { Button } from '@/components/ui/button'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Menu, X, LogOut, User, LayoutDashboard, BookOpen, FileText, Trophy,
  MessageCircle, CheckSquare, Award, FileBadge, Settings, GraduationCap,
  Shield, ExternalLink
} from 'lucide-react'

const navLinks = [
  { href: '/dashboard', label: 'الرئيسية', icon: LayoutDashboard },
  { href: '/subjects', label: 'المواد', icon: BookOpen },
  { href: '/exams', label: 'الامتحانات', icon: FileText },
  { href: '/camps', label: 'المعسكرات', icon: GraduationCap },
  { href: '/community', label: 'المجتمع', icon: MessageCircle },
  { href: '/todo', label: 'المهام', icon: CheckSquare },
  { href: '/achievements', label: 'الإنجازات', icon: Trophy },
  { href: '/certificates', label: 'الشهادات', icon: FileBadge },
  { href: '/schedule', label: 'الجدول', icon: Award },
  { href: '/plans', label: 'الخطط', icon: Settings },
]

export function Navbar() {
  const [open, setOpen] = useState(false)
  const [user, setUser] = useState<any>(null)
  const [profile, setProfile] = useState<any>(null)
  const pathname = usePathname()
  const supabase = createClient()

  useEffect(() => {
    async function load() {
      const { data: { user } } = await supabase.auth.getUser()
      setUser(user)
      if (user) {
        const { data } = await supabase.from('profiles').select('*').eq('id', user.id).single()
        setProfile(data)
      }
    }
    load()
  }, [])

  async function logout() {
    await supabase.auth.signOut()
    window.location.href = '/'
  }

  const isAdmin = profile?.role === 'supervisor'

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 z-40 border-b border-slate-800 bg-slate-950/80 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4">
          <div className="flex items-center gap-3">
            <button onClick={() => setOpen(!open)} className="lg:hidden text-slate-300">
              {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
            <Link href="/dashboard" className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-600 font-bold text-white">JO</div>
              <span className="hidden text-lg font-bold text-white sm:inline">JO Academy</span>
            </Link>
          </div>
          <div className="hidden items-center gap-4 lg:flex">
            <a href="https://whatsapp.com/channel/0029VbBz2Zb8vd1Velf6gm35" target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 text-sm text-emerald-400 hover:text-emerald-300 transition-colors">
              <ExternalLink className="h-4 w-4" /> قناة الواتساب
            </a>
            {isAdmin && (
              <Link href="/admin" className="flex items-center gap-1.5 rounded-lg bg-amber-600/20 px-3 py-1.5 text-sm font-medium text-amber-400 hover:bg-amber-600/30">
                <Shield className="h-4 w-4" /> لوحة التحكم
              </Link>
            )}
            <div className="flex items-center gap-3 border-l border-slate-800 pl-4">
              <Avatar className="h-8 w-8 border border-slate-700">
                <AvatarFallback className="bg-indigo-600 text-xs text-white">
                  {profile?.full_name?.substring(0,2) || 'JO'}
                </AvatarFallback>
              </Avatar>
              <div className="hidden flex-col md:flex">
                <span className="text-sm font-medium text-slate-200">{profile?.full_name || 'طالب'}</span>
                <span className="text-xs text-slate-500">{profile?.xp || 0} XP</span>
              </div>
              <Button variant="ghost" size="icon" className="text-slate-400 hover:text-red-400" onClick={logout}>
                <LogOut className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </nav>
      <AnimatePresence>
        {open && (
          <motion.aside initial={{ x: -300 }} animate={{ x: 0 }} exit={{ x: -300 }} className="fixed inset-y-0 left-0 z-50 w-64 border-r border-slate-800 bg-slate-950 pt-16 lg:hidden">
            <div className="space-y-1 p-4">
              {navLinks.map(link => {
                const Icon = link.icon
                const active = pathname === link.href
                return (
                  <Link key={link.href} href={link.href} onClick={() => setOpen(false)} className={`flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors ${active ? 'bg-indigo-600/20 text-indigo-400' : 'text-slate-400 hover:bg-slate-900 hover:text-slate-200'}`}>
                    <Icon className="h-4 w-4" /> {link.label}
                  </Link>
                )
              })}
              {isAdmin && (
                <Link href="/admin" onClick={() => setOpen(false)} className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-amber-400 hover:bg-amber-600/20">
                  <Shield className="h-4 w-4" /> لوحة التحكم
                </Link>
              )}
              <a href="https://whatsapp.com/channel/0029VbBz2Zb8vd1Velf6gm35" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-emerald-400 hover:bg-emerald-900/20">
                <ExternalLink className="h-4 w-4" /> قناة الواتساب
              </a>
              <button onClick={logout} className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-red-400 hover:bg-red-900/20">
                <LogOut className="h-4 w-4" /> تسجيل الخروج
              </button>
            </div>
          </motion.aside>
        )}
      </AnimatePresence>
    </>
  )
}
