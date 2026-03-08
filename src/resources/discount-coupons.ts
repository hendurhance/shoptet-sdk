import { BaseResource } from './base-resource.js';
import type { Paginator } from '../pagination/paginator.js';
import type { AsyncJob } from '../types/common.js';
import type {
  DiscountCoupon,
  DiscountCouponListParams,
  CreateDiscountCouponsData,
  BulkDeleteDiscountCouponsData,
  DiscountCouponTemplate,
  CreateDiscountCouponTemplateData,
  CreateDiscountCouponSetData,
  UpdateDiscountCouponUsageData,
} from '../types/discount-coupons.js';

export class DiscountCouponsResource extends BaseResource {
  // ── Coupons ───────────────────────────────────────────────────

  async list(params: DiscountCouponListParams = {}): Promise<Paginator<DiscountCoupon>> {
    return this.paginate<DiscountCoupon>('/api/discount-coupons', this.buildQuery(params), 'discountCoupons');
  }

  async get(code: string): Promise<DiscountCoupon> {
    return this.http.get<DiscountCoupon>(`/api/discount-coupons/${encodeURIComponent(code)}`);
  }

  async snapshot(): Promise<AsyncJob> {
    return this.startJob('/api/discount-coupons/snapshot');
  }

  async create(data: CreateDiscountCouponsData): Promise<unknown> {
    return this.http.post('/api/discount-coupons', data);
  }

  async delete(code: string): Promise<void> {
    await this.http.delete(`/api/discount-coupons/${encodeURIComponent(code)}`);
  }

  /** Bulk delete discount coupons. */
  async bulkDelete(data: BulkDeleteDiscountCouponsData): Promise<unknown> {
    return this.http.delete('/api/discount-coupons', data);
  }

  /** Update coupon usage count. */
  async updateUsage(code: string, data: UpdateDiscountCouponUsageData): Promise<unknown> {
    return this.http.patch(`/api/discount-coupons/use/${encodeURIComponent(code)}`, data);
  }

  // ── Templates ─────────────────────────────────────────────────

  async listTemplates(): Promise<DiscountCouponTemplate[]> {
    const data = await this.http.get<{ templates: DiscountCouponTemplate[] }>(
      '/api/discount-coupons/templates',
    );
    return data?.templates ?? [];
  }

  async createTemplate(data: CreateDiscountCouponTemplateData): Promise<DiscountCouponTemplate> {
    return this.http.post<DiscountCouponTemplate>('/api/discount-coupons/templates', data);
  }

  async deleteTemplate(guid: string): Promise<void> {
    await this.http.delete(`/api/discount-coupons/templates/${encodeURIComponent(guid)}`);
  }

  // ── Sets (batch generation) ───────────────────────────────────

  async createSet(data: CreateDiscountCouponSetData): Promise<unknown> {
    return this.http.post('/api/discount-coupons/set', data);
  }
}
