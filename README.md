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
- Frontend: `https://https://videojuego-web.onrender.com/`
- API: `https://https://videojuegos-apinew.onrender.com/`

- Nota: El backend gratuito usa un istema de archivo efimeros; SQLite no garantiza persistencia tras reinicios o redespliegue. Ademas, el servicio se suspende tras 15 minutos in tráfico: la primera peticion puede tardar hasta un minuto.