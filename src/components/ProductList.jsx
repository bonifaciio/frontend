import React from 'react'
import ProductCard from './ProductCard'
import { useProducts } from '../hooks/useQueries'

export default function ProductList({ q = '', categoria = 'todas' }) {
  const { data: products = [], isLoading: loading, error } = useProducts(q, categoria)

  function handleAdd(product) {
    // Emitir evento para que Home agregue al carrito
    window.dispatchEvent(new CustomEvent('addToCart', { detail: product }))
  }

  if (loading) return <div style={{ textAlign: 'center', padding: '20px' }}>Cargando productos...</div>
  if (error) return <div style={{ color: 'red', padding: '20px' }}>Error al cargar productos: {error.message}</div>
  if (products.length === 0) return <div style={{ padding: '20px' }}>No hay productos disponibles.</div>

  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: 16 }}>
      {products.map((p) => (
        <ProductCard key={p.id} product={p} onAdd={() => handleAdd(p)} />
      ))}
    </div>
  )
}
