import express from "express";
import videojuegosRouter from "./routes/videojuegos.routes.js";
import plataformasRouter from "./routes/plataformas.routes.js";
import { logger } from "./middleware/logger.js";
import cors from "cors";
import "dotenv/config";

const app = express();
const PORT = process.env.PORT || 3000;

const origenes = process.env.FRONTEND_URL
  ? process.env.FRONTEND_URL.split(",").map((o) => o.trim())
  : ["http://localhost:5173", "http://localhost:4173"];

app.use(cors({ origin: origenes })); // antes de rutas / middleware de x-api-key

app.use(express.json());
app.use(logger);

// Ruta de comprobación rápida
app.get("/", (req, res) => {
  res.json({
    nombre: "API REST de Videojuegos y Plataformas",
    estado: "funcionando"
  });
});

// Registrar routers
app.use("/api/videojuegos", videojuegosRouter);
app.use("/api/plataformas", plataformasRouter);

// Manejo de rutas inexistentes (404)
app.use((req, res) => {
  res.status(404).json({
    error: "Ruta no encontrada"
  });
});

// Manejador global de errores
app.use((err, req, res, next) => {
  console.error(err);
  res.status(err.status || 500).json({
    error: "Error interno del servidor"
  });
});

app.listen(PORT, () => {
  console.log(`Servidor en puerto ${PORT}`);
});