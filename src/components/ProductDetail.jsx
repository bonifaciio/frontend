import React from 'react'
import { useNavigate } from 'react-router-dom'

export default function ProductDetail({ product, onAdd, isLoading }) {
  const navigate = useNavigate()

  if (!product) return <div style={{ padding: '20px', textAlign: 'center' }}>Producto no encontrado.</div>

  function handleAddCart() {
    if (onAdd) onAdd(product)
  }

  return (
    <div style={{ display: 'flex', gap: 24, maxWidth: '1000px' }}>
      <div>
        <img
          src={product.imagen || 'https://via.placeholder.com/400'}
          alt={product.nombre}
          style={{ width: 400, height: 400, objectFit: 'cover', borderRadius: 8 }}
        />
      </div>
      <div style={{ flex: 1 }}>
        <h2 style={{ marginTop: 0 }}>{product.nombre}</h2>
        <p style={{ fontSize: '1.1em', color: '#666', marginBottom: 16 }}>{product.descripcion}</p>
        
        <div style={{ marginBottom: 16, padding: '12px', backgroundColor: '#f0f0f0', borderRadius: 4 }}>
          <p style={{ margin: '0 0 8px 0', fontSize: '0.9em', color: '#666' }}>Disponibles en stock:</p>
          <strong style={{ fontSize: '1.1em' }}>{product.stock || 0} unidades</strong>
        </div>

        <div style={{ marginBottom: 24 }}>
          <h3 style={{ color: '#007bff', fontSize: '2em', margin: 0 }}>${parseFloat(product.precio).toFixed(2)}</h3>
        </div>
        
        <div style={{ display: 'flex', gap: 8 }}>
          <button
            onClick={handleAddCart}
            disabled={isLoading || (product.stock || 0) === 0}
            style={{
              padding: '12px 20px',
              backgroundColor: (product.stock || 0) === 0 ? '#ccc' : '#28a745',
              color: '#fff',
              border: 'none',
              borderRadius: 4,
              cursor: isLoading || (product.stock || 0) === 0 ? 'not-allowed' : 'pointer',
              fontSize: '1em',
              opacity: isLoading ? 0.7 : 1
            }}
          >
            {isLoading ? 'Agregando...' : (product.stock || 0) === 0 ? 'Sin stock' : 'Agregar al carrito'}
          </button>
          <button
            onClick={() => navigate('/')}
            style={{
              padding: '12px 20px',
              backgroundColor: '#6c757d',
              color: '#fff',
              border: 'none',
              borderRadius: 4,
              cursor: 'pointer',
              fontSize: '1em'
            }}
          >
            Volver
          </button>
        </div>
      </div>
    </div>
  )
}
