import { BaseResource } from './base-resource.js';

export class ShippingRequestsResource extends BaseResource {
  /** Get cart details for a shipping request. */
  async getCartDetails(shippingRequestCode: string, shippingGuid: string): Promise<unknown> {
    return this.http.get(
      `/api/shipping-request/${encodeURIComponent(shippingRequestCode)}/${encodeURIComponent(shippingGuid)}`,
    );
  }

  /** Update shipping price & data. */
  async updateShippingData(shippingRequestCode: string, shippingGuid: string, data: unknown): Promise<unknown> {
    return this.http.put(
      `/api/shipping-request/${encodeURIComponent(shippingRequestCode)}/${encodeURIComponent(shippingGuid)}`,
      data,
    );
  }

  /** Get status of order related to a shipping request. */
  async getOrderStatus(shippingRequestCode: string, shippingGuid: string): Promise<unknown> {
    return this.http.get(
      `/api/shipping-request/${encodeURIComponent(shippingRequestCode)}/${encodeURIComponent(shippingGuid)}/status`,
    );
  }
}
