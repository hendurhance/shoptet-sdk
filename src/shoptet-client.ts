import { HttpClient } from './client/http-client.js';
import type { HttpClientOptions } from './client/http-client.js';
import { createAuth } from './client/auth.js';
import type { AuthConfig, AuthStrategy } from './client/auth.js';
import type { Logger } from './types/common.js';

// Resource imports
import { EshopResource } from './resources/eshop.js';
import { OrdersResource } from './resources/orders.js';
import { ProductsResource } from './resources/products.js';
import { CustomersResource } from './resources/customers.js';
import { CategoriesResource } from './resources/categories.js';
import { BrandsResource } from './resources/brands.js';
import { PriceListsResource } from './resources/price-lists.js';
import { InvoicesResource } from './resources/invoices.js';
import { ProformaInvoicesResource } from './resources/proforma-invoices.js';
import { CreditNotesResource } from './resources/credit-notes.js';
import { DeliveryNotesResource } from './resources/delivery-notes.js';
import { ProofPaymentsResource } from './resources/proof-payments.js';
import { WebhooksResource } from './resources/webhooks.js';
import { StocksResource } from './resources/stocks.js';
import { DiscountCouponsResource } from './resources/discount-coupons.js';
import { QuantityDiscountsResource } from './resources/quantity-discounts.js';
import { VolumeDiscountsResource } from './resources/volume-discounts.js';
import { XyDiscountsResource } from './resources/xy-discounts.js';
import { PaymentMethodsResource } from './resources/payment-methods.js';
import { ShippingMethodsResource } from './resources/shipping-methods.js';
import { SalesChannelsResource } from './resources/sales-channels.js';
import { ArticlesResource } from './resources/articles.js';
import { PagesResource } from './resources/pages.js';
import { ReviewsResource } from './resources/reviews.js';
import { TemplatesResource } from './resources/templates.js';
import { MailingListsResource } from './resources/mailing-lists.js';
import { SuppliersResource } from './resources/suppliers.js';
import { ShippingRequestsResource } from './resources/shipping-requests.js';
import { JobsResource } from './resources/jobs.js';
import { FilesResource } from './resources/files.js';
import { EndpointsResource } from './resources/endpoints.js';
import { ExportsResource } from './resources/exports.js';
import { ParametricCategoriesResource } from './resources/parametric-categories.js';
import { DiscussionsResource } from './resources/discussions.js';
import { PaymentGatewaysResource } from './resources/payment-gateways.js';

// ── Client Options ──────────────────────────────────────────────

export interface ShoptetClientOptions {
  /** Authentication configuration (private API key or addon OAuth). */
  auth: AuthConfig;
  /** API base URL. Defaults to "https://api.myshoptet.com". */
  baseUrl?: string;
  /** Request timeout in milliseconds. Defaults to 30000. */
  timeout?: number;
  /** Logger instance (console-compatible). Defaults to no-op. */
  logger?: Logger;
  /** Callback invoked when an API response includes a deprecation header. */
  onDeprecation?: (endpoint: string, sunset: string | null) => void;
}

// ── Main Client ─────────────────────────────────────────────────

/**
 * Main entry point for the Shoptet API SDK.
 *
 * @example
 * ```ts
 * // Private API token auth
 * const client = new ShoptetClient({
 *   auth: { type: 'private', token: 'your-private-api-token' },
 * });
 *
 * // Addon (OAuth) auth
 * const client = new ShoptetClient({
 *   auth: {
 *     type: 'addon',
 *     eshopUrl: 'https://my-shop.myshoptet.com',
 *     oauthToken: 'your-long-lived-oauth-token',
 *   },
 * });
 *
 * const orders = await client.orders.list({ page: 1 });
 * const product = await client.products.get('some-guid');
 * ```
 */
export class ShoptetClient {
  private readonly http: HttpClient;

  // Lazy-initialized resource instances
  private _eshop?: EshopResource;
  private _orders?: OrdersResource;
  private _products?: ProductsResource;
  private _customers?: CustomersResource;
  private _categories?: CategoriesResource;
  private _brands?: BrandsResource;
  private _priceLists?: PriceListsResource;
  private _invoices?: InvoicesResource;
  private _proformaInvoices?: ProformaInvoicesResource;
  private _creditNotes?: CreditNotesResource;
  private _deliveryNotes?: DeliveryNotesResource;
  private _proofPayments?: ProofPaymentsResource;
  private _webhooks?: WebhooksResource;
  private _stocks?: StocksResource;
  private _discountCoupons?: DiscountCouponsResource;
  private _quantityDiscounts?: QuantityDiscountsResource;
  private _volumeDiscounts?: VolumeDiscountsResource;
  private _xyDiscounts?: XyDiscountsResource;
  private _paymentMethods?: PaymentMethodsResource;
  private _shippingMethods?: ShippingMethodsResource;
  private _salesChannels?: SalesChannelsResource;
  private _articles?: ArticlesResource;
  private _pages?: PagesResource;
  private _reviews?: ReviewsResource;
  private _templates?: TemplatesResource;
  private _mailingLists?: MailingListsResource;
  private _suppliers?: SuppliersResource;
  private _shippingRequests?: ShippingRequestsResource;
  private _jobs?: JobsResource;
  private _files?: FilesResource;
  private _endpoints?: EndpointsResource;
  private _exports?: ExportsResource;
  private _parametricCategories?: ParametricCategoriesResource;
  private _discussions?: DiscussionsResource;
  private _paymentGateways?: PaymentGatewaysResource;

