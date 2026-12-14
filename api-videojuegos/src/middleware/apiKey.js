import "dotenv/config";

export function comprobarApiKey(req, res, next) {
 const esperada = process.env.API_KEY;
  if (!esperada || apiKey !== esperada) {
    return res.status(401).json({ error: "Clave de API incorrecta o ausente" });
  }
}