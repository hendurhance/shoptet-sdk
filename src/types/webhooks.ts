import type { WebhookEvent } from './enums.js';

// ── Webhook ─────────────────────────────────────────────────────
export interface Webhook {
  id: number;
  event: WebhookEvent | string;
  url: string;
  created: string;
}

// ── Request Bodies ──────────────────────────────────────────────
export interface RegisterWebhookData {
  data: Array<{
    event: WebhookEvent | string;
    url: string;
  }>;
}

export interface UpdateWebhookData {
  data: {
    event?: WebhookEvent | string;
    url?: string;
  };
}

// ── Webhook Notification ────────────────────────────────────────
export interface WebhookNotification {
  id: number;
  event: string;
  url: string;
  statusCode?: number;
  creationTime: string;
  [key: string]: unknown;
}
