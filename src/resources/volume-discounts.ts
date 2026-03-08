import { BaseResource } from './base-resource.js';

export class VolumeDiscountsResource extends BaseResource {
  async list(): Promise<unknown> {
    return this.http.get('/api/volume-discounts');
  }
}
