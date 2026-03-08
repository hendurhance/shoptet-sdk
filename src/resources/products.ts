import { BaseResource } from './base-resource.js';
import type { Paginator } from '../pagination/paginator.js';
import type { AsyncJob } from '../types/common.js';
import type {
  Product,
  ProductListParams,
  ProductDetailParams,
  ProductSnapshotParams,
  ProductChangesParams,
  CreateProductData,
  UpdateProductData,
  BatchUpdateProductData,
  ProductChange,
  ProductAvailability,
  ProductUnit,
  ProductWarranty,
} from '../types/products.js';

export class ProductsResource extends BaseResource {
  // ── List / Detail / Snapshot ──────────────────────────────────

  /** List products with pagination and filtering. */
  async list(params: ProductListParams = {}): Promise<Paginator<Product>> {
    return this.paginate<Product>('/api/products', this.buildQuery(params), 'products');
  }

  /** Get a single product by GUID. */
  async get(guid: string, params: ProductDetailParams = {}): Promise<Product> {
    return this.http.get<Product>(`/api/products/${encodeURIComponent(guid)}`, this.buildQuery(params));
  }

  /** Get a product by its code. */
  async getByCode(code: string, params: ProductDetailParams = {}): Promise<Product> {
    return this.http.get<Product>(`/api/products/code/${encodeURIComponent(code)}`, this.buildQuery(params));
  }

  /** Start an async snapshot job for all products. */
  async snapshot(params: ProductSnapshotParams = {}): Promise<AsyncJob> {
    return this.startJob('/api/products/snapshot', params);
  }

  /** Start an async snapshot for products with pricelist prices. */
  async snapshotPricelists(params: ProductSnapshotParams = {}): Promise<AsyncJob> {
    return this.startJob('/api/products/snapshot/pricelists', params);
  }

  // ── Create / Update / Delete ──────────────────────────────────

  /** Create a new product. */
  async create(data: CreateProductData): Promise<Product> {
    return this.http.post<Product>('/api/products', data);
  }

  /** Update a product by GUID. */
  async update(guid: string, data: UpdateProductData): Promise<Product> {
    return this.http.patch<Product>(`/api/products/${encodeURIComponent(guid)}`, data);
  }

  /** Update a product by code. */
  async updateByCode(code: string, data: UpdateProductData): Promise<Product> {
    return this.http.patch<Product>(`/api/products/code/${encodeURIComponent(code)}`, data);
  }

  /** Delete a product by GUID. */
  async delete(guid: string): Promise<void> {
    await this.http.delete(`/api/products/${encodeURIComponent(guid)}`);
  }

  /** Delete a product variant by code. */
  async deleteByCode(code: string): Promise<void> {
    await this.http.delete(`/api/products/code/${encodeURIComponent(code)}`);
  }

  /** Batch update multiple products. */
  async batchUpdate(data: BatchUpdateProductData): Promise<unknown> {
    return this.http.patch('/api/products/batch', data);
  }

  /** Copy a product. */
  async copy(guid: string): Promise<Product> {
    return this.http.post<Product>(`/api/products/${encodeURIComponent(guid)}/copy`);
  }

  // ── Changes ───────────────────────────────────────────────────

  /** Get last product changes. */
  async listChanges(params: ProductChangesParams = {}): Promise<Paginator<ProductChange>> {
    return this.paginate<ProductChange>('/api/products/changes', this.buildQuery(params), 'changes');
  }

  // ── Product Images ────────────────────────────────────────────

  /** List product images. */
  async listImages(guid: string, gallery: string = 'default'): Promise<unknown> {
    return this.http.get(`/api/products/${encodeURIComponent(guid)}/images/${encodeURIComponent(gallery)}`);
  }

  /** Insert product images. */
  async addImages(guid: string, gallery: string, data: unknown): Promise<unknown> {
    return this.http.post(`/api/products/${encodeURIComponent(guid)}/images/${encodeURIComponent(gallery)}`, data);
  }

