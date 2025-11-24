import React, { useEffect, useState } from 'react'
import { useSearchParams, useNavigate } from 'react-router-dom'
import ProductList from '../components/ProductList'
import { useCategorias, useAddToCarrito } from '../hooks/useQueries'

export default function Home() {
  const [searchParams, setSearchParams] = useSearchParams()
  const { data: categorias = [] } = useCategorias()
  const [categoria, setCategoria] = useState(searchParams.get('categoria') || 'todas')
  const [q, setQ] = useState(searchParams.get('q') || '')
  const [showMessage, setShowMessage] = useState(false)
  const [messageText, setMessageText] = useState('')
  const navigate = useNavigate()
  const addMutation = useAddToCarrito()

  useEffect(() => {
    const p = new URLSearchParams()
    if (q) p.set('q', q)
    if (categoria && categoria !== 'todas') p.set('categoria', categoria)
    setSearchParams(p)
  }, [q, categoria, setSearchParams])

  function onSearch(e) {
    e.preventDefault()
  }

  // Escuchar evento de "Agregar al carrito" desde ProductCard
  useEffect(() => {
    function handleAddCart(event) {
      const product = event.detail
      addMutation.mutate(
        { product_id: product.id, cantidad: 1 },
        {
          onSuccess: () => {
            setMessageText(`${product.nombre} agregado al carrito`)
            setShowMessage(true)
            setTimeout(() => {
              setShowMessage(false)
              navigate('/carrito')
            }, 1200)
          },
          onError: (err) => {
            alert(`Error: ${err.message}`)
          }
        }
      )
    }
    window.addEventListener('addToCart', handleAddCart)
    return () => window.removeEventListener('addToCart', handleAddCart)
  }, [addMutation, navigate])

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
          ✓ {messageText}
        </div>
      )}

      <form onSubmit={onSearch} style={{ display: 'flex', gap: 8, marginBottom: 20, flexWrap: 'wrap' }}>
        <input
          type="text"
          placeholder="Buscar productos..."
          value={q}
          onChange={(e) => setQ(e.target.value)}
          style={{ flex: 1, minWidth: '200px', padding: '8px', borderRadius: '4px', border: '1px solid #ccc' }}
        />
        <select
          value={categoria}
          onChange={(e) => setCategoria(e.target.value)}
          style={{ padding: '8px', borderRadius: '4px', border: '1px solid #ccc' }}
        >
          <option value="todas">Todas las categorías</option>
          {categorias.map(c => (
            <option key={c.id} value={c.id}>{c.nombre}</option>
          ))}
        </select>
        <button type="submit" style={{ padding: '8px 16px', backgroundColor: '#007bff', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>Buscar</button>
      </form>

      <ProductList q={q} categoria={categoria} />
    </div>
  )
}
