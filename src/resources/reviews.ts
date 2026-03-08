import { BaseResource } from './base-resource.js';
import type { Paginator } from '../pagination/paginator.js';
import type { PaginationParams } from '../types/common.js';

export class ReviewsResource extends BaseResource {
  // ── Product Reviews ───────────────────────────────────────────

  async listProductReviews(params: PaginationParams & { productGuid?: string; language?: string } = {}): Promise<Paginator<unknown>> {
    return this.paginate('/api/reviews/products', this.buildQuery(params), 'reviews');
  }

  async createProductReview(data: unknown): Promise<unknown> {
    return this.http.post('/api/reviews/products', data);
  }

  async updateProductReview(reviewId: number, data: unknown): Promise<unknown> {
    return this.http.patch(`/api/reviews/products/${reviewId}`, data);
  }

  // ── Project Reviews ───────────────────────────────────────────

  async listProjectReviews(params: PaginationParams = {}): Promise<Paginator<unknown>> {
    return this.paginate('/api/reviews/project', this.buildQuery(params), 'reviews');
  }

  async createProjectReview(data: unknown): Promise<unknown> {
    return this.http.post('/api/reviews/project', data);
  }

  async updateProjectReview(reviewId: number, data: unknown): Promise<unknown> {
    return this.http.patch(`/api/reviews/project/${reviewId}`, data);
  }
}