  /** Update product images. */
  async updateImages(guid: string, gallery: string, data: unknown): Promise<unknown> {
    return this.http.patch(`/api/products/${encodeURIComponent(guid)}/images/${encodeURIComponent(gallery)}`, data);
  }

  /** Update product images source. */
  async updateImageSource(guid: string, gallery: string, data: unknown): Promise<unknown> {
    return this.http.patch(
      `/api/products/${encodeURIComponent(guid)}/images/${encodeURIComponent(gallery)}/source`,
      data,
    );
  }

  /** Delete all product images in a gallery. */
  async deleteAllImages(guid: string, gallery: string): Promise<void> {
    await this.http.delete(`/api/products/${encodeURIComponent(guid)}/images/${encodeURIComponent(gallery)}`);
  }

  /** Delete a single product image. */
  async deleteImage(guid: string, gallery: string, imageName: string): Promise<void> {
    await this.http.delete(
      `/api/products/${encodeURIComponent(guid)}/images/${encodeURIComponent(gallery)}/${encodeURIComponent(imageName)}`,
    );
  }

  // ── Related / Alternative Products ────────────────────────────

  /** List related products. */
  async listRelated(guid: string): Promise<unknown> {
    return this.http.get(`/api/products/${encodeURIComponent(guid)}/relatedProducts`);
  }

  /** Add a related product. */
  async addRelated(guid: string, data: unknown): Promise<unknown> {
    return this.http.post(`/api/products/${encodeURIComponent(guid)}/relatedProducts`, data);
  }

  /** Set (replace) related products. */
  async setRelated(guid: string, data: unknown): Promise<unknown> {
    return this.http.put(`/api/products/${encodeURIComponent(guid)}/relatedProducts`, data);
  }

  /** List alternative products. */
  async listAlternative(guid: string): Promise<unknown> {
    return this.http.get(`/api/products/${encodeURIComponent(guid)}/alternativeProducts`);
  }

  /** Add an alternative product. */
  async addAlternative(guid: string, data: unknown): Promise<unknown> {
    return this.http.post(`/api/products/${encodeURIComponent(guid)}/alternativeProducts`, data);
  }

  /** Set (replace) alternative products. */
  async setAlternative(guid: string, data: unknown): Promise<unknown> {
    return this.http.put(`/api/products/${encodeURIComponent(guid)}/alternativeProducts`, data);
  }

  // ── Product Gifts ─────────────────────────────────────────────

  /** List product gifts. */
  async listGifts(guid: string): Promise<unknown> {
    return this.http.get(`/api/products/${encodeURIComponent(guid)}/gifts`);
  }

  /** Insert a gift product. */
  async addGift(guid: string, data: unknown): Promise<unknown> {
    return this.http.post(`/api/products/${encodeURIComponent(guid)}/gifts`, data);
  }

  /** Set (replace) gifts for a product. */
  async setGifts(guid: string, data: unknown): Promise<unknown> {
    return this.http.put(`/api/products/${encodeURIComponent(guid)}/gifts`, data);
  }

  // ── Product Sets ──────────────────────────────────────────────

  /** Add item to a product set. */
  async addSetItem(guid: string, data: unknown): Promise<unknown> {
    return this.http.post(`/api/products/${encodeURIComponent(guid)}/set`, data);
  }

  /** Set (replace) product set items. */
  async setSetItems(guid: string, data: unknown): Promise<unknown> {
    return this.http.put(`/api/products/${encodeURIComponent(guid)}/set`, data);
  }

  // ── Related Files ─────────────────────────────────────────────

  /** Link a related file to a product. */
  async linkRelatedFile(guid: string, data: unknown): Promise<unknown> {
    return this.http.post(`/api/products/${encodeURIComponent(guid)}/related-files`, data);
  }

  /** Delete a single related file. */
  async deleteRelatedFile(guid: string, fileId: number): Promise<void> {
    await this.http.delete(`/api/products/${encodeURIComponent(guid)}/related-files/${fileId}`);
  }

