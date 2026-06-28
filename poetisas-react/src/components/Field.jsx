export default function Field({ label, children }) {
  return (
    <div style={{ marginBottom: '1.1rem' }}>
      <label style={{
        display: 'block', fontSize: '0.78rem', fontWeight: 600,
        color: 'var(--ink-soft)', textTransform: 'uppercase',
        letterSpacing: '0.05em', marginBottom: '0.4rem',
      }}>
        {label}
      </label>
      {children}
    </div>
  )
}

const inputStyle = {
  width: '100%', padding: '0.6rem 0.85rem',
  border: '1.5px solid var(--border)', borderRadius: '7px',
  fontFamily: "'Inter', sans-serif", fontSize: '0.9rem',
  color: 'var(--ink)', background: 'var(--paper)', outline: 'none',
}

export function Input(props) {
  return <input style={inputStyle} {...props} />
}

export function Textarea(props) {
  return <textarea style={{ ...inputStyle, resize: 'vertical', minHeight: '100px' }} {...props} />
}

export function Select({ children, ...props }) {
  return <select style={inputStyle} {...props}>{children}</select>
}
