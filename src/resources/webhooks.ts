import { BaseResource } from './base-resource.js';
import type {
  Webhook,
  RegisterWebhookData,
  UpdateWebhookData,
  WebhookNotification,
} from '../types/webhooks.js';

export class WebhooksResource extends BaseResource {
  /** List registered webhooks. */
  async list(): Promise<Webhook[]> {
    const data = await this.http.get<{ webhooks: Webhook[] }>('/api/webhooks');
    return data?.webhooks ?? [];
  }

  /** Get a single webhook by ID. */
  async get(id: number): Promise<Webhook> {
    return this.http.get<Webhook>(`/api/webhooks/${id}`);
  }

  /** Register one or more webhook endpoints. */
  async register(data: RegisterWebhookData): Promise<unknown> {
    return this.http.post('/api/webhooks', data);
  }

  /** Update a webhook by ID. */
  async update(id: number, data: UpdateWebhookData): Promise<Webhook> {
    return this.http.patch<Webhook>(`/api/webhooks/${id}`, data);
  }

  /** Delete a webhook by ID. */
  async delete(id: number): Promise<void> {
    await this.http.delete(`/api/webhooks/${id}`);
  }

  /** Generate a new webhook signature key. */
  async renewSignatureKey(): Promise<unknown> {
    return this.http.post('/api/webhooks/renew-signature-key', {});
  }

  /** List last webhook notification logs. */
  async listNotifications(): Promise<WebhookNotification[]> {
    const data = await this.http.get<{ notifications: WebhookNotification[] }>(
      '/api/webhooks/notifications',
    );
    return data?.notifications ?? [];
  }
}
