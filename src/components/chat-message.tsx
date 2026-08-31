"use client"
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { formatTime } from '@/lib/utils'
import type { CommunityMessage } from '@/types'

interface ChatMessageProps {
  message: CommunityMessage
  isMe: boolean
}

export function ChatMessage({ message, isMe }: ChatMessageProps) {
  return (
    <div className={`flex gap-3 ${isMe ? 'flex-row-reverse' : ''}`}>
      <Avatar className="h-8 w-8"><AvatarFallback className="bg-indigo-600 text-xs text-white">{message.user?.full_name?.substring(0,2) || 'JO'}</AvatarFallback></Avatar>
      <div className={`max-w-[70%] rounded-2xl px-4 py-2 ${isMe ? 'bg-indigo-600 text-white rounded-br-none' : 'bg-slate-800 text-slate-200 rounded-bl-none'}`}>
        <p className="text-xs font-medium opacity-80 mb-1">{message.user?.full_name || 'طالب'}</p>
        <p className="text-sm whitespace-pre-wrap break-words">{message.content}</p>
        <p className={`text-[10px] mt-1 ${isMe ? 'text-indigo-200' : 'text-slate-500'}`}>{formatTime(message.created_at)}</p>
      </div>
    </div>
  )
}
