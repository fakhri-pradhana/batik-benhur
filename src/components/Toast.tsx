import { useState, useEffect, useCallback } from 'react'
import { CheckCircle } from 'lucide-react'

interface ToastProps {
  message: string
  duration?: number
  onDismiss: () => void
}

export function Toast({ message, duration = 2500, onDismiss }: ToastProps) {
  useEffect(() => {
    const t = setTimeout(onDismiss, duration)
    return () => clearTimeout(t)
  }, [duration, onDismiss])

  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[100] flex items-center gap-2 bg-navy-800 text-cream-100 px-5 py-3 rounded-full shadow-bb-lg animate-fade-in font-sans text-sm max-w-xs text-center">
      <CheckCircle size={16} className="text-gold-300 flex-shrink-0" />
      {message}
    </div>
  )
}

export function useToast() {
  const [toast, setToast] = useState<string | null>(null)

  const showToast = useCallback((msg: string) => {
    setToast(msg)
  }, [])

  const dismiss = useCallback(() => setToast(null), [])

  return { toast, showToast, dismiss }
}
