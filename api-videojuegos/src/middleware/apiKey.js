import "dotenv/config";

export function comprobarApiKey(req, res, next) {
  const apiKey = req.header("x-api-key");
  const esperada = process.env.API_KEY;

  if (!esperada || apiKey !== esperada) {
    return res.status(401).json({
      error: "Clave de API incorrecta o ausente"
    });
  }
  next();
}