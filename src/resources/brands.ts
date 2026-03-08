import { BaseResource } from './base-resource.js';
import type { Paginator } from '../pagination/paginator.js';
import type {
  Brand,
  BrandListParams,
  CreateBrandData,
  UpdateBrandData,
  BatchCreateBrandsData,
} from '../types/brands.js';

export class BrandsResource extends BaseResource {
  async list(params: BrandListParams = {}): Promise<Paginator<Brand>> {
    return this.paginate<Brand>('/api/brands', this.buildQuery(params), 'brands');
  }

  async get(code: string): Promise<Brand> {
    return this.http.get<Brand>(`/api/brands/${encodeURIComponent(code)}`);
  }

  async create(data: CreateBrandData): Promise<Brand> {
    return this.http.post<Brand>('/api/brands', data);
  }

  async update(code: string, data: UpdateBrandData): Promise<Brand> {
    return this.http.patch<Brand>(`/api/brands/${encodeURIComponent(code)}`, data);
  }

  async delete(code: string): Promise<void> {
    await this.http.delete(`/api/brands/${encodeURIComponent(code)}`);
  }

  async batchCreate(data: BatchCreateBrandsData): Promise<unknown> {
    return this.http.post('/api/brands/batch', data);
  }
}
