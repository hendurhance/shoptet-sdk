/**
 * Structured error from the Shoptet API response `errors[]` array.
 */
export interface ShoptetApiError {
  errorCode: string;
  message: string;
  instance: string;
}

/**
 * Base error for all Shoptet SDK errors.
 */
export class ShoptetError extends Error {
  public readonly statusCode: number;
  public readonly errorCode: string;
  public readonly instance: string;
  public readonly errors: ShoptetApiError[];

  constructor(
    message: string,
    statusCode: number,
    errors: ShoptetApiError[] = [],
  ) {
    super(message);
    this.name = 'ShoptetError';
    this.statusCode = statusCode;
    this.errors = errors;
    this.errorCode = errors[0]?.errorCode ?? 'unknown';
    this.instance = errors[0]?.instance ?? 'unknown';
  }
}

/** 400 — Validation failed. Do not retry. */
export class ValidationError extends ShoptetError {
  constructor(message: string, errors: ShoptetApiError[] = []) {
    super(message, 400, errors);
    this.name = 'ValidationError';
  }
}

/** 401 — Invalid or expired token. */
export class AuthenticationError extends ShoptetError {
  constructor(message: string, errors: ShoptetApiError[] = []) {
    super(message, 401, errors);
    this.name = 'AuthenticationError';
  }
}

/** 403 — Token lacks rights for this endpoint. */
export class ForbiddenError extends ShoptetError {
  constructor(message: string, errors: ShoptetApiError[] = []) {
    super(message, 403, errors);
    this.name = 'ForbiddenError';
  }
}

/** 404 — Entity or endpoint not found. */
export class NotFoundError extends ShoptetError {
  constructor(message: string, errors: ShoptetApiError[] = []) {
    super(message, 404, errors);
    this.name = 'NotFoundError';
  }
}

/** 409 — Conflict (duplicate data, broken relation). */
export class ConflictError extends ShoptetError {
  constructor(message: string, errors: ShoptetApiError[] = []) {
    super(message, 409, errors);
    this.name = 'ConflictError';
  }
}

/** 413 — Too many entities in a single request. */
export class PayloadTooLargeError extends ShoptetError {
  constructor(message: string, errors: ShoptetApiError[] = []) {
    super(message, 413, errors);
    this.name = 'PayloadTooLargeError';
  }
}

/** 422 — Request body does not match expected JSON schema. Do not retry. */
export class UnprocessableEntityError extends ShoptetError {
  constructor(message: string, errors: ShoptetApiError[] = []) {
    super(message, 422, errors);
    this.name = 'UnprocessableEntityError';
  }
}

/** 423 — Write endpoint is locked (concurrent request). Retry later. */
export class LockedError extends ShoptetError {
  constructor(message: string, errors: ShoptetApiError[] = []) {
    super(message, 423, errors);
    this.name = 'LockedError';
  }
}

/** 429 — Rate limit exceeded. Check `retryAfter` for when to retry. */
export class RateLimitError extends ShoptetError {
  public readonly retryAfter: Date | null;

  constructor(
    message: string,
    errors: ShoptetApiError[] = [],
    retryAfter: Date | null = null,
  ) {
    super(message, 429, errors);
    this.name = 'RateLimitError';
    this.retryAfter = retryAfter;
  }
}

/** 500 — Internal server error. May be temporary. */
export class ServerError extends ShoptetError {
  constructor(message: string, errors: ShoptetApiError[] = []) {
    super(message, 500, errors);
    this.name = 'ServerError';
  }
}

/** 503 — System maintenance. Retry later. */
export class MaintenanceError extends ShoptetError {
  constructor(message: string, errors: ShoptetApiError[] = []) {
    super(message, 503, errors);
    this.name = 'MaintenanceError';
  }
}

/**
 * Map an HTTP status code + API error array to a specific ShoptetError subclass.
 */
export function createShoptetError(
  statusCode: number,
  errors: ShoptetApiError[],
  retryAfter?: Date | null,
): ShoptetError {
  const message = errors[0]?.message ?? `HTTP ${statusCode}`;

  switch (statusCode) {
    case 400:
      return new ValidationError(message, errors);
    case 401:
      return new AuthenticationError(message, errors);
    case 403:
      return new ForbiddenError(message, errors);
    case 404:
      return new NotFoundError(message, errors);
    case 409:
      return new ConflictError(message, errors);
    case 413:
      return new PayloadTooLargeError(message, errors);
    case 422:
      return new UnprocessableEntityError(message, errors);
    case 423:
      return new LockedError(message, errors);
    case 429:
      return new RateLimitError(message, errors, retryAfter ?? null);
    case 503:
      return new MaintenanceError(message, errors);
    default:
      if (statusCode >= 500) {
        return new ServerError(message, errors);
      }
      return new ShoptetError(message, statusCode, errors);
  }
}
