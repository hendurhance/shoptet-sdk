// ── Product Visibility ──────────────────────────────────────────
export enum ProductVisibility {
  Hidden = 'hidden',
  Visible = 'visible',
  Blocked = 'blocked',
  ShowRegistered = 'show-registered',
  BlockUnregistered = 'block-unregistered',
  CashDeskOnly = 'cash-desk-only',
  DetailOnly = 'detail-only',
}

// ── Product Type ────────────────────────────────────────────────
export enum ProductType {
  Product = 'product',
  Bazar = 'bazar',
  Service = 'service',
  /** @deprecated */
  GiftCertificate = 'gift-certificate',
  ProductSet = 'product-set',
}

// ── Order Item Type ─────────────────────────────────────────────
export enum OrderItemType {
  Product = 'product',
  Bazar = 'bazar',
  Service = 'service',
  Shipping = 'shipping',
  Billing = 'billing',
  DiscountCoupon = 'discount-coupon',
  VolumeDiscount = 'volume-discount',
  Gift = 'gift',
  GiftCertificate = 'gift-certificate',
  GenericItem = 'generic-item',
  ProductSet = 'product-set',
  ProductSetItem = 'product-set-item',
  Deposit = 'deposit',
}

// ── Image Cut ───────────────────────────────────────────────────
export enum ImageCut {
  Original = 'orig',
  Big = 'big',
  Detail = 'detail',
  Category = 'category',
  Related = 'related',
}

// ── Category Sorting ────────────────────────────────────────────
export enum CategorySorting {
  Default = 'default',
  MostSelling = 'most-selling',
  Cheapest = 'cheapest',
  MostExpensive = 'most-expensive',
  Oldest = 'oldest',
  Newest = 'newest',
  Alphabetically = 'alphabetically',
  AlphabeticallyDesc = 'alphabetically-desc',
  ProductCode = 'product-code',
  ProductCodeDesc = 'product-code-desc',
  CategoryPriority = 'category-priority',
  CategoryPriorityDesc = 'category-priority-desc',
}

// ── Invoice Billing Method ──────────────────────────────────────
export enum InvoiceBillingMethod {
  COD = 1,
  WireTransfer = 2,
  Cash = 3,
  Card = 4,
}

// ── VAT Mode ────────────────────────────────────────────────────
export enum VatMode {
  Normal = 'Normal',
  OneStopShop = 'One Stop Shop',
  MiniOneStopShop = 'Mini One Stop Shop',
  ReverseCharge = 'Reverse charge',
  OutsideEU = 'Outside the EU',
}

// ── Webhook Events ──────────────────────────────────────────────
export enum WebhookEvent {
  BrandCreate = 'brand:create',
  BrandUpdate = 'brand:update',
  BrandDelete = 'brand:delete',
  CategoryCreate = 'category:create',
  CategoryUpdate = 'category:update',
  CategoryDelete = 'category:delete',
  CategoryMassCreate = 'category:massCreate',
  CategoryMassUpdate = 'category:massUpdate',
  CategoryMassDelete = 'category:massDelete',
  CreditNoteCreate = 'creditNote:create',
  CreditNoteDelete = 'creditNote:delete',
  CreditNoteUpdate = 'creditNote:update',
  CustomerCreate = 'customer:create',
  CustomerUpdate = 'customer:update',
  CustomerDisableOrders = 'customer:disableOrders',
  CustomerEnableOrders = 'customer:enableOrders',
  CustomerImport = 'customer:import',
  CustomerDelete = 'customer:delete',
  DeliveryNoteCreate = 'deliveryNote:create',
  DeliveryNoteDelete = 'deliveryNote:delete',
  DeliveryNoteUpdate = 'deliveryNote:update',
  DiscountCouponCreate = 'discountCoupon:create',
  DiscountCouponDelete = 'discountCoupon:delete',
  DiscountCouponUpdate = 'discountCoupon:update',
  DiscountCouponMassCreate = 'discountCoupon:massCreate',
  DiscountCouponMassDelete = 'discountCoupon:massDelete',
  EshopCurrencies = 'eshop:currencies',
  EshopBillingInformation = 'eshop:billingInformation',
  EshopSettingsInformation = 'eshop:settingsInformation',
  EshopDesign = 'eshop:design',
  EshopMandatoryFields = 'eshop:mandatoryFields',
  EshopProjectDomain = 'eshop:projectDomain',
  InvoiceCreate = 'invoice:create',
  InvoiceDelete = 'invoice:delete',
  InvoiceUpdate = 'invoice:update',
  InvoiceMassUpdate = 'invoice:massUpdate',
  JobFinished = 'job:finished',
  MailingListEmailCreate = 'mailingListEmail:create',
  MailingListEmailDelete = 'mailingListEmail:delete',
  OrderCancel = 'order:cancel',
  OrderCreate = 'order:create',
  OrderDelete = 'order:delete',
  OrderPaid = 'order:paid',
  OrderUpdate = 'order:update',
  OrderMassCreate = 'order:massCreate',
  OrderMassUpdate = 'order:massUpdate',
  OrderMassPaid = 'order:massPaid',
  OrderHistoryRemarksChange = 'orderHistoryRemarks:change',
  OrderStatusesListChange = 'orderStatusesList:change',
  PricelistCreate = 'pricelist:create',
  PricelistDelete = 'pricelist:delete',
  PaymentMethodChange = 'paymentMethod:change',
  ProformaInvoiceCreate = 'proformaInvoice:create',
  ProformaInvoiceDelete = 'proformaInvoice:delete',
  ProformaInvoiceUpdate = 'proformaInvoice:update',
  ProjectReviewCreate = 'projectReview:create',
  ProductReviewCreated = 'productReview:created',
  ProofPaymentCreate = 'proofPayment:create',
  ProofPaymentDelete = 'proofPayment:delete',
  ProofPaymentUpdate = 'proofPayment:update',
  QuantityDiscountCreate = 'quantityDiscount:create',
  QuantityDiscountUpdate = 'quantityDiscount:update',
  QuantityDiscountDelete = 'quantityDiscount:delete',
  QuantityDiscountMassDelete = 'quantityDiscount:massDelete',
  QuantityDiscountMassUpdate = 'quantityDiscount:massUpdate',
  SalesChannelCreate = 'salesChannel:create',
  SalesChannelUpdate = 'salesChannel:update',
  SalesChannelDelete = 'salesChannel:delete',
  ShippingMethodChange = 'shippingMethod:change',
  ShippingRequestCancelled = 'shippingRequest:cancelled',
  ShippingRequestConfirmed = 'shippingRequest:confirmed',
  StockMovement = 'stock:movement',
  StockInStock = 'stock:inStock',
  StockSoldOut = 'stock:soldOut',
  StockMinStockSupplyReached = 'stock:minStockSupplyReached',
}

// ── Product Catalogue Provider ──────────────────────────────────
export enum ProductCatalogueProvider {
  Glami = 'glami',
  Google = 'google',
  Heureka = 'heureka',
  Zbozi = 'zbozi',
}

// ── Order Copy Scope ────────────────────────────────────────────
export enum OrderCopyScope {
  All = 'all',
  NoBillingShipping = 'no-billing-shipping',
  ContactOnly = 'contact-only',
}

// ── Change Type ─────────────────────────────────────────────────
export enum ChangeType {
  Edit = 'edit',
  Delete = 'delete',
}
