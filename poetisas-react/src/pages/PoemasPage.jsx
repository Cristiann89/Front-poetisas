import { useState, useEffect } from 'react'
import { useApp } from '../context/AppContext'
import { createPoema, updatePoema, deletePoema } from '../services/api'
import Modal from '../components/Modal'
import Field, { Input, Textarea, Select } from '../components/Field'

export default function PoemasPage() {
  const { poemas, autores, categorias, refreshPoemas, refreshAutores, refreshCategorias, showToast } = useApp()
  const [modal, setModal]   = useState(false)
  const [editing, setEditing] = useState(null) // null = nuevo, objeto = editar

  const empty = { titulo: '', poema: '', pais: '', anio: '', autorId: '', categoriaId: '' }
  const [form, setForm] = useState(empty)

  useEffect(() => {
    refreshPoemas()
    refreshAutores()
    refreshCategorias()
  }, [])

  const openNew  = ()  => { setForm(empty); setEditing(null); setModal(true) }
  const openEdit = (p) => {
    setForm({
      titulo:      p.titulo || '',
      poema:       p.poema || '',
      pais:        p.pais || '',
      anio:        p.anio || '',
      autorId:     p.autorId || '',
      categoriaId: p.categoriaId || '',
    })
    setEditing(p)
    setModal(true)
  }

  const set = (field) => (e) => setForm(f => ({ ...f, [field]: e.target.value }))

  const handleSave = async () => {
    if (!form.titulo.trim() || !form.poema.trim()) {
      showToast('El título y el poema son obligatorios', 'err'); return
    }
    const body = {
      titulo:      form.titulo.trim(),
      poema:       form.poema.trim(),
      pais:        form.pais.trim() || null,
      anio:        form.anio || null,
      autorId:     form.autorId || null,
      categoriaId: form.categoriaId || null,
    }
    try {
      editing ? await updatePoema(editing.id, body) : await createPoema(body)
      showToast(editing ? 'Poema actualizado' : 'Poema creado')
      setModal(false)
      refreshPoemas()
    } catch {
      showToast('Error al guardar el poema', 'err')
    }
  }

  const handleDelete = async (id) => {
    if (!confirm('¿Eliminar este poema?')) return
    try {
      await deletePoema(id)
      showToast('Poema eliminado')
      refreshPoemas()
    } catch {
      showToast('Error al eliminar', 'err')
    }
  }

  return (
    <div>
      {/* Header */}
      <div style={sectionHeader}>
        <div style={sectionTitle}>
          Poemas <small style={countStyle}>{poemas.length} registros</small>
        </div>
        <button style={btnPrimary} onClick={openNew}>+ Nuevo poema</button>
      </div>

      {/* Tabla */}
      <div style={{ overflowX: 'auto' }}>
        <table style={table}>
          <thead>
            <tr>
              {['Título', 'Autor', 'Categoría', 'País', 'Año', ''].map(h => (
                <th key={h} style={th}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {poemas.length === 0 ? (
              <tr><td colSpan={6} style={emptyCell}>Aún no hay poemas registrados.</td></tr>
            ) : poemas.map(p => (
              <tr key={p.id} style={tr}>
                <td style={td}><strong>{p.titulo}</strong></td>
                <td style={td}>{p.autor ? <Tag color="rose">{p.autor.nombre}</Tag> : '—'}</td>
                <td style={td}>{p.categoria ? <Tag color="gold">{p.categoria.nombre}</Tag> : '—'}</td>
                <td style={td}>{p.pais || '—'}</td>
                <td style={td}>{p.anio || '—'}</td>
                <td style={td}>
                  <div style={actions}>
                    <button style={btnEdit} onClick={() => openEdit(p)}>Editar</button>
                    <button style={btnDanger} onClick={() => handleDelete(p.id)}>Eliminar</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Modal */}
      {modal && (
        <Modal
          title={editing ? 'Editar poema' : 'Nuevo poema'}
          onClose={() => setModal(false)}
          onSave={handleSave}
        >
          <Field label="Título *">
            <Input value={form.titulo} onChange={set('titulo')} placeholder="Título del poema" />
          </Field>
          <Field label="Poema *">
            <Textarea value={form.poema} onChange={set('poema')} placeholder="Escribí el poema aquí..." />
          </Field>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <Field label="Autor">
              <Select value={form.autorId} onChange={set('autorId')}>
                <option value="">— Sin autor —</option>
                {autores.map(a => <option key={a.id} value={a.id}>{a.nombre}</option>)}
              </Select>
            </Field>
            <Field label="Categoría">
              <Select value={form.categoriaId} onChange={set('categoriaId')}>
                <option value="">— Sin categoría —</option>
                {categorias.map(c => <option key={c.id} value={c.id}>{c.nombre}</option>)}
              </Select>
            </Field>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <Field label="País">
              <Input value={form.pais} onChange={set('pais')} placeholder="ej. Argentina" />
            </Field>
            <Field label="Año">
              <Input type="number" value={form.anio} onChange={set('anio')} placeholder="ej. 1920" />
            </Field>
          </div>
        </Modal>
      )}
    </div>
  )
}

function Tag({ children, color }) {
  const colors = {
    rose: { background: 'var(--rose-soft)', color: 'var(--rose)' },
    gold: { background: '#fef9e7',          color: 'var(--gold)' },
    sage: { background: 'var(--sage-soft)', color: 'var(--sage)' },
  }
  return (
    <span style={{
      display: 'inline-block', padding: '0.2rem 0.6rem',
      borderRadius: '20px', fontSize: '0.72rem', fontWeight: 500,
      ...colors[color],
    }}>
      {children}
    </span>
  )
}

// Estilos
const sectionHeader = { display:'flex', alignItems:'baseline', justifyContent:'space-between', marginBottom:'1.75rem', borderBottom:'1px solid var(--border)', paddingBottom:'1rem' }
const sectionTitle  = { fontFamily:"'Playfair Display', serif", fontSize:'1.75rem' }
const countStyle    = { fontFamily:"'Inter',sans-serif", fontSize:'0.8rem', fontWeight:400, color:'var(--ink-soft)', marginLeft:'0.75rem' }
const table   = { width:'100%', borderCollapse:'collapse', fontSize:'0.875rem' }
const th      = { textAlign:'left', padding:'0.6rem 1rem', fontSize:'0.75rem', fontWeight:600, textTransform:'uppercase', letterSpacing:'0.05em', color:'var(--ink-soft)', background:'var(--paper-alt)', borderBottom:'1px solid var(--border)' }
const tr      = { borderBottom:'1px solid var(--border)' }
const td      = { padding:'0.75rem 1rem', verticalAlign:'middle' }
const emptyCell = { padding:'3rem', textAlign:'center', color:'var(--ink-soft)', fontStyle:'italic' }
const actions = { display:'flex', gap:'0.4rem' }
const btnPrimary = { padding:'0.5rem 1.1rem', borderRadius:'7px', border:'none', background:'var(--rose)', color:'white', fontFamily:"'Inter',sans-serif", fontSize:'0.85rem', fontWeight:500, cursor:'pointer' }
const btnEdit   = { padding:'0.3rem 0.7rem', borderRadius:'6px', border:'1px solid var(--sage)', background:'transparent', color:'var(--sage)', fontSize:'0.78rem', cursor:'pointer' }
const btnDanger = { padding:'0.3rem 0.7rem', borderRadius:'6px', border:'1px solid var(--rose)', background:'transparent', color:'var(--rose)', fontSize:'0.78rem', cursor:'pointer' }
