# JO Academy

منصة تعليمية متكاملة للثانوية العامة.

## التقنيات
- Next.js 14 + TypeScript
- Tailwind CSS + shadcn/ui
- Supabase (Auth + Database + Realtime)
- Groq AI (توليد الأسئلة)

## الإعداد

### 1. Supabase
- أنشئ مشروع جديد على supabase.com
- شغل ملف `schema.sql` في SQL Editor
- اذهب لـ Authentication > Users > أضف حسابك
- انسخ الـ UID وشغل:
  ```sql
  UPDATE public.profiles SET role = 'supervisor' WHERE id = 'YOUR-UID';
  ```
- اذهب لـ Project Settings > API وانسخ:
  - `Project URL` → `NEXT_PUBLIC_SUPABASE_URL`
  - `anon public` → `NEXT_PUBLIC_SUPABASE_ANON_KEY`
  - `service_role` → `SUPABASE_SERVICE_ROLE_KEY`

### 2. المشروع محلياً
```bash
cd jo-academy
npm install
```

أنشئ ملف `.env.local`:
```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
GROQ_API_KEY=your-groq-key
```

```bash
npm run dev
```

### 3. Vercel
- ارفع المشروع على GitHub
- ادخل vercel.com → Import Project
- اختر Next.js
- أضف نفس الـ Environment Variables
- Deploy

## المميزات
- تسجيل دخول / إنشاء حساب
- مواد دراسية + وحدات + دروس (فيديو + ملفات)
- امتحانات ذكية بتصحيح تلقائي + شهادات + سجل أخطاء
- معسكرات مذاكرة
- مجتمع طلابي فوري (Realtime) + حظر + قفل
- To-Do List + جدول مذاكرة + خطط مذاكرة
- نظام XP + Streak + ترتيب + إنجازات
- لوحة تحكم كاملة للمشرف
- حماية RLS + Middleware + حظر الحسابات
