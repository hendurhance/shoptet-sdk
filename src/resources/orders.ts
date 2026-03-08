import { BaseResource } from './base-resource.js';
import type { Paginator } from '../pagination/paginator.js';
import type { AsyncJob } from '../types/common.js';
import type {
  Order,
  OrderListParams,
  OrderDetailParams,
  OrderSnapshotParams,
  OrderStatusChangeParams,
  OrderCreateParams,
  OrderCopyParams,
  CreateOrderData,
  UpdateOrderHeadData,
  UpdateOrderStatusData,
  UpdateOrderNotesData,
  BulkOrderStatusChangeData,
  OrderCopyData,
  OrderChange,
  OrderChangesParams,
  OrderStatusDetail,
  OrderSourceDetail,
  OrderHistoryItem,
  CreateOrderRemarkData,
  CreateOrderItemBody,
  UpdateOrderItemBody,
  OrderGift,
  CreateOrderGiftData,
} from '../types/orders.js';

export class OrdersResource extends BaseResource {
  // ── List / Detail / Snapshot ──────────────────────────────────

  /** List orders with pagination and filtering. */
  async list(params: OrderListParams = {}): Promise<Paginator<Order>> {
    return this.paginate<Order>('/api/orders', this.buildQuery(params), 'orders');
  }

  /** Get a single order by code. */
  async get(code: string, params: OrderDetailParams = {}): Promise<Order> {
    return this.http.get<Order>(`/api/orders/${encodeURIComponent(code)}`, this.buildQuery(params));
  }

  /** Start an async snapshot job for all orders. */
  async snapshot(params: OrderSnapshotParams = {}): Promise<AsyncJob> {
    return this.startJob('/api/orders/snapshot', params);
  }

  // ── Create / Update / Delete ──────────────────────────────────

  /** Create a new order. */
  async create(data: CreateOrderData, params: OrderCreateParams = {}): Promise<Order> {
    return this.http.post<Order>('/api/orders', data, this.buildQuery(params));
  }

  /** Delete an order by code. */
  async delete(code: string): Promise<void> {
    await this.http.delete(`/api/orders/${encodeURIComponent(code)}`);
  }

  /** Update order head (billing/delivery address, email, phone). */
  async updateHead(code: string, data: UpdateOrderHeadData): Promise<Order> {
    return this.http.patch<Order>(`/api/orders/${encodeURIComponent(code)}/head`, data);
  }

  /** Update order status, paid flag, or payment method. */
  async updateStatus(
    code: string,
    data: UpdateOrderStatusData,
    params: OrderStatusChangeParams = {},
  ): Promise<Order> {
    return this.http.patch<Order>(
      `/api/orders/${encodeURIComponent(code)}/status`,
      data,
      this.buildQuery(params),
    );
  }

  /** Update order remarks and additional fields. */
  async updateNotes(code: string, data: UpdateOrderNotesData): Promise<void> {
    await this.http.patch(`/api/orders/${encodeURIComponent(code)}/notes`, data);
  }

  /** Bulk order status change for multiple order codes. */
  async bulkStatusChange(
    data: BulkOrderStatusChangeData,
    params: OrderStatusChangeParams = {},
  ): Promise<unknown> {
    return this.http.patch('/api/orders/status-change', data, this.buildQuery(params));
  }

  /** Copy an order. */
  async copy(code: string, data: OrderCopyData, params: OrderCopyParams = {}): Promise<Order> {
    return this.http.post<Order>(
      `/api/orders/${encodeURIComponent(code)}/copy`,
      data,
      this.buildQuery(params),
    );
  }

  /** Batch order insertion (async). */
  async batchCreate(data: unknown): Promise<AsyncJob> {
    return this.http.post<AsyncJob>('/api/orders/batch', data);
  }

  // ── PDF Download ──────────────────────────────────────────────

  /** Download order as PDF (returns ArrayBuffer). */
  async downloadPdf(code: string): Promise<ArrayBuffer> {
    return this.downloadBinary(`/api/orders/${encodeURIComponent(code)}/pdf`);
  }

  // ── Order Statuses / Sources / Changes ────────────────────────

  /** List order statuses. */
  async listStatuses(): Promise<OrderStatusDetail[]> {
    const data = await this.http.get<{ statuses: OrderStatusDetail[] }>('/api/orders/statuses');
    return data?.statuses ?? [];
  }

  /** List order sources. */
  async listSources(): Promise<OrderSourceDetail[]> {
    const data = await this.http.get<{ sources: OrderSourceDetail[] }>('/api/orders/sources');
    return data?.sources ?? [];
  }

  /** Get last order changes. */
  async listChanges(params: OrderChangesParams = {}): Promise<Paginator<OrderChange>> {
    return this.paginate<OrderChange>('/api/orders/changes', this.buildQuery(params), 'changes');
  }

