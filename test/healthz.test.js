import { describe, it, expect } from 'vitest';
import { createApp } from '../src/app/createApp.jsx';
import { MemoryKVAdapter } from '../src/adapters/kv/memoryKv.js';

const runtime = {
    kv: new MemoryKVAdapter(),
    assetFetcher: null,
    logger: console,
    config: {
        configTtlSeconds: 60,
        shortLinkTtlSeconds: null
    }
};

const app = createApp(runtime);

describe('healthz', () => {
    it('returns a tiny 200 for GET', async () => {
        const res = await app.request('http://example.com/healthz');
        expect(res.status).toBe(200);
        expect(await res.text()).toBe('ok');
        expect(res.headers.get('cache-control')).toBe('public, max-age=60');
    });

    it('returns 200 for HEAD', async () => {
        const res = await app.request('http://example.com/healthz', { method: 'HEAD' });
        expect(res.status).toBe(200);
    });
});
