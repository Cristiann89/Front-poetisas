import { useState, useEffect } from 'react'
import { useApp } from '../context/AppContext'
import { createCategoria, updateCategoria, deleteCategoria } from '../services/api'
import Modal from '../components/Modal'
import Field, { Input, Textarea } from '../components/Field'

export default function CategoriasPage() {
  const { categorias, refreshCategorias, showToast } = useApp()
  const [modal,   setModal]   = useState(false)
  const [editing, setEditing] = useState(null)

  const empty = { nombre: '', descripcion: '' }
  const [form, setForm] = useState(empty)

  useEffect(() => { refreshCategorias() }, [])

  const openNew  = ()  => { setForm(empty); setEditing(null); setModal(true) }
  const openEdit = (c) => {
    setForm({ nombre: c.nombre || '', descripcion: c.descripcion || '' })
    setEditing(c)
    setModal(true)
  }

  const set = (field) => (e) => setForm(f => ({ ...f, [field]: e.target.value }))

  const handleSave = async () => {
    if (!form.nombre.trim()) {
      showToast('El nombre es obligatorio', 'err'); return
    }
    const body = {
      nombre:      form.nombre.trim(),
      descripcion: form.descripcion.trim() || null,
    }
    try {
      editing ? await updateCategoria(editing.id, body) : await createCategoria(body)
      showToast(editing ? 'Categoría actualizada' : 'Categoría creada')
      setModal(false)
      refreshCategorias()
    } catch(e) {
      const msg = e?.errores?.[0]?.msg || 'Error al guardar'
      showToast(msg, 'err')
    }
  }

  const handleDelete = async (id) => {
    if (!confirm('¿Eliminar esta categoría?')) return
    try {
      await deleteCategoria(id)
      showToast('Categoría eliminada')
      refreshCategorias()
    } catch {
      showToast('Error al eliminar', 'err')
    }
  }

  return (
    <div>
      <div style={sectionHeader}>
        <div style={sectionTitle}>
          Categorías <small style={countStyle}>{categorias.length} registros</small>
        </div>
        <button style={btnPrimary} onClick={openNew}>+ Nueva categoría</button>
      </div>

      <div style={{ overflowX: 'auto' }}>
        <table style={table}>
          <thead>
            <tr>
              {['Nombre', 'Descripción', 'Poemas', ''].map(h => (
                <th key={h} style={th}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {categorias.length === 0 ? (
              <tr><td colSpan={4} style={emptyCell}>Aún no hay categorías registradas.</td></tr>
            ) : categorias.map(c => (
              <tr key={c.id} style={tr}>
                <td style={td}><strong>{c.nombre}</strong></td>
                <td style={td}>{c.descripcion || '—'}</td>
                <td style={td}>
                  <span style={tagGold}>{c.poemas ? c.poemas.length : 0} poema(s)</span>
                </td>
                <td style={td}>
                  <div style={actions}>
                    <button style={btnEdit}   onClick={() => openEdit(c)}>Editar</button>
                    <button style={btnDanger} onClick={() => handleDelete(c.id)}>Eliminar</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {modal && (
        <Modal
          title={editing ? 'Editar categoría' : 'Nueva categoría'}
          onClose={() => setModal(false)}
          onSave={handleSave}
        >
          <Field label="Nombre *">
            <Input value={form.nombre} onChange={set('nombre')} placeholder="ej. Lírica, Soneto, Haiku" />
          </Field>
          <Field label="Descripción">
            <Textarea value={form.descripcion} onChange={set('descripcion')} placeholder="Descripción opcional" />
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
const tagGold   = { display:'inline-block', padding:'0.2rem 0.6rem', borderRadius:'20px', fontSize:'0.72rem', fontWeight:500, background:'#fef9e7', color:'var(--gold)' }
const btnPrimary = { padding:'0.5rem 1.1rem', borderRadius:'7px', border:'none', background:'var(--rose)', color:'white', fontFamily:"'Inter',sans-serif", fontSize:'0.85rem', fontWeight:500, cursor:'pointer' }
const btnEdit    = { padding:'0.3rem 0.7rem', borderRadius:'6px', border:'1px solid var(--sage)', background:'transparent', color:'var(--sage)', fontSize:'0.78rem', cursor:'pointer' }
const btnDanger  = { padding:'0.3rem 0.7rem', borderRadius:'6px', border:'1px solid var(--rose)', background:'transparent', color:'var(--rose)', fontSize:'0.78rem', cursor:'pointer' }
