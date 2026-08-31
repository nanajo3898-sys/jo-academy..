import * as React from "react"
import { cn } from "@/lib/utils"

const Badge = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement> & { variant?: 'default' | 'secondary' | 'destructive' | 'outline' }>(
  ({ className, variant = 'default', ...props }, ref) => {
    const variants = {
      default: 'border-transparent bg-indigo-600 text-white',
      secondary: 'border-transparent bg-slate-700 text-slate-300',
      destructive: 'border-transparent bg-red-600 text-white',
      outline: 'text-slate-300 border-slate-700',
    }
    return (
      <div ref={ref} className={cn('inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors', variants[variant], className)} {...props} />
    )
  }
)
Badge.displayName = "Badge"
export { Badge }
