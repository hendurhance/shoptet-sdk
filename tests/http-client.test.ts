import { describe, it, expect, vi, beforeEach } from 'vitest';
import { HttpClient } from '../src/client/http-client.js';
import { PrivateAuth } from '../src/client/auth.js';
import {
  ShoptetError,
  RateLimitError,
  NotFoundError,
  ValidationError,
} from '../src/errors/index.js';

// Stub global fetch for tests
const mockFetch = vi.fn();
vi.stubGlobal('fetch', mockFetch);

function createClient() {
  return new HttpClient({
    baseUrl: 'https://api.test.com',
    auth: new PrivateAuth({ type: 'private', token: 'test-token' }),
    timeout: 5000,
  });
}

function jsonResponse(data: unknown, status = 200, headers: Record<string, string> = {}) {
  return new Response(JSON.stringify({ data, errors: null }), {
    status,
    headers: { 'Content-Type': 'application/json', ...headers },
  });
}

function errorResponse(status: number, errors: unknown[] = []) {
  return new Response(JSON.stringify({ data: null, errors }), {
    status,
    headers: { 'Content-Type': 'application/json' },
  });
}

beforeEach(() => {
  mockFetch.mockReset();
});

describe('HttpClient', () => {
  it('sends GET with correct URL and auth header', async () => {
    mockFetch.mockResolvedValueOnce(jsonResponse({ name: 'Test Shop' }));

    const client = createClient();
    const result = await client.get<{ name: string }>('/api/eshop');

    expect(mockFetch).toHaveBeenCalledTimes(1);
    const [url, init] = mockFetch.mock.calls[0];
    expect(url).toBe('https://api.test.com/api/eshop');
    expect(init.method).toBe('GET');
    expect(init.headers['Shoptet-Private-Api-Token']).toBe('test-token');
    expect(result).toEqual({ name: 'Test Shop' });
  });

  it('appends query parameters', async () => {
    mockFetch.mockResolvedValueOnce(jsonResponse([]));
    const client = createClient();
    await client.get('/api/orders', { page: 1, status: 2 });

    const [url] = mockFetch.mock.calls[0];
    expect(url).toContain('page=1');
    expect(url).toContain('status=2');
  });

  it('sends POST with JSON body', async () => {
    mockFetch.mockResolvedValueOnce(jsonResponse({ code: 'ORD-001' }));
    const client = createClient();
    const body = { data: { email: 'test@example.com' } };
    await client.post('/api/orders', body);

    const [, init] = mockFetch.mock.calls[0];
    expect(init.method).toBe('POST');
    expect(init.headers['Content-Type']).toBe('application/json');
    expect(init.body).toBe(JSON.stringify(body));
  });

  it('throws NotFoundError on 404', async () => {
    mockFetch.mockResolvedValueOnce(
      errorResponse(404, [{ errorCode: 'not-found', message: 'Order not found', instance: '/api/orders/999' }]),
    );
    const client = createClient();
    await expect(client.get('/api/orders/999')).rejects.toThrow(NotFoundError);
  });

  it('throws ValidationError on 400', async () => {
    mockFetch.mockResolvedValueOnce(
      errorResponse(400, [{ errorCode: 'invalid-field', message: 'Invalid email', instance: '/api/customers' }]),
    );
    const client = createClient();
    await expect(client.post('/api/customers', {})).rejects.toThrow(ValidationError);
  });

  it('throws RateLimitError on 429 with Retry-After', async () => {
    const retryDate = 'Wed, 01 Jan 2025 12:00:00 GMT';
    mockFetch.mockResolvedValueOnce(
      new Response(JSON.stringify({ data: null, errors: [] }), {
        status: 429,
        headers: {
          'Content-Type': 'application/json',
          'Retry-After': retryDate,
        },
      }),
    );

    const client = createClient();
    try {
      await client.get('/api/orders');
      expect.unreachable('Should have thrown');
    } catch (err) {
      expect(err).toBeInstanceOf(RateLimitError);
      expect((err as RateLimitError).retryAfter).toEqual(new Date(retryDate));
    }
  });

  it('calls onDeprecation when X-Shoptet-Deprecated header is present', async () => {
    const onDeprecation = vi.fn();
    const client = new HttpClient({
      baseUrl: 'https://api.test.com',
      auth: new PrivateAuth({ type: 'private', token: 't' }),
      onDeprecation,
    });

    mockFetch.mockResolvedValueOnce(
      new Response(JSON.stringify({ data: {}, errors: null }), {
        status: 200,
        headers: {
          'Content-Type': 'application/json',
          'X-Shoptet-Deprecated': '2025-06-01',
          'Sunset': '2025-12-01',
        },
      }),
    );

    await client.get('/api/old-endpoint');
    expect(onDeprecation).toHaveBeenCalledWith('/api/old-endpoint', '2025-12-01');
  });

  it('unwraps the data envelope', async () => {
    mockFetch.mockResolvedValueOnce(
      jsonResponse({ orders: [{ code: 'A' }], paginator: { page: 1 } }),
    );
    const client = createClient();
    const data = await client.get('/api/orders');
    expect(data).toEqual({ orders: [{ code: 'A' }], paginator: { page: 1 } });
  });

  it('sets custom headers', async () => {
    mockFetch.mockResolvedValueOnce(jsonResponse(null));
    const client = createClient();
    client.setHeader('X-Custom', 'value');
    await client.get('/api/test');

    const [, init] = mockFetch.mock.calls[0];
    expect(init.headers['X-Custom']).toBe('value');
  });
});
