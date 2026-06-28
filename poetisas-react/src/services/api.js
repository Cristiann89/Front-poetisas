const BASE = 'http://localhost:3000';

export async function apiFetch(path, method = 'GET', body = null) {
  const opts = { method, headers: { 'Content-Type': 'application/json' } };
  if (body) opts.body = JSON.stringify(body);
  const res = await fetch(BASE + path, opts);
  const data = await res.json();
  if (!res.ok) throw data;
  return data;
}

// Poemas
export const getPoemas    = ()        => apiFetch('/poemas');
export const createPoema  = (body)    => apiFetch('/poemas', 'POST', body);
export const updatePoema  = (id, body)=> apiFetch('/poemas/' + id, 'PUT', body);
export const deletePoema  = (id)      => apiFetch('/poemas/' + id, 'DELETE');

// Lectores
export const getLectores   = ()        => apiFetch('/lectores');
export const createLector  = (body)    => apiFetch('/lectores', 'POST', body);
export const updateLector  = (id, body)=> apiFetch('/lectores/' + id, 'PUT', body);
export const deleteLector  = (id)      => apiFetch('/lectores/' + id, 'DELETE');

// Categorias
export const getCategorias   = ()        => apiFetch('/categorias');
export const createCategoria = (body)    => apiFetch('/categorias', 'POST', body);
export const updateCategoria = (id, body)=> apiFetch('/categorias/' + id, 'PUT', body);
export const deleteCategoria = (id)      => apiFetch('/categorias/' + id, 'DELETE');

// Autores (solo lectura, para los selects)
export const getAutores = () => apiFetch('/autores');
