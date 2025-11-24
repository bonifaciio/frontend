import React from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import ProductList from '../components/ProductList'
import { useCategorias, useProductosPorCategoria } from '../hooks/useQueries'

export default function ProductsByCategory() {
  const { categoriaId } = useParams()
  const navigate = useNavigate()
  const { data: categorias = [] } = useCategorias()
  const { data: productos = [], isLoading, error } = useProductosPorCategoria(parseInt(categoriaId))

  const categoria = categorias.find(c => c.id === parseInt(categoriaId))

  if (isLoading) return <div style={{ textAlign: 'center', padding: '20px' }}>Cargando productos...</div>
  if (error) return <div style={{ color: 'red', padding: '20px' }}>Error al cargar productos: {error.message}</div>

  return (
    <div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 20 }}>
        <button
          onClick={() => navigate('/categorias')}
          style={{
            padding: '8px 12px',
            backgroundColor: '#6c757d',
            color: '#fff',
            border: 'none',
            borderRadius: 4,
            cursor: 'pointer',
            fontSize: '0.9em'
          }}
        >
          ← Volver a categorías
        </button>
        <h2 style={{ margin: 0, flex: 1 }}>
          {categoria?.nombre || `Categoría ${categoriaId}`}
        </h2>
      </div>

      {categoria?.descripcion && (
        <p style={{ color: '#666', marginBottom: 20, fontSize: '1.05em' }}>
          {categoria.descripcion}
        </p>
      )}

      {productos.length === 0 ? (
        <div style={{ padding: '20px', backgroundColor: '#f9f9f9', borderRadius: 6, textAlign: 'center' }}>
          <p style={{ color: '#999', margin: 0 }}>No hay productos en esta categoría.</p>
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: 16 }}>
          {productos.map((producto) => (
            <div
              key={producto.id}
              onClick={() => navigate(`/producto/${producto.id}`)}
              style={{
                border: '1px solid #eaeaea',
                padding: 12,
                borderRadius: 6,
                backgroundColor: '#fff',
                boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
                cursor: 'pointer',
                transition: 'box-shadow 0.3s ease'
              }}
              onMouseEnter={(e) => e.currentTarget.style.boxShadow = '0 4px 12px rgba(0,0,0,0.15)'}
              onMouseLeave={(e) => e.currentTarget.style.boxShadow = '0 1px 3px rgba(0,0,0,0.1)'}
            >
              <img
                src={producto.imagen || 'https://via.placeholder.com/200'}
                alt={producto.nombre}
                style={{ width: '100%', height: 200, objectFit: 'cover', borderRadius: 4, marginBottom: 8 }}
              />
              <h4 style={{ margin: '0 0 8px 0', fontSize: '1.1em' }}>{producto.nombre}</h4>
              <p style={{ margin: '0 0 8px 0', fontSize: '0.9em', color: '#666' }}>
                {producto.descripcion}
              </p>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <strong style={{ fontSize: '1.2em' }}>${parseFloat(producto.precio).toFixed(2)}</strong>
                <span style={{ fontSize: '0.85em', color: '#999' }}>Stock: {producto.stock || 0}</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
