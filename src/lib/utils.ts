import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatDate(date: string | null) {
  if (!date) return '-'
  return new Date(date).toLocaleDateString('ar-EG')
}

export function formatTime(date: string | null) {
  if (!date) return '-'
  return new Date(date).toLocaleTimeString('ar-EG', { hour: '2-digit', minute: '2-digit' })
}

export function generateReference() {
  return 'JO-' + Math.random().toString(36).substring(2, 8).toUpperCase()
}

export function getInitials(name: string | null) {
  if (!name) return 'JO'
  return name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase()
}
