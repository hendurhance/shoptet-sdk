import { BaseResource } from './base-resource.js';

export class EndpointsResource extends BaseResource {
  /** List all available API endpoints for the current eshop/token. */
  async list(): Promise<unknown> {
    return this.http.get('/api/system/endpoints');
  }
}
