import React from 'react'
import { useNavigate } from 'react-router-dom'
import Cart from '../components/Cart'
import { useCarrito } from '../hooks/useQueries'

export default function CartPage() {
  const navigate = useNavigate()
  const { data: carrito = { items: [], total: 0 }, isLoading } = useCarrito()

  if (isLoading) return <div style={{ textAlign: 'center', padding: '20px' }}>Cargando carrito...</div>

  const total = carrito.items.reduce((s, it) => s + (parseFloat(it.precio || 0) * (it.cantidad || 1)), 0)

  return (
    <div>
      <h2>Mi Carrito</h2>
      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 20, maxWidth: '1000px' }}>
        <div>
          <Cart items={carrito.items} />
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <div style={{ padding: '16px', backgroundColor: '#f0f0f0', borderRadius: 6, textAlign: 'center' }}>
            <h3 style={{ marginTop: 0 }}>Total: ${total.toFixed(2)}</h3>
            <button
              style={{
                width: '100%',
                padding: '12px',
                backgroundColor: carrito.items.length === 0 ? '#ccc' : '#28a745',
                color: '#fff',
                border: 'none',
                borderRadius: 4,
                cursor: carrito.items.length === 0 ? 'not-allowed' : 'pointer',
                fontSize: '1em',
                marginBottom: 8
              }}
              disabled={carrito.items.length === 0}
            >
              Proceder al pago
            </button>
            <button
              onClick={() => navigate('/')}
              style={{
                width: '100%',
                padding: '12px',
                backgroundColor: '#6c757d',
                color: '#fff',
                border: 'none',
                borderRadius: 4,
                cursor: 'pointer',
                fontSize: '1em'
              }}
            >
              Seguir comprando
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
