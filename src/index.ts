// ── Main Client ─────────────────────────────────────────────────
export { ShoptetClient } from './shoptet-client.js';
export type { ShoptetClientOptions } from './shoptet-client.js';

// ── Auth ────────────────────────────────────────────────────────
export { createAuth, PrivateAuth, AddonAuth, InMemoryTokenStorage } from './client/auth.js';
export type { AuthStrategy, AuthConfig, PrivateAuthConfig, AddonAuthConfig, TokenStorage } from './client/auth.js';

// ── HTTP Client ─────────────────────────────────────────────────
export { HttpClient } from './client/http-client.js';
export type { HttpClientOptions, RequestOptions } from './client/http-client.js';

// ── Errors ──────────────────────────────────────────────────────
export {
  ShoptetError,
  ValidationError,
  AuthenticationError,
  ForbiddenError,
  NotFoundError,
  ConflictError,
  PayloadTooLargeError,
  UnprocessableEntityError,
  LockedError,
  RateLimitError,
  ServerError,
  MaintenanceError,
  createShoptetError,
} from './errors/index.js';
export type { ShoptetApiError } from './errors/index.js';

// ── Pagination ──────────────────────────────────────────────────
export { Paginator } from './pagination/paginator.js';

// ── Types ───────────────────────────────────────────────────────
export * from './types/index.js';

// ── Resources (for advanced / extension use) ────────────────────
export * from './resources/index.js';
