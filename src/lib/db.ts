import "server-only";
import postgres from "postgres";

let client: postgres.Sql | undefined;

// Connects on first use, so the public pages build and run without a database.
export function db(): postgres.Sql {
  if (!client) {
    const url = process.env.DATABASE_URL;
    if (!url) throw new Error("DATABASE_URL is missing. See .env.example.");
    client = postgres(url, {
      max: 3,
      // Let go of quiet connections so the free database can fall asleep.
      idle_timeout: 20,
      // Neon's pooled address doesn't support prepared statements.
      prepare: false,
    });
  }
  return client;
}
