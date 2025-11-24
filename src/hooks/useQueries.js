import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'

// Hooks para productos
export function useProducts(q = '', categoria = 'todas') {
  return useQuery({
    queryKey: ['products', q, categoria],
    queryFn: async () => {
      const params = new URLSearchParams()
      if (q) params.append('q', q)
      if (categoria && categoria !== 'todas') params.append('categoria', categoria)
      const resp = await fetch(`/api/productos/?${params.toString()}`)
      if (!resp.ok) throw new Error(`HTTP ${resp.status}`)
      return resp.json()
    },
    staleTime: 1000 * 60 * 5 // 5 minutos
  })
}

export function useProductDetail(id) {
  return useQuery({
    queryKey: ['product', id],
    queryFn: async () => {
      const resp = await fetch(`/api/productos/${id}/`)
      if (!resp.ok) throw new Error(`HTTP ${resp.status}`)
      return resp.json()
    },
    enabled: !!id,
    staleTime: 1000 * 60 * 10 // 10 minutos
  })
}

export function useCategorias() {
  return useQuery({
    queryKey: ['categorias'],
    queryFn: async () => {
      const resp = await fetch('/api/categorias/')
      if (!resp.ok) throw new Error(`HTTP ${resp.status}`)
      return resp.json()
    },
    staleTime: 1000 * 60 * 30 // 30 minutos
  })
}

export function useProductosPorCategoria(categoriaId) {
  return useQuery({
    queryKey: ['productosPorCategoria', categoriaId],
    queryFn: async () => {
      const resp = await fetch(`/api/categorias/${categoriaId}/productos/`)
      if (!resp.ok) throw new Error(`HTTP ${resp.status}`)
      return resp.json()
    },
    enabled: !!categoriaId,
    staleTime: 1000 * 60 * 5 // 5 minutos
  })
}

// Hook para carrito
export function useCarrito() {
  return useQuery({
    queryKey: ['carrito'],
    queryFn: async () => {
      const resp = await fetch('/api/carrito/')
      if (!resp.ok) throw new Error(`HTTP ${resp.status}`)
      return resp.json()
    },
    staleTime: 1000 * 60 // 1 minuto
  })
}

// Mutaciones para carrito
export function useAddToCarrito() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: async ({ product_id, cantidad = 1 }) => {
      const resp = await fetch('/api/carrito/add/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ product_id, cantidad })
      })
      if (!resp.ok) {
        const error = await resp.json()
        throw new Error(error.error || 'Error al agregar al carrito')
      }
      return resp.json()
    },
    onMutate: async ({ product_id, cantidad }) => {
      // Cancelar queries en vuelo
      await queryClient.cancelQueries({ queryKey: ['carrito'] })
      
      // Capturar datos anteriores
      const previousCarrito = queryClient.getQueryData(['carrito'])
      
      // Optimistic update
      if (previousCarrito) {
        queryClient.setQueryData(['carrito'], (old) => ({
          ...old,
          items: [
            ...old.items.filter(item => item.id !== product_id),
            { ...old.items.find(item => item.id === product_id), cantidad }
          ].filter(Boolean),
          cantidad_items: (old.cantidad_items || 0) + 1
        }))
      }
      
      return { previousCarrito }
    },
    onError: (err, variables, context) => {
      // Rollback en caso de error
      if (context?.previousCarrito) {
        queryClient.setQueryData(['carrito'], context.previousCarrito)
      }
    },
    onSuccess: () => {
      // Invalidar carrito para sincronizar
      queryClient.invalidateQueries({ queryKey: ['carrito'] })
    }
  })
}

export function useUpdateCarritoItem() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: async ({ product_id, cantidad }) => {
      const resp = await fetch(`/api/carrito/update/${product_id}/`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ cantidad })
      })
      if (!resp.ok) {
        const error = await resp.json()
        throw new Error(error.error || 'Error al actualizar cantidad')
      }
      return resp.json()
    },
    onMutate: async ({ product_id, cantidad }) => {
      await queryClient.cancelQueries({ queryKey: ['carrito'] })
      const previousCarrito = queryClient.getQueryData(['carrito'])
      
      if (previousCarrito) {
        queryClient.setQueryData(['carrito'], (old) => ({
          ...old,
          items: old.items.map(item =>
            item.id === product_id ? { ...item, cantidad } : item
          ).filter(item => item.cantidad > 0)
        }))
      }
      
      return { previousCarrito }
    },
    onError: (err, variables, context) => {
      if (context?.previousCarrito) {
        queryClient.setQueryData(['carrito'], context.previousCarrito)
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['carrito'] })
    }
  })
}

export function useRemoveFromCarrito() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: async (product_id) => {
      const resp = await fetch(`/api/carrito/remove/${product_id}/`, {
        method: 'DELETE'
      })
      if (!resp.ok) {
        const error = await resp.json()
        throw new Error(error.error || 'Error al eliminar del carrito')
      }
      return resp.json()
    },
    onMutate: async (product_id) => {
      await queryClient.cancelQueries({ queryKey: ['carrito'] })
      const previousCarrito = queryClient.getQueryData(['carrito'])
      
      if (previousCarrito) {
        queryClient.setQueryData(['carrito'], (old) => ({
          ...old,
          items: old.items.filter(item => item.id !== product_id)
        }))
      }
      
      return { previousCarrito }
    },
    onError: (err, variables, context) => {
      if (context?.previousCarrito) {
        queryClient.setQueryData(['carrito'], context.previousCarrito)
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['carrito'] })
    }
  })
}

// Prefetch helper
export function usePrefetch() {
  const queryClient = useQueryClient()
  return {
    prefetchProductDetail: (id) => {
      queryClient.prefetchQuery({
        queryKey: ['product', id],
        queryFn: async () => {
          const resp = await fetch(`/api/productos/${id}/`)
          if (!resp.ok) throw new Error(`HTTP ${resp.status}`)
          return resp.json()
        }
      })
    },
    prefetchProductosPorCategoria: (categoriaId) => {
      queryClient.prefetchQuery({
        queryKey: ['productosPorCategoria', categoriaId],
        queryFn: async () => {
          const resp = await fetch(`/api/categorias/${categoriaId}/productos/`)
          if (!resp.ok) throw new Error(`HTTP ${resp.status}`)
          return resp.json()
        }
      })
    }
  }
}
