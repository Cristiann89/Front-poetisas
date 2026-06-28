import { useState } from 'react'
import { AppProvider } from './context/AppContext'
import PoemasPage    from './pages/PoemasPage'
import LectoresPage  from './pages/LectoresPage'
import CategoriasPage from './pages/CategoriasPage'
import Toast from './components/Toast'

const TABS = [
  { key: 'poemas',     label: 'Poemas' },
  { key: 'lectores',   label: 'Lectores' },
  { key: 'categorias', label: 'Categorías' },
]

export default function App() {
  const [tab, setTab] = useState('poemas')

  return (
    <AppProvider>
      {/* Header */}
      <header style={header}>
        <div style={logo}>Poetisas<span style={{ color: 'var(--rose)' }}>.</span></div>
        <nav style={{ display: 'flex', gap: '0.25rem' }}>
          {TABS.map(t => (
            <button
              key={t.key}
              onClick={() => setTab(t.key)}
              style={tab === t.key ? { ...navBtn, ...navBtnActive } : navBtn}
            >
              {t.label}
            </button>
          ))}
        </nav>
      </header>

      {/* Main */}
      <main style={main}>
        {tab === 'poemas'     && <PoemasPage />}
        {tab === 'lectores'   && <LectoresPage />}
        {tab === 'categorias' && <CategoriasPage />}
      </main>

      <Toast />
    </AppProvider>
  )
}

const header = {
  background: 'var(--ink)',
  padding: '0 2rem',
  display: 'flex',
  alignItems: 'center',
  gap: '2rem',
  height: '64px',
  position: 'sticky',
  top: 0,
  zIndex: 100,
}
const logo = {
  fontFamily: "'Playfair Display', serif",
  fontStyle: 'italic',
  color: 'var(--paper)',
  fontSize: '1.4rem',
  letterSpacing: '0.02em',
  whiteSpace: 'nowrap',
}
const navBtn = {
  background: 'none',
  border: 'none',
  color: 'rgba(247,245,240,0.6)',
  fontFamily: "'Inter', sans-serif",
  fontSize: '0.85rem',
  fontWeight: 500,
  padding: '0.4rem 1rem',
  borderRadius: '6px',
  cursor: 'pointer',
  textTransform: 'uppercase',
  letterSpacing: '0.04em',
  transition: 'all 0.15s',
}
const navBtnActive = {
  color: 'var(--paper)',
  background: 'var(--rose)',
}
const main = {
  maxWidth: '1100px',
  margin: '0 auto',
  padding: '2rem 1.5rem',
}
