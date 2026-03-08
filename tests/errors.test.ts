import { describe, it, expect } from 'vitest';
import {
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
} from '../src/errors/index.js';

describe('Error Classes', () => {
  it('ShoptetError has correct properties', () => {
    const errors = [{ errorCode: 'test-error', message: 'Test', instance: '/api/orders' }];
    const error = new ShoptetError('Something went wrong', 500, errors);

    expect(error).toBeInstanceOf(Error);
    expect(error).toBeInstanceOf(ShoptetError);
    expect(error.statusCode).toBe(500);
    expect(error.errorCode).toBe('test-error');
    expect(error.instance).toBe('/api/orders');
    expect(error.errors).toEqual(errors);
    expect(error.message).toBe('Something went wrong');
  });

  it('RateLimitError carries retryAfter', () => {
    const retryDate = new Date('2025-01-01T00:00:00Z');
    const error = new RateLimitError('Rate limited', []);
    expect(error.statusCode).toBe(429);
    expect(error.retryAfter).toBeNull();

    const error2 = new RateLimitError('Rate limited', [], retryDate);
    expect(error2.retryAfter).toBe(retryDate);
  });
});

describe('createShoptetError factory', () => {
  const testCases: Array<{ status: number; expected: new (...args: any[]) => ShoptetError }> = [
    { status: 400, expected: ValidationError },
    { status: 401, expected: AuthenticationError },
    { status: 403, expected: ForbiddenError },
    { status: 404, expected: NotFoundError },
    { status: 409, expected: ConflictError },
    { status: 413, expected: PayloadTooLargeError },
    { status: 422, expected: UnprocessableEntityError },
    { status: 423, expected: LockedError },
    { status: 429, expected: RateLimitError },
    { status: 500, expected: ServerError },
    { status: 503, expected: MaintenanceError },
  ];

  for (const { status, expected } of testCases) {
    it(`maps status ${status} to ${expected.name}`, () => {
      const error = createShoptetError(status, [
        { errorCode: 'e', message: 'm', instance: '/test' },
      ]);
      expect(error).toBeInstanceOf(expected);
      expect(error.statusCode).toBe(status);
    });
  }

  it('falls back to base ShoptetError for unknown status codes', () => {
    const error = createShoptetError(418, []);
    expect(error).toBeInstanceOf(ShoptetError);
    expect(error.statusCode).toBe(418);
  });

  it('passes retryAfter to RateLimitError', () => {
    const retryDate = new Date('2025-06-01T12:00:00Z');
    const error = createShoptetError(429, [], retryDate);
    expect(error).toBeInstanceOf(RateLimitError);
    expect((error as RateLimitError).retryAfter).toBe(retryDate);
  });
});