  constructor(options: ShoptetClientOptions) {
    const authStrategy: AuthStrategy = createAuth(options.auth);

    const httpOptions: HttpClientOptions = {
      baseUrl: options.baseUrl,
      auth: authStrategy,
      timeout: options.timeout,
      logger: options.logger,
      onDeprecation: options.onDeprecation,
    };

    this.http = new HttpClient(httpOptions);
  }

  /**
   * Initialize addon auth by pre-fetching an access token.
   * Only needed when using addon (OAuth) auth. No-op for private auth.
   */
  async initialize(): Promise<void> {
    const auth = this.http.getAuth();
    if ('initialize' in auth && typeof auth.initialize === 'function') {
      await auth.initialize();
    }
  }

  // ── Resource Accessors (lazy) ───────────────────────────────

  get eshop(): EshopResource {
    return (this._eshop ??= new EshopResource(this.http));
  }

  get orders(): OrdersResource {
    return (this._orders ??= new OrdersResource(this.http));
  }

  get products(): ProductsResource {
    return (this._products ??= new ProductsResource(this.http));
  }

  get customers(): CustomersResource {
    return (this._customers ??= new CustomersResource(this.http));
  }

  get categories(): CategoriesResource {
    return (this._categories ??= new CategoriesResource(this.http));
  }

  get brands(): BrandsResource {
    return (this._brands ??= new BrandsResource(this.http));
  }

  get priceLists(): PriceListsResource {
    return (this._priceLists ??= new PriceListsResource(this.http));
  }

  get invoices(): InvoicesResource {
    return (this._invoices ??= new InvoicesResource(this.http));
  }

  get proformaInvoices(): ProformaInvoicesResource {
    return (this._proformaInvoices ??= new ProformaInvoicesResource(this.http));
  }

  get creditNotes(): CreditNotesResource {
    return (this._creditNotes ??= new CreditNotesResource(this.http));
  }

  get deliveryNotes(): DeliveryNotesResource {
    return (this._deliveryNotes ??= new DeliveryNotesResource(this.http));
  }

  get proofPayments(): ProofPaymentsResource {
    return (this._proofPayments ??= new ProofPaymentsResource(this.http));
  }

  get webhooks(): WebhooksResource {
    return (this._webhooks ??= new WebhooksResource(this.http));
  }

  get stocks(): StocksResource {
    return (this._stocks ??= new StocksResource(this.http));
  }

  get discountCoupons(): DiscountCouponsResource {
    return (this._discountCoupons ??= new DiscountCouponsResource(this.http));
  }

  get quantityDiscounts(): QuantityDiscountsResource {
    return (this._quantityDiscounts ??= new QuantityDiscountsResource(this.http));
  }

  get volumeDiscounts(): VolumeDiscountsResource {
    return (this._volumeDiscounts ??= new VolumeDiscountsResource(this.http));
  }

  get xyDiscounts(): XyDiscountsResource {
    return (this._xyDiscounts ??= new XyDiscountsResource(this.http));
  }

  get paymentMethods(): PaymentMethodsResource {
    return (this._paymentMethods ??= new PaymentMethodsResource(this.http));
  }

  get shippingMethods(): ShippingMethodsResource {
    return (this._shippingMethods ??= new ShippingMethodsResource(this.http));
  }

  get salesChannels(): SalesChannelsResource {
    return (this._salesChannels ??= new SalesChannelsResource(this.http));
  }

  get articles(): ArticlesResource {
    return (this._articles ??= new ArticlesResource(this.http));
  }

  get pages(): PagesResource {
    return (this._pages ??= new PagesResource(this.http));
  }

  get reviews(): ReviewsResource {
    return (this._reviews ??= new ReviewsResource(this.http));
  }

  get templates(): TemplatesResource {
    return (this._templates ??= new TemplatesResource(this.http));
  }

  get mailingLists(): MailingListsResource {
    return (this._mailingLists ??= new MailingListsResource(this.http));
  }

  get suppliers(): SuppliersResource {
    return (this._suppliers ??= new SuppliersResource(this.http));
  }

  get shippingRequests(): ShippingRequestsResource {
    return (this._shippingRequests ??= new ShippingRequestsResource(this.http));
  }

  get jobs(): JobsResource {
    return (this._jobs ??= new JobsResource(this.http));
  }

  get files(): FilesResource {
    return (this._files ??= new FilesResource(this.http));
  }

  get endpoints(): EndpointsResource {
    return (this._endpoints ??= new EndpointsResource(this.http));
  }

  get exports(): ExportsResource {
    return (this._exports ??= new ExportsResource(this.http));
  }

  get parametricCategories(): ParametricCategoriesResource {
    return (this._parametricCategories ??= new ParametricCategoriesResource(this.http));
  }

  get discussions(): DiscussionsResource {
    return (this._discussions ??= new DiscussionsResource(this.http));
  }

  get paymentGateways(): PaymentGatewaysResource {
    return (this._paymentGateways ??= new PaymentGatewaysResource(this.http));
  }
}
