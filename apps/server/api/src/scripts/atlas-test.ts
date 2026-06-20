import dotenv from 'dotenv';
import dns from 'node:dns';
import mongoose from 'mongoose';

dotenv.config();


function maskUri(uri: string): string {
  // masks password portion only
  return uri.replace(/:([^@/]+)@/g, ':***@');
}

type DnsResult<T> = { ok: true; value: T } | { ok: false; error: unknown };

async function resolveSrv(service: string): Promise<DnsResult<any[]>> {
  try {
    const res = await dns.promises.resolveSrv(service);
    return { ok: true, value: res };
  } catch (error) {
    return { ok: false, error };
  }
}

async function resolveTxt(host: string): Promise<DnsResult<string[]>> {
  try {
    const res = await dns.promises.resolveTxt(host);
    // dns.promises.resolveTxt returns (string[] | string[][]) depending on node version; normalize
    const normalized = res.map((r: any) => {
      if (Array.isArray(r)) return r.join('');
      return String(r);
    });
    return { ok: true, value: normalized };
  } catch (error) {
    return { ok: false, error };
  }
}

async function run(): Promise<void> {
  const mongoUri = process.env.MONGODB_URI;
  if (!mongoUri) {
    throw new Error('Missing environment variable MONGODB_URI');
  }

  console.log('[atlas-test] MONGODB_URI =', maskUri(mongoUri));

  // Extract hostname part after @ and before next / (handles mongodb+srv://user:pass@host/db)
  const m = mongoUri.match(/^mongodb\+srv:\/\/[^@]+@([^/]+)/i);
  const host = m?.[1];

  if (!host) {
    console.warn(
      '[atlas-test] Could not extract SRV hostname from mongodb+srv URI. Expected format mongodb+srv://user:pass@cluster/...' 
    );
  } else {
    const srvService = `_mongodb._tcp.${host}`;
    console.log('[atlas-test] Resolving SRV for', srvService);
    const srvRes = await resolveSrv(srvService);
    console.log('[atlas-test] SRV result =', srvRes.ok ? srvRes.value : String(srvRes.error));

    console.log('[atlas-test] Resolving TXT for', host);
    const txtRes = await resolveTxt(host);
    console.log('[atlas-test] TXT result =', txtRes.ok ? txtRes.value : String(txtRes.error));

    if (srvRes.ok) {
      const hosts = srvRes.value.map((r) => `${r.name}`);
      console.log('[atlas-test] SRV shard hostnames =', hosts);

      // If we got SRV records, we can build a tentative non-SRV URI (replicaSet usually from SRV/TXT; we’ll only include basic hosts)
      // Users should set replicaSet/run params properly if required.
      const unique = Array.from(new Set(hosts)).map((h) => h.replace(/\.$/, ''));
      if (unique.length) {
        const dbMatch = mongoUri.match(/^mongodb\+srv:\/\/[^@]+@[^/]+\/([^?]+)/i);
        const dbName = dbMatch?.[1] || 'school_erp';
        const base = `mongodb://${unique.join(',')}/${dbName}`;
        console.log('[atlas-test] Suggested non-SRV base =', base);
      }
    }
  }

  console.log('[atlas-test] Attempting direct Mongoose connection...');
  try {
    // Use strict options as Mongoose 8.0 defaults are fine; keep behavior minimal.
    const conn = await mongoose.createConnection(mongoUri).asPromise();
    console.log('[atlas-test] MongoDB direct connection SUCCESS');
    await conn.close();
  } catch (err: any) {
    console.error('[atlas-test] MongoDB direct connection FAILED');
    console.error('[atlas-test] name:', err?.name);
    console.error('[atlas-test] code:', err?.code);
    console.error('[atlas-test] message:', err?.message);
    process.exitCode = 1;
  }
}

run().catch((e) => {
  console.error('[atlas-test] Unhandled error:', e);
  process.exitCode = 1;
});

