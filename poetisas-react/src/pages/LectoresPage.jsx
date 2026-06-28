import { useState, useEffect } from 'react'
import { useApp } from '../context/AppContext'
import { createLector, updateLector, deleteLector } from '../services/api'
import Modal from '../components/Modal'
import Field, { Input } from '../components/Field'

export default function LectoresPage() {
  const { lectores, refreshLectores, showToast } = useApp()
  const [modal,   setModal]   = useState(false)
  const [editing, setEditing] = useState(null)

  const empty = { nombre: '', email: '', alias: '' }
  const [form, setForm] = useState(empty)

  useEffect(() => { refreshLectores() }, [])

  const openNew  = ()  => { setForm(empty); setEditing(null); setModal(true) }
  const openEdit = (l) => {
    setForm({ nombre: l.nombre || '', email: l.email || '', alias: l.alias || '' })
    setEditing(l)
    setModal(true)
  }

  const set = (field) => (e) => setForm(f => ({ ...f, [field]: e.target.value }))

  const handleSave = async () => {
    if (!form.nombre.trim() || !form.email.trim()) {
      showToast('Nombre y email son obligatorios', 'err'); return
    }
    const body = {
      nombre: form.nombre.trim(),
      email:  form.email.trim(),
      alias:  form.alias.trim() || null,
    }
    try {
      editing ? await updateLector(editing.id, body) : await createLector(body)
      showToast(editing ? 'Lector actualizado' : 'Lector creado')
      setModal(false)
      refreshLectores()
    } catch(e) {
      const msg = e?.errores?.[0]?.msg || 'Error al guardar'
      showToast(msg, 'err')
    }
  }

  const handleDelete = async (id) => {
    if (!confirm('¿Eliminar este lector?')) return
    try {
      await deleteLector(id)
      showToast('Lector eliminado')
      refreshLectores()
    } catch {
      showToast('Error al eliminar', 'err')
    }
  }

  return (
    <div>
      <div style={sectionHeader}>
        <div style={sectionTitle}>
          Lectores <small style={countStyle}>{lectores.length} registros</small>
        </div>
        <button style={btnPrimary} onClick={openNew}>+ Nuevo lector</button>
      </div>

      <div style={{ overflowX: 'auto' }}>
        <table style={table}>
          <thead>
            <tr>
              {['Nombre', 'Email', 'Alias', 'Favoritos', ''].map(h => (
                <th key={h} style={th}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {lectores.length === 0 ? (
              <tr><td colSpan={5} style={emptyCell}>Aún no hay lectores registrados.</td></tr>
            ) : lectores.map(l => (
              <tr key={l.id} style={tr}>
                <td style={td}><strong>{l.nombre}</strong></td>
                <td style={td}>{l.email}</td>
                <td style={td}>
                  {l.alias
                    ? <span style={tagSage}>{l.alias}</span>
                    : '—'}
                </td>
                <td style={td}>{l.favoritos ? l.favoritos.length : 0} poema(s)</td>
                <td style={td}>
                  <div style={actions}>
                    <button style={btnEdit}   onClick={() => openEdit(l)}>Editar</button>
                    <button style={btnDanger} onClick={() => handleDelete(l.id)}>Eliminar</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {modal && (
        <Modal
          title={editing ? 'Editar lector' : 'Nuevo lector'}
          onClose={() => setModal(false)}
          onSave={handleSave}
        >
          <Field label="Nombre *">
            <Input value={form.nombre} onChange={set('nombre')} placeholder="Nombre completo" />
          </Field>
          <Field label="Email *">
            <Input type="email" value={form.email} onChange={set('email')} placeholder="correo@ejemplo.com" />
          </Field>
          <Field label="Alias">
            <Input value={form.alias} onChange={set('alias')} placeholder="Nombre de usuario opcional" />
          </Field>
        </Modal>
      )}
    </div>
  )
}

const sectionHeader = { display:'flex', alignItems:'baseline', justifyContent:'space-between', marginBottom:'1.75rem', borderBottom:'1px solid var(--border)', paddingBottom:'1rem' }
const sectionTitle  = { fontFamily:"'Playfair Display', serif", fontSize:'1.75rem' }
const countStyle    = { fontFamily:"'Inter',sans-serif", fontSize:'0.8rem', fontWeight:400, color:'var(--ink-soft)', marginLeft:'0.75rem' }
const table   = { width:'100%', borderCollapse:'collapse', fontSize:'0.875rem' }
const th      = { textAlign:'left', padding:'0.6rem 1rem', fontSize:'0.75rem', fontWeight:600, textTransform:'uppercase', letterSpacing:'0.05em', color:'var(--ink-soft)', background:'var(--paper-alt)', borderBottom:'1px solid var(--border)' }
const tr      = { borderBottom:'1px solid var(--border)' }
const td      = { padding:'0.75rem 1rem', verticalAlign:'middle' }
const emptyCell = { padding:'3rem', textAlign:'center', color:'var(--ink-soft)', fontStyle:'italic' }
const actions   = { display:'flex', gap:'0.4rem' }
const tagSage   = { display:'inline-block', padding:'0.2rem 0.6rem', borderRadius:'20px', fontSize:'0.72rem', fontWeight:500, background:'var(--sage-soft)', color:'var(--sage)' }
const btnPrimary = { padding:'0.5rem 1.1rem', borderRadius:'7px', border:'none', background:'var(--rose)', color:'white', fontFamily:"'Inter',sans-serif", fontSize:'0.85rem', fontWeight:500, cursor:'pointer' }
const btnEdit    = { padding:'0.3rem 0.7rem', borderRadius:'6px', border:'1px solid var(--sage)', background:'transparent', color:'var(--sage)', fontSize:'0.78rem', cursor:'pointer' }
const btnDanger  = { padding:'0.3rem 0.7rem', borderRadius:'6px', border:'1px solid var(--rose)', background:'transparent', color:'var(--rose)', fontSize:'0.78rem', cursor:'pointer' }
