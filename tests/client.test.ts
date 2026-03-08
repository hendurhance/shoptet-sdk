import { describe, it, expect } from 'vitest';
import { ShoptetClient } from '../src/shoptet-client.js';
import { EshopResource } from '../src/resources/eshop.js';
import { OrdersResource } from '../src/resources/orders.js';
import { ProductsResource } from '../src/resources/products.js';
import { CustomersResource } from '../src/resources/customers.js';
import { WebhooksResource } from '../src/resources/webhooks.js';
import { InvoicesResource } from '../src/resources/invoices.js';
import { StocksResource } from '../src/resources/stocks.js';

describe('ShoptetClient', () => {
  const client = new ShoptetClient({
    auth: { type: 'private', token: 'test-token' },
    baseUrl: 'https://api.test.com',
  });

  it('constructs without error', () => {
    expect(client).toBeInstanceOf(ShoptetClient);
  });

  it('lazily creates resource instances', () => {
    expect(client.eshop).toBeInstanceOf(EshopResource);
    expect(client.orders).toBeInstanceOf(OrdersResource);
    expect(client.products).toBeInstanceOf(ProductsResource);
    expect(client.customers).toBeInstanceOf(CustomersResource);
    expect(client.webhooks).toBeInstanceOf(WebhooksResource);
    expect(client.invoices).toBeInstanceOf(InvoicesResource);
    expect(client.stocks).toBeInstanceOf(StocksResource);
  });

  it('returns same resource instance on repeated access', () => {
    const orders1 = client.orders;
    const orders2 = client.orders;
    expect(orders1).toBe(orders2);
  });

  it('constructs with addon auth config', () => {
    const addonClient = new ShoptetClient({
      auth: {
        type: 'addon',
        eshopUrl: 'https://shop.myshoptet.com',
        oauthToken: 'oauth-tok',
      },
    });
    expect(addonClient).toBeInstanceOf(ShoptetClient);
  });
});