  /** Unlink all related files from a product. */
  async deleteAllRelatedFiles(guid: string): Promise<void> {
    await this.http.delete(`/api/products/${encodeURIComponent(guid)}/related-files`);
  }

  // ── Availabilities ────────────────────────────────────────────

  /** List product availabilities. */
  async listAvailabilities(): Promise<ProductAvailability[]> {
    const data = await this.http.get<{ availabilities: ProductAvailability[] }>(
      '/api/products/availabilities',
    );
    return data?.availabilities ?? [];
  }

  /** Create a product availability. */
  async createAvailability(body: unknown): Promise<ProductAvailability> {
    return this.http.post<ProductAvailability>('/api/products/availabilities', body);
  }

  /** Update a product availability. */
  async updateAvailability(id: number, body: unknown): Promise<ProductAvailability> {
    return this.http.patch<ProductAvailability>(`/api/products/availabilities/${id}`, body);
  }

  /** Delete a product availability. */
  async deleteAvailability(id: number): Promise<void> {
    await this.http.delete(`/api/products/availabilities/${id}`);
  }

  // ── Units / Warranties ────────────────────────────────────────

  /** List product units. */
  async listUnits(): Promise<ProductUnit[]> {
    const data = await this.http.get<{ units: ProductUnit[] }>('/api/products/units');
    return data?.units ?? [];
  }

  /** List product measure units. */
  async listMeasureUnits(): Promise<unknown> {
    return this.http.get('/api/products/measure-units');
  }

  /** List product warranties. */
  async listWarranties(): Promise<ProductWarranty[]> {
    const data = await this.http.get<{ warranties: ProductWarranty[] }>('/api/products/warranties');
    return data?.warranties ?? [];
  }

  // ── Filtering Parameters ──────────────────────────────────────

  async listFilteringParameters(): Promise<unknown> {
    return this.http.get('/api/products/filtering-parameters');
  }

  async getFilteringParameter(code: string): Promise<unknown> {
    return this.http.get(`/api/products/filtering-parameters/${encodeURIComponent(code)}`);
  }

  async createFilteringParameter(data: unknown): Promise<unknown> {
    return this.http.post('/api/products/filtering-parameters', data);
  }

  async updateFilteringParameter(code: string, data: unknown): Promise<unknown> {
    return this.http.patch(`/api/products/filtering-parameters/${encodeURIComponent(code)}`, data);
  }

  async createFilteringParameterValue(code: string, data: unknown): Promise<unknown> {
    return this.http.post(`/api/products/filtering-parameters/${encodeURIComponent(code)}`, data);
  }

  async deleteFilteringParameter(code: string): Promise<void> {
    await this.http.delete(`/api/products/filtering-parameters/${encodeURIComponent(code)}`);
  }

  async deleteFilteringParameterValue(code: string, valueIndex: string): Promise<void> {
    await this.http.delete(
      `/api/products/filtering-parameters/${encodeURIComponent(code)}/${encodeURIComponent(valueIndex)}`,
    );
  }

  async updateFilteringParameterValue(code: string, valueIndex: string, data: unknown): Promise<unknown> {
    return this.http.patch(
      `/api/products/filtering-parameters/${encodeURIComponent(code)}/${encodeURIComponent(valueIndex)}`,
      data,
    );
  }

  // ── Surcharge Parameters ──────────────────────────────────────

  async listSurchargeParameters(): Promise<unknown> {
    return this.http.get('/api/products/surcharge-parameters');
  }

  async getSurchargeParameter(code: string): Promise<unknown> {
    return this.http.get(`/api/products/surcharge-parameters/${encodeURIComponent(code)}`);
  }

  async createSurchargeParameter(data: unknown): Promise<unknown> {
    return this.http.post('/api/products/surcharge-parameters', data);
  }

  async updateSurchargeParameter(code: string, data: unknown): Promise<unknown> {
    return this.http.patch(`/api/products/surcharge-parameters/${encodeURIComponent(code)}`, data);
  }

