# Catálogo de Videojuegos
Gestión de videojuegos y plataformas con API REST e interfaz web.

## Tecnologías
Express, Prisma, SQLite · React, Vite · Git, GitHub, Render

## Estructura
- `api-videojuegos/` API Express + Prisma + SQLite
- `videojuegos-frontend/` Interfaz React + Vite

## Ejecución en local
1. **Backend:** copiar `api-videojuegos/.env.example` a `api-videojuegos/.env`, ejecutar `npm install`, `npx prisma migrate dev` y `npm run dev`.
2. **Frontend:** copiar `videojuegos-frontend/.env.example` a `videojuegos-frontend/.env`, ejecutar `npm install` y `npm run dev`.

## Variables de entorno
Ver `api-videojuegos/.env.example` y `videojuegos-frontend/.env.example` (sin valores secretos).

## Despliegue
- Frontend: `https://...onrender.com`
- API: `https://...onrender.com`
- Nota: la base de datos SQLite del plan gratuito es efímera.