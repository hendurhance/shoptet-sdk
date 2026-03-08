import { BaseResource } from './base-resource.js';
import type { Paginator } from '../pagination/paginator.js';
import type {
  Category,
  CategoryListParams,
  CategoryDetailParams,
  CreateCategoryData,
  UpdateCategoryData,
  BatchUpdateCategoryData,
} from '../types/categories.js';

export class CategoriesResource extends BaseResource {
  async list(params: CategoryListParams = {}): Promise<Paginator<Category>> {
    return this.paginate<Category>('/api/categories', this.buildQuery(params), 'categories');
  }

  async get(guid: string, params: CategoryDetailParams = {}): Promise<Category> {
    return this.http.get<Category>(`/api/categories/${encodeURIComponent(guid)}`, this.buildQuery(params));
  }

  async create(data: CreateCategoryData): Promise<Category> {
    return this.http.post<Category>('/api/categories', data);
  }

  async update(guid: string, data: UpdateCategoryData): Promise<Category> {
    return this.http.patch<Category>(`/api/categories/${encodeURIComponent(guid)}`, data);
  }

  async delete(guid: string): Promise<void> {
    await this.http.delete(`/api/categories/${encodeURIComponent(guid)}`);
  }

  async batchUpdate(data: BatchUpdateCategoryData): Promise<unknown> {
    return this.http.patch('/api/categories/batch', data);
  }

  /** Batch update products priority across categories. */
  async batchUpdateProductsPriority(data: unknown): Promise<unknown> {
    return this.http.patch('/api/categories/products-priority/batch', data);
  }

  /** List products order in a category. */
  async listProductsPriority(categoryGuid: string): Promise<unknown> {
    return this.http.get(`/api/categories/${encodeURIComponent(categoryGuid)}/productsPriority`);
  }

  /** Update product order in a category. */
  async updateProductsPriority(categoryGuid: string, data: unknown): Promise<unknown> {
    return this.http.patch(`/api/categories/${encodeURIComponent(categoryGuid)}/productsPriority`, data);
  }
}
