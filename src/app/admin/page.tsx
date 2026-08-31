"use client"
import { useEffect, useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { Users, BookOpen, FileText, GraduationCap, MessageCircle, Shield } from 'lucide-react'

export default function AdminDashboardPage() {
  const [stats, setStats] = useState({ students: 0, subjects: 0, exams: 0, camps: 0 })
  const supabase = createClient()

  useEffect(() => {
    async function load() {
      const { count: s } = await supabase.from('profiles').select('*', { count: 'exact', head: true }).eq('role', 'student')
      const { count: sub } = await supabase.from('subjects').select('*', { count: 'exact', head: true })
      const { count: e } = await supabase.from('exams').select('*', { count: 'exact', head: true })
      const { count: c } = await supabase.from('camps').select('*', { count: 'exact', head: true })
      setStats({ students: s || 0, subjects: sub || 0, exams: e || 0, camps: c || 0 })
    }
    load()
  }, [])

  const links = [
    { href: '/admin/subjects', label: 'المواد', icon: BookOpen, desc: 'إدارة المواد والوحدات والدروس' },
    { href: '/admin/exams', label: 'الامتحانات', icon: FileText, desc: 'إنشاء وإدارة الامتحانات والأسئلة' },
    { href: '/admin/camps', label: 'المعسكرات', icon: GraduationCap, desc: 'إدارة معسكرات المذاكرة' },
    { href: '/admin/community', label: 'المجتمع', icon: MessageCircle, desc: 'التحكم في الشات والحظر' },
    { href: '/admin/users', label: 'المستخدمين', icon: Users, desc: 'إدارة الطلاب والحظر' },
  ]

  return (
    <div className="min-h-screen bg-slate-950 flex flex-col">
      <Navbar />
      <main className="flex-1 pt-20 pb-8 px-4">
        <div className="mx-auto max-w-6xl">
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="mb-6">
            <h1 className="text-2xl font-bold text-white flex items-center gap-2"><Shield className="h-6 w-6 text-amber-400" /> لوحة تحكم المشرف</h1>
          </motion.div>
          <div className="grid gap-4 sm:grid-cols-4 mb-8">
            <Card><CardContent className="p-4 text-center"><p className="text-2xl font-bold text-white">{stats.students}</p><p className="text-xs text-slate-500">طلاب</p></CardContent></Card>
            <Card><CardContent className="p-4 text-center"><p className="text-2xl font-bold text-white">{stats.subjects}</p><p className="text-xs text-slate-500">مواد</p></CardContent></Card>
            <Card><CardContent className="p-4 text-center"><p className="text-2xl font-bold text-white">{stats.exams}</p><p className="text-xs text-slate-500">امتحانات</p></CardContent></Card>
            <Card><CardContent className="p-4 text-center"><p className="text-2xl font-bold text-white">{stats.camps}</p><p className="text-xs text-slate-500">معسكرات</p></CardContent></Card>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {links.map((l, i) => (
              <motion.div key={l.href} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}>
                <Link href={l.href}>
                  <Card className="cursor-pointer hover:border-amber-500/50 transition-colors h-full">
                    <CardHeader className="pb-2">
                      <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-amber-600/20 text-amber-400">
                          <l.icon className="h-5 w-5" />
                        </div>
                        <CardTitle className="text-base">{l.label}</CardTitle>
                      </div>
                    </CardHeader>
                    <CardContent><p className="text-sm text-slate-400">{l.desc}</p></CardContent>
                  </Card>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
