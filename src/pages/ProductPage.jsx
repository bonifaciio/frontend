import React, { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import ProductDetail from '../components/ProductDetail'
import { useProductDetail, useAddToCarrito } from '../hooks/useQueries'

export default function ProductPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { data: product, isLoading, error } = useProductDetail(id)
  const addMutation = useAddToCarrito()
  const [showMessage, setShowMessage] = useState(false)

  const handleAdd = async (product) => {
    try {
      await addMutation.mutateAsync({ product_id: product.id, cantidad: 1 })
      setShowMessage(true)
      setTimeout(() => navigate('/carrito'), 1500)
    } catch (err) {
      alert(`Error: ${err.message}`)
    }
  }

  if (isLoading) return <div style={{ textAlign: 'center', padding: '20px' }}>Cargando...</div>
  if (error) return <div style={{ color: 'red', padding: '20px' }}>Error: {error.message}</div>

  return (
    <div>
      {showMessage && (
        <div style={{
          backgroundColor: '#d4edda',
          color: '#155724',
          padding: '12px 16px',
          borderRadius: 4,
          marginBottom: 16,
          border: '1px solid #c3e6cb'
        }}>
          ✓ Producto agregado al carrito. Redirigiendo...
        </div>
      )}
      <ProductDetail product={product} onAdd={handleAdd} isLoading={addMutation.isPending} />
    </div>
  )
}
