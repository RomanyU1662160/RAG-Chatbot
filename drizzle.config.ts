import { defineConfig } from 'drizzle-kit';
import { config } from 'dotenv';
// Reference : https://orm.drizzle.team/docs/sql-schema-declaration
/**
 * This configuration file is used by Drizzle Kit to generate the database schema and related files based on the defined schema in `lib/drizzle/db-schema.ts`. It specifies the database dialect (PostgreSQL), the output directory for generated files, and the path to the schema file. This setup allows Drizzle Kit to create the necessary SQL migration files and TypeScript types for interacting with the database.
 *
 * To use this configuration, ensure you have Drizzle Kit installed in your project and run the appropriate command to generate the schema and migrations based on this configuration.
 */

config({
  path: '.env.local',
});

export default defineConfig({
  dialect: 'postgresql', // Database dialect
  out: './lib/drizzle/migrations', // Output directory for generated files
  schema: './lib/drizzle/db-schema.ts', // Path to the schema file
  dbCredentials: {
    url: process.env.NEON_DATABASE_URL!, // Database connection URL from environment variable
  },
});
