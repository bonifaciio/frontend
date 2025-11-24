# Ecomerce Frontend (Vite + React + React Router)

Proyecto frontend completamente integrado con el backend Django.

## Instalación y ejecución

### 1. Instalar dependencias
```bash
cd frontend
npm install
```

### 2. Asegurar que el backend Django está corriendo
El backend debe estar ejecutándose en `http://127.0.0.1:8000` para que el proxy de Vite funcione correctamente:
```bash
cd ../EcomerceDAE
source .venv/bin/activate
python manage.py runserver 127.0.0.1:8000
```

### 3. Arrancar el servidor de desarrollo
En otra terminal (dentro de `frontend/`):
```bash
npm run dev
```

La app estará disponible en http://localhost:5173

## Scripts disponibles

- `npm run dev` - Inicia el servidor de desarrollo con Vite
- `npm run build` - Construye la aplicación para producción
- `npm run preview` - Previsualiza el build

## Características

- ✅ Listado de productos con búsqueda y filtro por categoría
- ✅ Detalle de producto
- ✅ Carrito de compras (usando sesión del servidor)
- ✅ Integración con API Django `/api/...`
- ✅ Enrutamiento con React Router
- ✅ Proxy de Vite para evitar CORS durante desarrollo

## Cómo consume el backend

El frontend consume endpoints JSON en Django:
- `GET /api/productos/` — lista de productos (params: `q`, `categoria`)
- `GET /api/productos/<id>/` — detalle de producto
- `GET /api/categorias/` — lista de categorías
- `GET /api/carrito/` — obtener carrito (usa sesión)
- `GET /api/carrito/agregar/<id>/` — añadir producto al carrito (usa sesión)

La configuración de proxy está en `vite.config.js`:
```js
server: {
  proxy: {
    '/api': 'http://127.0.0.1:8000'
  }
}
```

Durante desarrollo, todas las peticiones a `/api/*` se reenvían automáticamente a `http://127.0.0.1:8000/api/*`.

## Build y despliegue

Para producción:
```bash
npm run build
```

Esto genera una carpeta `dist/` con la aplicación compilada lista para servir desde Django o un servidor estático.

Para integrar con Django en producción, puedes:
1. Mover `dist/` a `EcomerceDAE/staticfiles/`
2. Servir el `index.html` desde una vista Django genérica

## Estructura del proyecto

```
frontend/
├── src/
│   ├── main.jsx          — Punto de entrada con React Router
│   ├── App.jsx           — Componente raíz (layout + nav)
│   ├── components/       — Componentes reutilizables
│   │   ├── ProductCard.jsx
│   │   ├── ProductList.jsx
│   │   ├── ProductDetail.jsx
│   │   └── Cart.jsx
│   ├── pages/            — Páginas/vistas
│   │   ├── Home.jsx
│   │   ├── ProductPage.jsx
│   │   └── CartPage.jsx
│   ├── utils/
│   │   └── api.js        — Funciones fetch para la API
│   └── styles.css
├── vite.config.js        — Config Vite con proxy
├── index.html
└── package.json
```

## Próximos pasos

- Implementar checkout y procesamiento de pagos
- Agregar autenticación de usuarios
- Mejorar carrito con edición de cantidades
- Implementar un dashboard de admin integrado

