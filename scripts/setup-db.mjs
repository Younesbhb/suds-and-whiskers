import { readFile } from "node:fs/promises";
import { betterAuth } from "better-auth";
import { getMigrations } from "better-auth/db/migration";
import postgres from "postgres";
import { authOptions } from "../src/lib/auth-options.ts";

const { DATABASE_URL, OWNER_EMAIL, OWNER_PASSWORD } = process.env;
if (!DATABASE_URL) {
  console.error("DATABASE_URL is missing. Add it to .env.local first.");
  process.exit(1);
}
if (OWNER_PASSWORD && OWNER_PASSWORD.length < 8) {
  console.error("OWNER_PASSWORD needs at least 8 characters.");
  process.exit(1);
}

const sql = postgres(DATABASE_URL, { prepare: false, onnotice: () => {} });
const schema = await readFile(new URL("../db/schema.sql", import.meta.url), "utf8");

// Unlike the site, this script is allowed to create an account.
const auth = betterAuth({
  ...authOptions(sql),
  baseURL: "http://localhost:3000",
  emailAndPassword: { enabled: true, autoSignIn: false },
});

try {
  await sql.unsafe(schema);
  const { runMigrations } = await getMigrations(auth.options);
  await runMigrations();
  console.log("Tables ready.");

  if (OWNER_EMAIL && OWNER_PASSWORD) {
    // There is one account. Starting over also applies a new email or password
    // and closes every open session.
    await sql`delete from "user"`;
    await auth.api.signUpEmail({
      body: { name: "Owner", email: OWNER_EMAIL, password: OWNER_PASSWORD },
    });
    console.log("Owner account ready.");
  } else {
    console.log(
      "No owner account yet: fill in OWNER_EMAIL and OWNER_PASSWORD in .env.local, then run this again."
    );
  }
} finally {
  await sql.end();
}
