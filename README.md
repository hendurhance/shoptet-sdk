# shoptet-sdk

A fully-typed TypeScript SDK for the [Shoptet REST API](https://api.myshoptet.com/). Covers **280+ endpoints** across 30+ resource groups with zero runtime dependencies.

## Features

- **Two auth modes**: Private API token and Addon (OAuth2) with automatic token refresh
- **Full TypeScript types**: Request params, response models, and enums — all compile-time checked
- **Pagination**: `Paginator<T>` with `AsyncIterable` support — `for await (const item of paginator)`
- **Error hierarchy**: Typed error classes mapping every Shoptet HTTP status code
- **Dual output**: ESM + CJS bundles with `.d.ts` declarations
- **Zero dependencies**: Uses native `fetch` (Node 18+)
- **Deprecation detection**: Optional callback when API endpoints are deprecated

## Installation

```bash
npm install shoptet-sdk
```

**Requires Node.js 18+** (for native `fetch` support).

## Quick Start

### Private API Token

```typescript
import { ShoptetClient } from 'shoptet-sdk';

const client = new ShoptetClient({
  auth: { type: 'private', token: 'your-private-api-token' },
});

// List orders
const orders = await client.orders.list({ page: 1 });
console.log(orders.items);

// Get a single product
const product = await client.products.get('product-guid', {
  include: ['variants', 'images'],
});
```

### Addon (OAuth2) Auth

```typescript
import { ShoptetClient } from 'shoptet-sdk';

const client = new ShoptetClient({
  auth: {
    type: 'addon',
    eshopUrl: 'https://my-shop.myshoptet.com',
    oauthToken: 'your-long-lived-oauth-token',
  },
});

// Initialize fetches the first access token
await client.initialize();

// Use as normal — 401s automatically trigger token refresh
const info = await client.eshop.getInfo();
```

## Pagination

All list endpoints return a `Paginator<T>`:

```typescript
const page = await client.orders.list({ page: 1, itemsPerPage: 20 });

console.log(page.items);          // Order[]
console.log(page.totalCount);     // Total number of orders
console.log(page.hasNextPage());  // boolean

// Navigate manually
if (page.hasNextPage()) {
  const next = await page.nextPage();
}

// Or iterate all pages automatically
for await (const order of client.orders.list()) {
  console.log(order.code);
}
```

## Error Handling

The SDK throws typed errors matching Shoptet API status codes:

```typescript
import { NotFoundError, RateLimitError, ValidationError } from 'shoptet-sdk';

try {
  await client.orders.get('non-existent');
} catch (err) {
  if (err instanceof NotFoundError) {
    console.log('Order not found:', err.errorCode);
  } else if (err instanceof RateLimitError) {
    console.log('Rate limited, retry after:', err.retryAfter);
  } else if (err instanceof ValidationError) {
    console.log('Validation errors:', err.errors);
  }
}
```

| Status | Error Class              |
|--------|--------------------------|
| 400    | `ValidationError`        |
| 401    | `AuthenticationError`    |
| 403    | `ForbiddenError`         |
| 404    | `NotFoundError`          |
| 409    | `ConflictError`          |
| 413    | `PayloadTooLargeError`   |
| 422    | `UnprocessableEntityError` |
| 423    | `LockedError`            |
| 429    | `RateLimitError`         |
| 500    | `ServerError`            |
| 503    | `MaintenanceError`       |

## Available Resources

Access resources via the `ShoptetClient` instance:

| Accessor | Description |
|---|---|
| `client.eshop` | Eshop info, design, document settings |
| `client.orders` | Orders CRUD, status changes, items, payments, shipping, history |
| `client.products` | Products CRUD, variants, images, parameters, flags |
| `client.customers` | Customers CRUD, accounts, delivery addresses |
| `client.categories` | Categories CRUD, tree |
| `client.brands` | Brands CRUD |
| `client.priceLists` | Price lists CRUD, customer assignments |
| `client.invoices` | Invoices list, detail, PDF/ISDOC download |
| `client.proformaInvoices` | Proforma invoices |
| `client.creditNotes` | Credit notes CRUD, items |
| `client.deliveryNotes` | Delivery notes |
| `client.proofPayments` | Proof of payments CRUD |
| `client.webhooks` | Webhook registration and management |
| `client.stocks` | Stocks, movements, supplies, quantity updates |
| `client.discountCoupons` | Discount coupons, templates, sets |
| `client.quantityDiscounts` | Quantity discount rules |
| `client.volumeDiscounts` | Volume discount rules |
| `client.xyDiscounts` | XY discount rules |
| `client.paymentMethods` | Payment methods |
| `client.shippingMethods` | Shipping methods |
| `client.salesChannels` | Sales channels |
| `client.articles` | Blog articles |
| `client.pages` | Static pages |
| `client.reviews` | Product reviews |
| `client.templates` | Email/document templates |
| `client.mailingLists` | Mailing lists and subscribers |
| `client.suppliers` | Suppliers |
| `client.shippingRequests` | Shipping requests and packages |
| `client.jobs` | Async job status and polling |
| `client.files` | File management |
| `client.endpoints` | Available API endpoints |
| `client.exports` | Data exports |

## Async Jobs (Snapshots)

Snapshot endpoints return a job ID. Use the `jobs` resource to poll:

```typescript
const job = await client.orders.snapshot();
const result = await client.jobs.waitForJob(job.jobId);
console.log(result);
```

## Binary Downloads

Download invoices, credit notes, and other documents as PDF/ISDOC:

```typescript
const pdf = await client.invoices.downloadPdf('INV-001');
// pdf is an ArrayBuffer — write to file or stream
```

## Deprecation Warnings

Get notified when using deprecated API endpoints:

```typescript
const client = new ShoptetClient({
  auth: { type: 'private', token: 'your-token' },
  onDeprecation: (endpoint, sunset) => {
    console.warn(`Deprecated: ${endpoint}, sunset: ${sunset}`);
  },
});
```

## Custom Token Storage (Addon Auth)

For production use with addon auth, implement `TokenStorage` to persist tokens:

```typescript
import { ShoptetClient, TokenStorage } from 'shoptet-sdk';

const redisStorage: TokenStorage = {
  async getToken(key) { /* read from Redis */ },
  async setToken(key, token, expiresAt) { /* write to Redis */ },
  async removeToken(key) { /* delete from Redis */ },
};

const client = new ShoptetClient({
  auth: {
    type: 'addon',
    eshopUrl: 'https://shop.myshoptet.com',
    oauthToken: 'oauth-token',
    tokenStorage: redisStorage,
  },
});
```

## Development

```bash
npm install            # Install dependencies
npm run typecheck      # Type check
npm run build          # Build ESM + CJS + .d.ts
npm test               # Run tests
```

## License

MIT
