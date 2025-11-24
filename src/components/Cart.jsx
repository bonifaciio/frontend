import React, { useState } from 'react'
import { useUpdateCarritoItem, useRemoveFromCarrito } from '../hooks/useQueries'

export default function Cart({ items = [] }) {
  const updateMutation = useUpdateCarritoItem()
  const removeMutation = useRemoveFromCarrito()
  const [errors, setErrors] = useState({})

  const total = items.reduce((s, it) => s + (parseFloat(it.precio || 0) * (it.cantidad || 1)), 0)

  const handleUpdateQuantity = async (itemId, newQuantity) => {
    try {
      setErrors(prev => ({ ...prev, [itemId]: null }))
      if (newQuantity > 0) {
        await updateMutation.mutateAsync({ product_id: itemId, cantidad: newQuantity })
      } else {
        await removeMutation.mutateAsync(itemId)
      }
    } catch (err) {
      setErrors(prev => ({ ...prev, [itemId]: err.message }))
    }
  }

  const handleRemove = async (itemId) => {
    try {
      setErrors(prev => ({ ...prev, [itemId]: null }))
      await removeMutation.mutateAsync(itemId)
    } catch (err) {
      setErrors(prev => ({ ...prev, [itemId]: err.message }))
    }
  }

  if (!items || items.length === 0) return (
    <div style={{ padding: '16px', backgroundColor: '#f9f9f9', borderRadius: 6 }}>
      <h3 style={{ marginTop: 0 }}>Carrito</h3>
      <p style={{ color: '#999' }}>El carrito está vacío.</p>
    </div>
  )

  return (
    <div style={{ padding: '16px', backgroundColor: '#f9f9f9', borderRadius: 6 }}>
      <h3 style={{ marginTop: 0 }}>Carrito ({items.length} artículos)</h3>
      <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
        {items.map((it) => (
          <li
            key={it.id}
            style={{
              marginBottom: 12,
              paddingBottom: 12,
              borderBottom: '1px solid #e0e0e0',
              opacity: updateMutation.isPending || removeMutation.isPending ? 0.6 : 1,
              transition: 'opacity 0.2s ease'
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
              <strong>{it.nombre}</strong>
              <span>${(parseFloat(it.precio) || 0).toFixed(2)}</span>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
              <label style={{ fontSize: '0.9em' }}>Cantidad:</label>
              <input
                type="number"
                min="0"
                max={it.stock || 10}
                value={it.cantidad || 1}
                onChange={(e) => handleUpdateQuantity(it.id, parseInt(e.target.value) || 0)}
                disabled={updateMutation.isPending}
                style={{
                  width: 60,
                  padding: '4px 8px',
                  border: '1px solid #ddd',
                  borderRadius: 3,
                  cursor: updateMutation.isPending ? 'not-allowed' : 'auto'
                }}
              />
              <span style={{ fontSize: '0.85em', color: '#666' }}>
                Subtotal: ${((parseFloat(it.precio) || 0) * (it.cantidad || 1)).toFixed(2)}
              </span>
            </div>

            {errors[it.id] && (
              <div style={{ color: '#dc3545', fontSize: '0.85em', marginBottom: 8 }}>
                ⚠️ {errors[it.id]}
              </div>
            )}

            <button
              onClick={() => handleRemove(it.id)}
              disabled={removeMutation.isPending}
              style={{
                padding: '4px 8px',
                backgroundColor: '#dc3545',
                color: '#fff',
                border: 'none',
                borderRadius: 3,
                cursor: removeMutation.isPending ? 'not-allowed' : 'pointer',
                fontSize: '0.85em',
                opacity: removeMutation.isPending ? 0.7 : 1
              }}
            >
              {removeMutation.isPending ? 'Eliminando...' : 'Eliminar'}
            </button>
          </li>
        ))}
      </ul>

      <div style={{ marginTop: 16, paddingTop: 12, borderTop: '2px solid #007bff' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '1.1em' }}>
          <strong>Total:</strong>
          <strong style={{ color: '#007bff' }}>${total.toFixed(2)}</strong>
        </div>
      </div>
    </div>
  )
}
