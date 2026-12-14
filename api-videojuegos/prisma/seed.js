import { PrismaClient } from "@prisma/client";
import { PrismaBetterSqlite3 } from "@prisma/adapter-better-sqlite3";
import "dotenv/config";

const connectionString = process.env.DATABASE_URL ?? "file:./prod.db";
const adapter = new PrismaBetterSqlite3({ url: connectionString });
const prisma = new PrismaClient({ adapter });

async function main() {
  const plataforma = await prisma.plataforma.upsert({
    where: { id: 1 },
    update: {},
    create: {
      id: 1,
      nombre: "PC / Steam",
      empresa: "Valve",
    },
  });

  await prisma.videojuego.upsert({
    where: { id: 1 },
    update: {},
    create: {
      id: 1,
      titulo: "Hollow Knight",
      genero: "Metroidvania",
      horasJugadas: 25,
      completado: false,
      puntuacion: 9,
      desarrollador: "Team Cherry",
      favorito: true,
      plataformaId: plataforma.id,
    },
  });
}

main()
  .catch((error) => {
    console.error("Error ejecutando la semilla:", error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });