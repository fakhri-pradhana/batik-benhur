import { useState, useEffect, useCallback } from 'react'
import { AlertCircle, CheckCircle, Info, X } from 'lucide-react'

export type ToastKind = 'success' | 'error' | 'warning'

interface ToastProps {
  message: string
  kind?: ToastKind
  duration?: number
  onDismiss: () => void
}

export function Toast({ message, kind = 'success', duration = 4000, onDismiss }: ToastProps) {
  useEffect(() => {
    const t = setTimeout(onDismiss, duration)
    return () => clearTimeout(t)
  }, [duration, onDismiss])

  const styles = {
    success: 'bg-emerald-50 border-emerald-200 text-emerald-900',
    error: 'bg-red-50 border-red-200 text-red-900',
    warning: 'bg-amber-50 border-amber-200 text-amber-950',
  }
  const Icon = kind === 'success' ? CheckCircle : kind === 'error' ? AlertCircle : Info

  return (
    <div role={kind === 'error' ? 'alert' : 'status'} aria-live="polite" className={`fixed bottom-6 left-1/2 -translate-x-1/2 z-[100] flex items-center gap-3 border px-4 py-3 rounded-xl shadow-bb-lg animate-fade-in font-sans text-sm max-w-[min(92vw,32rem)] ${styles[kind]}`}>
      <Icon size={18} className="flex-shrink-0" />
      <span className="flex-1">{message}</span>
      <button type="button" onClick={onDismiss} aria-label="Tutup notifikasi" className="p-1 opacity-70 hover:opacity-100">
        <X size={15} />
      </button>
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
