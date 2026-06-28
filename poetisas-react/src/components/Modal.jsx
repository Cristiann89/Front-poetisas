export default function Modal({ title, onClose, onSave, children }) {
  return (
    <div style={overlay} onClick={e => e.target === e.currentTarget && onClose()}>
      <div style={box}>
        <div style={header}>
          <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: '1.2rem' }}>{title}</h3>
          <button onClick={onClose} style={closeBtn}>✕</button>
        </div>
        <div style={{ padding: '1.5rem' }}>{children}</div>
        <div style={footer}>
          <button onClick={onClose} style={btnSecondary}>Cancelar</button>
          <button onClick={onSave} style={btnPrimary}>Guardar</button>
        </div>
      </div>
    </div>
  )
}

const overlay = {
  position: 'fixed', inset: 0,
  background: 'rgba(26,26,46,0.55)',
  zIndex: 200,
  display: 'flex', alignItems: 'center', justifyContent: 'center',
  padding: '1rem',
}
const box = {
  background: 'white', borderRadius: '14px',
  width: '100%', maxWidth: '520px', maxHeight: '90vh', overflowY: 'auto',
  boxShadow: '0 20px 60px rgba(26,26,46,0.25)',
}
const header = {
  display: 'flex', alignItems: 'center', justifyContent: 'space-between',
  padding: '1.25rem 1.5rem',
  borderBottom: '1px solid var(--border)',
}
const footer = {
  padding: '1rem 1.5rem',
  borderTop: '1px solid var(--border)',
  display: 'flex', gap: '0.75rem', justifyContent: 'flex-end',
}
const closeBtn = {
  background: 'none', border: 'none', fontSize: '1.3rem',
  cursor: 'pointer', color: 'var(--ink-soft)',
}
const btnPrimary = {
  padding: '0.5rem 1.1rem', borderRadius: '7px', border: 'none',
  background: 'var(--rose)', color: 'white',
  fontFamily: "'Inter', sans-serif", fontSize: '0.85rem', fontWeight: 500,
  cursor: 'pointer',
}
const btnSecondary = {
  padding: '0.5rem 1.1rem', borderRadius: '7px',
  border: '1px solid var(--border)', background: 'var(--paper-alt)',
  fontFamily: "'Inter', sans-serif", fontSize: '0.85rem', fontWeight: 500,
  cursor: 'pointer',
}