  /** List orders with product claims. */
  async listClaims(params: { page?: number; itemsPerPage?: number } = {}): Promise<Paginator<unknown>> {
    return this.paginate<unknown>('/api/orders/claims', this.buildQuery(params), 'claims');
  }

  // ── Order History ─────────────────────────────────────────────

  /** List remarks for an order. */
  async listHistory(code: string): Promise<OrderHistoryItem[]> {
    const data = await this.http.get<{ historyItems: OrderHistoryItem[] }>(
      `/api/orders/${encodeURIComponent(code)}/history`,
    );
    return data?.historyItems ?? [];
  }

  /** Add a remark to order history. */
  async createRemark(code: string, data: CreateOrderRemarkData): Promise<OrderHistoryItem> {
    return this.http.post<OrderHistoryItem>(
      `/api/orders/${encodeURIComponent(code)}/history`,
      data,
    );
  }

  /** Delete an order history item. */
  async deleteHistoryItem(code: string, id: number): Promise<void> {
    await this.http.delete(`/api/orders/${encodeURIComponent(code)}/history/${id}`);
  }

  /** Snapshot of all order history remarks (async). */
  async historySnapshot(params: { orderCodes?: string } = {}): Promise<AsyncJob> {
    return this.startJob('/api/orders/history/snapshot', params);
  }

  // ── Order Items ───────────────────────────────────────────────

  /** Add an item to an order. */
  async addItem(code: string, data: CreateOrderItemBody): Promise<unknown> {
    return this.http.post(`/api/orders/${encodeURIComponent(code)}/item`, data);
  }

  /** Update an order item. */
  async updateItem(code: string, itemId: number, data: UpdateOrderItemBody): Promise<unknown> {
    return this.http.patch(`/api/orders/${encodeURIComponent(code)}/item/${itemId}`, data);
  }

  /** Delete an order item. */
  async deleteItem(code: string, itemId: number): Promise<void> {
    await this.http.delete(`/api/orders/${encodeURIComponent(code)}/item/${itemId}`);
  }

  /** Add surcharge parameters to an order item. */
  async addItemSurchargeParameters(
    code: string,
    itemId: number,
    data: unknown,
  ): Promise<unknown> {
    return this.http.post(
      `/api/orders/${encodeURIComponent(code)}/item/${itemId}/surcharge-parameters`,
      data,
    );
  }

  /** Delete surcharge parameters from an order item. */
  async deleteItemSurchargeParameters(
    code: string,
    itemId: number,
    relationId: number,
  ): Promise<void> {
    await this.http.delete(
      `/api/orders/${encodeURIComponent(code)}/item/${itemId}/surcharge-parameters/${relationId}`,
    );
  }

  // ── Order Payment ─────────────────────────────────────────────

  /** Add payment to an order. */
  async addPayment(code: string, data: unknown): Promise<unknown> {
    return this.http.post(`/api/orders/${encodeURIComponent(code)}/payment`, data);
  }

  /** Update order payment. */
  async updatePayment(code: string, paymentId: number, data: unknown): Promise<unknown> {
    return this.http.patch(`/api/orders/${encodeURIComponent(code)}/payment/${paymentId}`, data);
  }

  // ── Order Shipping ────────────────────────────────────────────

  /** Add shipping to an order. */
  async addShipping(code: string, data: unknown): Promise<unknown> {
    return this.http.post(`/api/orders/${encodeURIComponent(code)}/shipping`, data);
  }

  /** Update order shipping. */
  async updateShipping(code: string, shippingId: number, data: unknown): Promise<unknown> {
    return this.http.patch(`/api/orders/${encodeURIComponent(code)}/shipping/${shippingId}`, data);
  }

  // ── Order Gifts ───────────────────────────────────────────────

  /** List order gifts. */
  async listGifts(): Promise<OrderGift[]> {
    const data = await this.http.get<{ gifts: OrderGift[] }>('/api/orders/gifts');
    return data?.gifts ?? [];
  }

  /** Add an order gift. */
  async addGift(data: CreateOrderGiftData): Promise<OrderGift> {
    return this.http.post<OrderGift>('/api/orders/gifts', data);
  }

  /** Delete an order gift. */
  async deleteGift(id: number): Promise<void> {
    await this.http.delete(`/api/orders/gifts/${id}`);
  }

  /** Get order gift settings. */
  async getGiftSettings(): Promise<unknown> {
    return this.http.get('/api/orders/gifts/settings');
  }

  /** Update order gift settings. */
  async updateGiftSettings(data: unknown): Promise<unknown> {
    return this.http.patch('/api/orders/gifts/settings', data);
  }
}
