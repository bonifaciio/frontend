// Helper API para consumir endpoints del backend Django
const API_BASE = '/api'

export async function fetchProducts(q = '', categoria = 'todas') {
  try {
    const params = new URLSearchParams()
    if (q) params.append('q', q)
    if (categoria && categoria !== 'todas') params.append('categoria', categoria)
    const url = `${API_BASE}/productos/?${params.toString()}`
    const resp = await fetch(url)
    if (!resp.ok) throw new Error(`HTTP ${resp.status}`)
    const data = await resp.json()
    return normalize(data)
  } catch (e) {
    console.error('fetchProducts error:', e)
    return []
  }
}

export async function fetchProductDetail(id) {
  try {
    const resp = await fetch(`${API_BASE}/productos/${id}/`)
    if (!resp.ok) throw new Error(`HTTP ${resp.status}`)
    return await resp.json()
  } catch (e) {
    console.error('fetchProductDetail error:', e)
    return null
  }
}

export async function fetchCategorias() {
  try {
    const resp = await fetch(`${API_BASE}/categorias/`)
    if (!resp.ok) throw new Error(`HTTP ${resp.status}`)
    return await resp.json()
  } catch (e) {
    console.error('fetchCategorias error:', e)
    return []
  }
}

export async function fetchCarrito() {
  try {
    const resp = await fetch(`${API_BASE}/carrito/`)
    if (!resp.ok) throw new Error(`HTTP ${resp.status}`)
    return await resp.json()
  } catch (e) {
    console.error('fetchCarrito error:', e)
    return { productos: [], total: 0 }
  }
}

export async function addToCarrito(productId) {
  try {
    const resp = await fetch(`${API_BASE}/carrito/agregar/${productId}/`)
    if (!resp.ok) throw new Error(`HTTP ${resp.status}`)
    return await resp.json()
  } catch (e) {
    console.error('addToCarrito error:', e)
    return { ok: false }
  }
}

function normalize(data) {
  // Normaliza respuesta JSON a array de productos
  if (!data) return []
  if (Array.isArray(data)) return data.map(p => ({
    id: p.id,
    nombre: p.nombre,
    descripcion: p.descripcion,
    precio: parseFloat(p.precio),
    imagen: p.imagen || '',
    categoria: p.categoria
  }))
  return []
}
