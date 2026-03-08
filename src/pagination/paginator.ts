import type { HttpClient } from '../client/http-client.js';
import type { PaginationInfo } from '../types/common.js';

/**
 * A page of results from a paginated Shoptet API endpoint.
 * Implements `AsyncIterable` to allow iterating over all pages automatically.
 */
export class Paginator<T> implements AsyncIterable<T> {
  private readonly httpClient: HttpClient;
  private readonly path: string;
  private readonly baseQuery: Record<string, unknown>;
  private readonly dataKey: string;

  public readonly items: T[];
  public readonly paginator: PaginationInfo;

  constructor(
    httpClient: HttpClient,
    path: string,
    baseQuery: Record<string, unknown>,
    dataKey: string,
    items: T[],
    paginatorInfo: PaginationInfo,
  ) {
    this.httpClient = httpClient;
    this.path = path;
    this.baseQuery = baseQuery;
    this.dataKey = dataKey;
    this.items = items;
    this.paginator = paginatorInfo;
  }

  get page(): number {
    return this.paginator.page;
  }

  get pageCount(): number {
    return this.paginator.pageCount;
  }

  get totalCount(): number {
    return this.paginator.totalCount;
  }

  get itemsPerPage(): number {
    return this.paginator.itemsPerPage;
  }

  hasNextPage(): boolean {
    return this.paginator.page < this.paginator.pageCount;
  }

  hasPreviousPage(): boolean {
    return this.paginator.page > 1;
  }

  async nextPage(): Promise<Paginator<T>> {
    if (!this.hasNextPage()) {
      throw new RangeError('No next page available');
    }
    return Paginator.fetch<T>(
      this.httpClient,
      this.path,
      { ...this.baseQuery, page: this.paginator.page + 1 },
      this.dataKey,
    );
  }

  async previousPage(): Promise<Paginator<T>> {
    if (!this.hasPreviousPage()) {
      throw new RangeError('No previous page available');
    }
    return Paginator.fetch<T>(
      this.httpClient,
      this.path,
      { ...this.baseQuery, page: this.paginator.page - 1 },
      this.dataKey,
    );
  }

  /**
   * Iterate over ALL items across ALL pages.
   * ```ts
   * for await (const order of paginator) { ... }
   * ```
   */
  async *[Symbol.asyncIterator](): AsyncIterator<T> {
    // eslint-disable-next-line @typescript-eslint/no-this-alias
    let current: Paginator<T> = this;
    while (true) {
      for (const item of current.items) {
        yield item;
      }
      if (!current.hasNextPage()) break;
      current = await current.nextPage();
    }
  }

  /**
   * Fetch a page from the API and construct a Paginator.
   */
  static async fetch<T>(
    httpClient: HttpClient,
    path: string,
    query: Record<string, unknown>,
    dataKey: string,
  ): Promise<Paginator<T>> {
    const data = await httpClient.get<Record<string, unknown>>(path, query);
    const items = ((data?.[dataKey] as T[]) ?? []);
    const paginatorInfo = (data?.['paginator'] as PaginationInfo) ?? {
      totalCount: items.length,
      page: 1,
      pageCount: 1,
      itemsOnPage: items.length,
      itemsPerPage: 50,
    };
    return new Paginator<T>(httpClient, path, query, dataKey, items, paginatorInfo);
  }
}
