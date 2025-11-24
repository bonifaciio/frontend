import React from 'react'
import { usePrefetch } from '../hooks/useQueries'
import { useNavigate } from 'react-router-dom'

export default function ProductCard({ product, onAdd }) {
  const { prefetchProductDetail } = usePrefetch()
  const navigate = useNavigate()

  const handleMouseEnter = () => {
    // Prefetch detalle del producto al pasar el mouse
    prefetchProductDetail(product.id)
  }

  const handleClick = () => {
    navigate(`/producto/${product.id}`)
  }

  return (
    <div
      onMouseEnter={(e) => {
        handleMouseEnter()
        e.currentTarget.style.boxShadow = '0 4px 12px rgba(0,0,0,0.15)'
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.boxShadow = '0 1px 3px rgba(0,0,0,0.1)'
      }}
      style={{
        border: '1px solid #eaeaea',
        padding: 12,
        borderRadius: 6,
        backgroundColor: '#fff',
        boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
        display: 'flex',
        flexDirection: 'column',
        height: '100%',
        cursor: 'pointer',
        transition: 'box-shadow 0.3s ease',
      }}
    >
      <img
        src={product.imagen || 'https://via.placeholder.com/200'}
        alt={product.nombre}
        onClick={handleClick}
        style={{
          width: '100%',
          height: 200,
          objectFit: 'cover',
          borderRadius: 4,
          marginBottom: 8,
          cursor: 'pointer'
        }}
      />
      <h4 style={{ margin: '0 0 8px 0', fontSize: '1.1em' }} onClick={handleClick}>
        {product.nombre}
      </h4>
      <p style={{ margin: '0 0 8px 0', fontSize: '0.9em', color: '#666', flex: 1 }}>
        {product.descripcion}
      </p>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 'auto', paddingTop: 8 }}>
        <strong style={{ fontSize: '1.2em' }}>${parseFloat(product.precio).toFixed(2)}</strong>
        <button
          onClick={() => onAdd && onAdd(product)}
          style={{
            padding: '8px 12px',
            backgroundColor: '#007bff',
            color: '#fff',
            border: 'none',
            borderRadius: 4,
            cursor: 'pointer',
            fontSize: '0.9em',
            transition: 'background-color 0.2s ease'
          }}
          onMouseEnter={(e) => e.target.style.backgroundColor = '#0056b3'}
          onMouseLeave={(e) => e.target.style.backgroundColor = '#007bff'}
        >
          Agregar
        </button>
      </div>
    </div>
  )
}
