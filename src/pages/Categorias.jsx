import React from 'react'
import { useNavigate } from 'react-router-dom'
import { useCategorias, usePrefetch } from '../hooks/useQueries'

export default function Categorias() {
  const navigate = useNavigate()
  const { data: categorias = [], isLoading, error } = useCategorias()
  const { prefetchProductosPorCategoria } = usePrefetch()

  const handleMouseEnter = (categoriaId) => {
    prefetchProductosPorCategoria(categoriaId)
  }

  const handleCategoryClick = (categoriaId) => {
    navigate(`/categoria/${categoriaId}`)
  }

  const handleCardMouseEnter = (e, categoriaId) => {
    handleMouseEnter(categoriaId)
    e.currentTarget.style.boxShadow = '0 4px 16px rgba(0,0,0,0.2)'
    e.currentTarget.style.backgroundColor = '#fff'
  }

  const handleCardMouseLeave = (e) => {
    e.currentTarget.style.boxShadow = '0 2px 8px rgba(0,0,0,0.1)'
    e.currentTarget.style.backgroundColor = '#f9f9f9'
  }

  if (isLoading) return <div style={{ textAlign: 'center', padding: '20px' }}>Cargando categorías...</div>
  if (error) return <div style={{ color: 'red', padding: '20px' }}>Error al cargar categorías: {error.message}</div>
  if (categorias.length === 0) return <div style={{ padding: '20px' }}>No hay categorías disponibles.</div>

  return (
    <div>
      <h2>Categorías</h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: 20 }}>
        {categorias.map((categoria) => (
          <div
            key={categoria.id}
            onClick={() => handleCategoryClick(categoria.id)}
            onMouseEnter={(e) => handleCardMouseEnter(e, categoria.id)}
            onMouseLeave={handleCardMouseLeave}
            style={{
              padding: 20,
              border: '1px solid #ddd',
              borderRadius: 8,
              backgroundColor: '#f9f9f9',
              cursor: 'pointer',
              transition: 'all 0.3s ease',
              boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
            }}
          >
            <h3 style={{ margin: '0 0 12px 0', color: '#333' }}>{categoria.nombre}</h3>
            <p style={{ margin: 0, color: '#666', fontSize: '0.9em' }}>
              {categoria.descripcion || 'Explora esta categoría'}
            </p>
            <div style={{ marginTop: 16 }}>
              <span style={{
                display: 'inline-block',
                padding: '6px 12px',
                backgroundColor: '#007bff',
                color: '#fff',
                borderRadius: 4,
                fontSize: '0.85em',
                fontWeight: 'bold'
              }}>
                Ver productos →
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
