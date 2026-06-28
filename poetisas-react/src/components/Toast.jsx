import { useApp } from '../context/AppContext'

export default function Toast() {
  const { toast } = useApp()
  if (!toast) return null

  const style = {
    position: 'fixed', bottom: '2rem', right: '2rem',
    padding: '0.75rem 1.25rem',
    borderRadius: '10px',
    fontSize: '0.875rem', fontWeight: 500,
    color: 'white',
    background: toast.type === 'ok' ? 'var(--sage)' : 'var(--rose)',
    zIndex: 999,
    boxShadow: '0 4px 20px rgba(0,0,0,0.15)',
    animation: 'fadeIn 0.2s ease',
  }

  return <div style={style}>{toast.msg}</div>
}
