import { BaseResource } from './base-resource.js';
import type { Paginator } from '../pagination/paginator.js';
import type {
  Stock,
  StockMovement,
  StockSupply,
  StockMovementsParams,
  StockSuppliesParams,
  UpdateStockQuantityData,
} from '../types/stocks.js';

export class StocksResource extends BaseResource {
  /** List stocks/warehouses. */
  async list(): Promise<Stock[]> {
    const data = await this.http.get<{ stocks: Stock[] }>('/api/stocks');
    return data?.stocks ?? [];
  }

  /** Get stock detail. */
  async get(id: number): Promise<Stock> {
    return this.http.get<Stock>(`/api/stocks/${id}`);
  }

  /** List stock movements for a specific warehouse. */
  async listMovements(
    stockId: number,
    params: StockMovementsParams = {},
  ): Promise<Paginator<StockMovement>> {
    return this.paginate<StockMovement>(
      `/api/stocks/${stockId}/movements`,
      this.buildQuery(params),
      'movements',
    );
  }

  /** Update stock quantities (batch, max 300 per call). */
  async updateQuantity(stockId: number, data: UpdateStockQuantityData): Promise<unknown> {
    return this.http.patch(`/api/stocks/${stockId}/movements`, data);
  }

  /** Get the last stock movement for a warehouse. */
  async getLastMovement(stockId: number): Promise<unknown> {
    return this.http.get(`/api/stocks/${stockId}/movements/last`);
  }

  /** List product supplies in a specific stock. */
  async listSupplies(
    stockId: number,
    params: StockSuppliesParams = {},
  ): Promise<Paginator<StockSupply>> {
    return this.paginate<StockSupply>(
      `/api/stocks/${stockId}/supplies`,
      this.buildQuery(params),
      'supplies',
    );
  }
}
