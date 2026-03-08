import { BaseResource } from './base-resource.js';

export class PaymentGatewaysResource extends BaseResource {
  /** Get payment status/gateway information. */
  async get(paymentCode: string): Promise<unknown> {
    return this.http.get(`/api/payment-status/${encodeURIComponent(paymentCode)}`);
  }

  /** Update payment status. */
  async update(paymentCode: string, data: unknown): Promise<unknown> {
    return this.http.patch(`/api/payment-status/${encodeURIComponent(paymentCode)}`, data);
  }
}
