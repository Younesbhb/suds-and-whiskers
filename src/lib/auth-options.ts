import type { BetterAuthOptions } from "better-auth";
import { PostgresJSDialect } from "kysely-postgres-js";
import type { Sql } from "postgres";

// Shared by the site and scripts/setup-db.mjs. Node runs that script without the
// "@/" shortcut, so this file only imports packages.
export function authOptions(sql: Sql) {
  return {
    database: {
      dialect: new PostgresJSDialect({ postgres: sql }),
      type: "postgres",
    },
    rateLimit: {
      // Each request can land on a different server, so the count can't live in memory.
      storage: "database",
      customRules: { "/sign-in/email": { window: 60, max: 5 } },
    },
  } satisfies BetterAuthOptions;
}