  async createSurchargeParameterValue(code: string, data: unknown): Promise<unknown> {
    return this.http.post(`/api/products/surcharge-parameters/${encodeURIComponent(code)}`, data);
  }

  async deleteSurchargeParameter(code: string): Promise<void> {
    await this.http.delete(`/api/products/surcharge-parameters/${encodeURIComponent(code)}`);
  }

  async deleteSurchargeParameterValue(paramIndex: string, valueIndex: string): Promise<void> {
    await this.http.delete(
      `/api/products/surcharge-parameters/${encodeURIComponent(paramIndex)}/${encodeURIComponent(valueIndex)}`,
    );
  }

  async updateSurchargeParameterValue(paramIndex: string, valueIndex: string, data: unknown): Promise<unknown> {
    return this.http.patch(
      `/api/products/surcharge-parameters/${encodeURIComponent(paramIndex)}/${encodeURIComponent(valueIndex)}`,
      data,
    );
  }

  // ── Variant Parameters ────────────────────────────────────────

  async listVariantParameters(): Promise<unknown> {
    return this.http.get('/api/products/variant-parameters');
  }

  async getVariantParameter(paramIndex: string): Promise<unknown> {
    return this.http.get(`/api/products/variant-parameters/${encodeURIComponent(paramIndex)}`);
  }

  async createVariantParameter(data: unknown): Promise<unknown> {
    return this.http.post('/api/products/variant-parameters', data);
  }

  async updateVariantParameter(paramIndex: string, data: unknown): Promise<unknown> {
    return this.http.patch(`/api/products/variant-parameters/${encodeURIComponent(paramIndex)}`, data);
  }

  async createVariantParameterValue(paramIndex: string, data: unknown): Promise<unknown> {
    return this.http.post(`/api/products/variant-parameters/${encodeURIComponent(paramIndex)}`, data);
  }

  async deleteVariantParameter(paramIndex: string): Promise<void> {
    await this.http.delete(`/api/products/variant-parameters/${encodeURIComponent(paramIndex)}`);
  }

  async deleteVariantParameterValue(paramIndex: string, rawValue: string): Promise<void> {
    await this.http.delete(
      `/api/products/variant-parameters/${encodeURIComponent(paramIndex)}/${encodeURIComponent(rawValue)}`,
    );
  }

  async updateVariantParameterValue(paramIndex: string, rawValue: string, data: unknown): Promise<unknown> {
    return this.http.patch(
      `/api/products/variant-parameters/${encodeURIComponent(paramIndex)}/${encodeURIComponent(rawValue)}`,
      data,
    );
  }

  // ── Flags ─────────────────────────────────────────────────────

  async listFlags(): Promise<unknown> {
    return this.http.get('/api/products/flags');
  }

  async createFlag(data: unknown): Promise<unknown> {
    return this.http.post('/api/products/flags', data);
  }

  async updateFlag(code: string, data: unknown): Promise<unknown> {
    return this.http.patch(`/api/products/flags/${encodeURIComponent(code)}`, data);
  }

  async deleteFlag(code: string): Promise<void> {
    await this.http.delete(`/api/products/flags/${encodeURIComponent(code)}`);
  }

  // ── Consumption Taxes ─────────────────────────────────────────

  async listConsumptionTaxes(): Promise<unknown> {
    return this.http.get('/api/products/consumption-taxes');
  }

  async createConsumptionTax(data: unknown): Promise<unknown> {
    return this.http.post('/api/products/consumption-taxes', data);
  }

  async updateConsumptionTax(id: number, data: unknown): Promise<unknown> {
    return this.http.patch(`/api/products/consumption-taxes/${id}`, data);
  }

  async deleteConsumptionTax(id: number): Promise<void> {
    await this.http.delete(`/api/products/consumption-taxes/${id}`);
  }

  // ── Recycling Fees ────────────────────────────────────────────

  async listRecyclingFeeCategories(): Promise<unknown> {
    return this.http.get('/api/products/recycling-fee-categories');
  }
}
