export interface Profile {
  id: string
  full_name: string | null
  avatar_url: string | null
  role: 'student' | 'supervisor'
  xp: number
  streak: number
  study_hours: number
  phone_number: string | null
  is_banned: boolean
  created_at: string
}

export interface Subject {
  id: string
  name: string
  description: string | null
  icon: string | null
  order_index: number
  created_at: string
}

export interface Unit {
  id: string
  subject_id: string
  title: string
  order_index: number
  created_at: string
}

export interface Lesson {
  id: string
  unit_id: string
  title: string
  video_url: string | null
  drive_url: string | null
  order_index: number
  created_at: string
}

export interface Exam {
  id: string
  subject_id: string
  title: string
  description: string | null
  duration_minutes: number
  is_published: boolean
  start_time: string | null
  end_time: string | null
  created_at: string
}

export interface Question {
  id: string
  exam_id: string
  question_text: string
  options: string[]
  correct_answer: string
  explanation: string | null
  order_index: number
  created_at: string
}

export interface ExamAttempt {
  id: string
  user_id: string
  exam_id: string
  score: number
  total: number
  percentage: number
  answers: Record<string, string>
  created_at: string
}

export interface Mistake {
  id: string
  user_id: string
  exam_id: string
  question_id: string
  user_answer: string
  correct_answer: string
  created_at: string
  exam?: Exam
  question?: Question
}

export interface Camp {
  id: string
  title: string
  description: string | null
  subject_id: string | null
  is_open: boolean
  start_date: string | null
  end_date: string | null
  created_at: string
}

export interface CampEnrollment {
  id: string
  user_id: string
  camp_id: string
  progress: number
  created_at: string
}

export interface Task {
  id: string
  user_id: string
  title: string
  completed: boolean
  created_at: string
}

export interface Badge {
  id: string
  title: string
  description: string | null
  icon: string | null
  required_xp: number
  created_at: string
}

export interface UserBadge {
  id: string
  user_id: string
  badge_id: string
  created_at: string
  badge?: Badge
}

export interface Certificate {
  id: string
  user_id: string
  exam_id: string
  title: string
  reference_code: string
  score: number
  issued_at: string
}

export interface CommunityMessage {
  id: string
  user_id: string
  content: string
  created_at: string
  user?: Profile
}

export interface CommunityBan {
  id: string
  user_id: string
  banned_by: string
  reason: string | null
  created_at: string
  user?: Profile
}

export interface CommunitySettings {
  id: string
  is_locked: boolean
  updated_at: string
}

export interface StudyPlan {
  id: string
  user_id: string
  title: string
  description: string | null
  subject_id: string | null
  target_minutes: number
  completed_minutes: number
  deadline: string | null
  created_at: string
}

export interface StudySchedule {
  id: string
  user_id: string
  day_of_week: number
  title: string
  start_time: string
  end_time: string
  completed: boolean
  created_at: string
}

export interface BonusPoint {
  id: string
  user_id: string
  title: string
  points: number
  reason: string | null
  created_at: string
}
