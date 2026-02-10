import { Pool } from 'pg';

let pool: Pool;

export const connectPostgres = async (): Promise<void> => {
  try {
    const connectionString = process.env.POSTGRES_URL || 'postgresql://username:password@localhost:5432/giakaa';
    
    pool = new Pool({
      connectionString,
      ssl: process.env.NODE_ENV === 'production' ? { rejectUnauthorized: false } : false,
      max: 20, // Maximum number of clients in the pool
      idleTimeoutMillis: 30000,
      connectionTimeoutMillis: 2000,
    });

    // Test the connection
    const client = await pool.connect();
    await client.query('SELECT NOW()');
    client.release();

    console.log('✅ PostgreSQL connected successfully');

    // Handle pool events
    pool.on('error', (err) => {
      console.error('❌ Unexpected error on idle client', err);
    });

    // Graceful shutdown
    process.on('SIGINT', async () => {
      await pool.end();
      console.log('PostgreSQL pool closed through app termination');
    });

  } catch (error) {
    console.error('❌ PostgreSQL connection failed:', error);
    throw error;
  }
};

export const getPool = (): Pool => {
  if (!pool) {
    throw new Error('PostgreSQL pool not initialized');
  }
  return pool;
};

// Helper function to execute queries
export const query = async (text: string, params?: any[]): Promise<any> => {
  const client = await pool.connect();
  try {
    const result = await client.query(text, params);
    return result;
  } finally {
    client.release();
  }
};