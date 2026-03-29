import { neon } from '@neondatabase/serverless';
import { drizzle } from 'drizzle-orm/neon-http';
import * as schema from './schema';

// This handles the connection to NeonDB
const sql = neon(process.env.DATABASE_URL || 'postgresql://fake@fake.local/test');
export const db = drizzle({ client: sql, schema });
