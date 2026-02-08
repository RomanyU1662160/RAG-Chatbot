import { drizzle } from 'drizzle-orm/neon-http';
import { neon } from '@neondatabase/serverless';
import { config } from 'dotenv';

// reference : https://orm.drizzle.team/docs/connect-neon

/**
 * This file sets up the database connection using Drizzle ORM and Neon. It loads environment variables from a .env.local file, establishes a connection to the Neon database using the provided URL, and exports the Drizzle instance for use in other parts of the application.
 *
 * Make sure to add the NEON_DATABASE_URL variable to your .env.local file with the correct connection string for your Neon database.
 */
config({
  path: '.env.local',
});

// Neon Console: https://console.neon.tech/app/projects
const sql = neon(process.env.NEON_DATABASE_URL!);

export const db = drizzle(sql);
