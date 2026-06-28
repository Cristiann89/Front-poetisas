import { createContext, useContext, useState, useCallback } from 'react'
import { getPoemas, getLectores, getCategorias, getAutores } from '../services/api'

const AppContext = createContext(null)

export function AppProvider({ children }) {
  const [poemas,     setPoemas]     = useState([])
  const [lectores,   setLectores]   = useState([])
  const [categorias, setCategorias] = useState([])
  const [autores,    setAutores]    = useState([])
  const [toast,      setToast]      = useState(null) // { msg, type }

  const showToast = useCallback((msg, type = 'ok') => {
    setToast({ msg, type })
    setTimeout(() => setToast(null), 2800)
  }, [])

  const refreshPoemas     = useCallback(() => getPoemas().then(setPoemas).catch(() => {}), [])
  const refreshLectores   = useCallback(() => getLectores().then(setLectores).catch(() => {}), [])
  const refreshCategorias = useCallback(() => getCategorias().then(setCategorias).catch(() => {}), [])
  const refreshAutores    = useCallback(() => getAutores().then(setAutores).catch(() => {}), [])

  return (
    <AppContext.Provider value={{
      poemas, lectores, categorias, autores,
      refreshPoemas, refreshLectores, refreshCategorias, refreshAutores,
      showToast, toast,
    }}>
      {children}
    </AppContext.Provider>
  )
}

export const useApp = () => useContext(AppContext)
