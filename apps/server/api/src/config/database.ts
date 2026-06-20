import { connect } from 'mongoose';

export async function connectDatabase(): Promise<void> {
  const mongoUri = process.env.MONGODB_URI || 'mongodb://localhost:27017/school-erp';

  try {
    console.log('[db] Connecting to MongoDB...');
    console.log('[db] Using MONGODB_URI =', mongoUri.replace(/:([^@/]+)@/g, ':***@'));
    await connect(mongoUri);
  } catch (err: any) {
    console.error('[db] MongoDB Connection Failed');
    console.error('[db] name:', err?.name);
    console.error('[db] code:', err?.code);
    console.error('[db] message:', err?.message);
    throw err;
  }
}

