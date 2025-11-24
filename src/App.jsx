import React from 'react'
import { Outlet, Link } from 'react-router-dom'

export default function App() {
  return (
    <div style={{ fontFamily: 'Arial, sans-serif', minHeight: '100vh', display: 'flex', flexDirection: 'column', backgroundColor: '#fafafa' }}>
      <nav style={{ backgroundColor: '#333', color: '#fff', padding: '16px 20px', display: 'flex', gap: 20, alignItems: 'center', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
        <Link to="/" style={{ color: '#fff', textDecoration: 'none', fontSize: '1.2em', fontWeight: 'bold' }}>
          🛒 Ecomerce
        </Link>
        <Link to="/" style={{ color: '#fff', textDecoration: 'none', marginLeft: 'auto' }}>Productos</Link>
        <Link to="/categorias" style={{ color: '#fff', textDecoration: 'none' }}>Categorías</Link>
        <Link to="/carrito" style={{ color: '#fff', textDecoration: 'none' }}>Carrito</Link>
      </nav>

      <main style={{ flex: 1, padding: '20px', maxWidth: '1200px', margin: '0 auto', width: '100%' }}>
        <Outlet />
      </main>

      <footer style={{ backgroundColor: '#333', color: '#fff', textAlign: 'center', padding: '16px', marginTop: 'auto' }}>
        <p style={{ margin: 0 }}>© 2025 Ecomerce Frontend + Backend Django</p>
      </footer>
    </div>
  )
}
