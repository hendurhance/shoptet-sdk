import type { HttpClient } from '../client/http-client.js';
import { Paginator } from '../pagination/paginator.js';
import type { AsyncJob } from '../types/common.js';

/**
 * Base class for all resource modules.
 * Provides typed convenience methods and query param serialization.
 */
export abstract class BaseResource {
  protected readonly http: HttpClient;

  constructor(httpClient: HttpClient) {
    this.http = httpClient;
  }

  /**
   * Build a flat query object from typed params.
   * Converts `include: ['a', 'b']` → `include: 'a,b'` and strips undefined values.
   */
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  protected buildQuery(params: Record<string, any> = {}): Record<string, unknown> {
    const query: Record<string, unknown> = {};
    for (const [key, value] of Object.entries(params)) {
      if (value === undefined || value === null) continue;
      if (key === 'include' && Array.isArray(value)) {
        query[key] = value.join(',');
      } else {
        query[key] = value;
      }
    }
    return query;
  }

  /**
   * Fetch a paginated list from an API endpoint.
   */
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  protected paginate<T>(
    path: string,
    params: Record<string, any>,
    dataKey: string,
  ): Promise<Paginator<T>> {
    return Paginator.fetch<T>(this.http, path, this.buildQuery(params), dataKey);
  }

  /**
   * Start an async job (snapshot endpoint) and return the job info.
   */
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  protected async startJob(
    path: string,
    params: Record<string, any> = {},
  ): Promise<AsyncJob> {
    const data = await this.http.get<AsyncJob>(path, this.buildQuery(params));
    return data;
  }

  /**
   * Download a binary file (PDF, ISDOC) as an ArrayBuffer.
   */
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  protected async downloadBinary(
    path: string,
    params: Record<string, any> = {},
  ): Promise<ArrayBuffer> {
    const response = await this.http.getRaw(path, this.buildQuery(params));
    return response.arrayBuffer();
  }
}
