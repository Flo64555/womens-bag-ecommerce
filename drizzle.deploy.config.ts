// Configuration Drizzle utilisée sur le serveur (Docker ou plateforme d'hébergement).
// Elle lit DATABASE_URL dans l'environnement. La configuration locale reste dans drizzle.config.json.
import { config } from "dotenv";
import { defineConfig } from "drizzle-kit";

config({ quiet: true });

const url = process.env.DATABASE_URL;

if (!url) {
  throw new Error("DATABASE_URL est requis pour appliquer le schéma de la base de données.");
}

export default defineConfig({
  dialect: "postgresql",
  schema: "./src/db/schema.ts",
  dbCredentials: { url },
});
