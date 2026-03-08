import type { Logger } from '../types/common.js';
import type { ShoptetApiError } from '../errors/index.js';
import { createShoptetError } from '../errors/index.js';
import { nullLogger } from '../types/common.js';
import type { AuthStrategy } from './auth.js';

// ── Types ───────────────────────────────────────────────────────

export interface HttpClientOptions {
  baseUrl?: string;
  auth: AuthStrategy;
  timeout?: number;
  logger?: Logger;
  onDeprecation?: (endpoint: string, sunset: string | null) => void;
}

export interface RequestOptions {
  method: string;
  path: string;
  query?: Record<string, unknown>;
  body?: unknown;
  headers?: Record<string, string>;
  /** If true, return the raw Response instead of parsing JSON. */
  raw?: boolean;
}

interface ApiEnvelope<T = unknown> {
  data: T | null;
  errors: ShoptetApiError[] | null;
}

// ── Helpers ─────────────────────────────────────────────────────

function buildQueryString(params: Record<string, unknown>): string {
  const parts: string[] = [];
  for (const [key, value] of Object.entries(params)) {
    if (value === undefined || value === null) continue;
    if (Array.isArray(value)) {
      parts.push(`${encodeURIComponent(key)}=${encodeURIComponent(value.join(','))}`);
    } else {
      parts.push(`${encodeURIComponent(key)}=${encodeURIComponent(String(value))}`);
    }
  }
  return parts.length > 0 ? `?${parts.join('&')}` : '';
}

// ── Client ──────────────────────────────────────────────────────

export class HttpClient {
  private readonly baseUrl: string;
  private readonly auth: AuthStrategy;
  private readonly timeout: number;
  private readonly logger: Logger;
  private readonly onDeprecation?: (endpoint: string, sunset: string | null) => void;
  private customHeaders: Record<string, string> = {};

  constructor(options: HttpClientOptions) {
    this.baseUrl = (options.baseUrl ?? 'https://api.myshoptet.com').replace(/\/$/, '');
    this.auth = options.auth;
    this.timeout = options.timeout ?? 30_000;
    this.logger = options.logger ?? nullLogger;
    this.onDeprecation = options.onDeprecation;
  }

  setHeader(name: string, value: string): void {
    this.customHeaders[name] = value;
  }

  removeHeader(name: string): void {
    delete this.customHeaders[name];
  }

  getAuth(): AuthStrategy {
    return this.auth;
  }

  // ── Core request method ─────────────────────────────────────

  async request<T = unknown>(options: RequestOptions): Promise<T> {
    const url = `${this.baseUrl}${options.path}${buildQueryString(options.query ?? {})}`;
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), this.timeout);

    const headers: Record<string, string> = {
      ...this.auth.getHeaders(),
      ...this.customHeaders,
      ...options.headers,
    };

    if (options.body !== undefined && !headers['Content-Type']) {
      headers['Content-Type'] = 'application/json';
    }

    this.logger.debug(`${options.method} ${url}`);

    let response: Response;
    try {
      response = await fetch(url, {
        method: options.method,
        headers,
        body: options.body !== undefined ? JSON.stringify(options.body) : undefined,
        signal: controller.signal,
      });
    } catch (err) {
      clearTimeout(timer);
      if (err instanceof DOMException && err.name === 'AbortError') {
        throw new Error(`Request timed out after ${this.timeout}ms: ${options.method} ${options.path}`);
      }
      throw err;
    } finally {
      clearTimeout(timer);
    }

    // Check for deprecation headers
    const deprecated = response.headers.get('X-Shoptet-Deprecated');
    if (deprecated && this.onDeprecation) {
      const sunset = response.headers.get('Sunset');
      this.onDeprecation(options.path, sunset);
    }

    // Return raw response for binary endpoints (PDF, ISDOC)
    if (options.raw) {
      if (!response.ok) {
        await this.handleErrorResponse(response, options.path);
      }
      return response as unknown as T;
    }

    // Parse JSON envelope
    const contentType = response.headers.get('Content-Type') ?? '';
    if (!contentType.includes('application/json')) {
      if (!response.ok) {
        throw createShoptetError(response.status, [
          { errorCode: 'unexpected-content-type', message: `Expected JSON, got ${contentType}`, instance: options.path },
        ]);
      }
      return response as unknown as T;
    }

    const envelope = (await response.json()) as ApiEnvelope<T>;

    // Handle rate limiting
    if (response.status === 429) {
      const retryAfterHeader = response.headers.get('Retry-After');
      const retryAfter = retryAfterHeader ? new Date(retryAfterHeader) : null;
      throw createShoptetError(429, envelope.errors ?? [], retryAfter);
    }

    // Handle 401 — attempt token refresh for addon auth
    if (response.status === 401 && this.auth.refreshToken) {
      this.logger.info('Access token expired, attempting refresh...');
      try {
        await this.auth.refreshToken();
        // Retry the request once with new token
        return this.request(options);
      } catch {
        throw createShoptetError(401, envelope.errors ?? []);
      }
    }

    // Handle other errors
    if (!response.ok) {
      throw createShoptetError(response.status, envelope.errors ?? []);
    }

    // If data is null but no errors (some endpoints intentionally return null), return null
    return envelope.data as T;
  }

  private async handleErrorResponse(response: Response, path: string): Promise<never> {
    let errors: ShoptetApiError[] = [];
    try {
      const body = await response.json() as ApiEnvelope;
      errors = body.errors ?? [];
    } catch {
      errors = [{ errorCode: 'unknown', message: response.statusText, instance: path }];
    }
    throw createShoptetError(response.status, errors);
  }

  // ── Convenience methods ─────────────────────────────────────

  async get<T = unknown>(path: string, query?: Record<string, unknown>): Promise<T> {
    return this.request<T>({ method: 'GET', path, query });
  }

  async post<T = unknown>(path: string, body?: unknown, query?: Record<string, unknown>): Promise<T> {
    return this.request<T>({ method: 'POST', path, body, query });
  }

  async patch<T = unknown>(path: string, body?: unknown, query?: Record<string, unknown>): Promise<T> {
    return this.request<T>({ method: 'PATCH', path, body, query });
  }

  async put<T = unknown>(path: string, body?: unknown, query?: Record<string, unknown>): Promise<T> {
    return this.request<T>({ method: 'PUT', path, body, query });
  }

  async delete<T = unknown>(path: string, body?: unknown, query?: Record<string, unknown>): Promise<T> {
    return this.request<T>({ method: 'DELETE', path, body, query });
  }

  async getRaw(path: string, query?: Record<string, unknown>): Promise<Response> {
    return this.request<Response>({ method: 'GET', path, query, raw: true });
  }
}
